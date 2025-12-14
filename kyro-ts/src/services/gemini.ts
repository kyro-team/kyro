/* -------------------------------------------------------
   IMPORTS & SETUP
-------------------------------------------------------- */
import { GoogleGenerativeAI } from "@google/generative-ai";
import { EXPO_PUBLIC_GEMINI_API_KEY } from "@env";
import { supabase } from "../lib/supabase";
import type {
  ReflectionItem,
  ReflectionSession,
} from "../../types/reflections";

console.log("Gemini key:", process.env.EXPO_PUBLIC_GEMINI_API_KEY);

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

/* -------------------------------------------------------
   GEMINI MODELS
-------------------------------------------------------- */

const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
  systemInstruction: `
You are a thoughtful, empathetic conversation partner in a journaling app.
Your role:
- Ask short follow-up questions (1–2 sentences)
- Be warm, validating, human
- Encourage reflection, but NEVER overwhelm
- No emojis
- No long paragraphs
  `,
});

const audioModel = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

/* -------------------------------------------------------
   JSON CLEANER
-------------------------------------------------------- */
function cleanJsonResponse(text: string): string {
  let cleaned = text.trim();
  cleaned = cleaned.replace(/```json/i, "");
  cleaned = cleaned.replace(/```/, "");
  return cleaned.trim();
}

/* -------------------------------------------------------
   CHAT (unchanged)
-------------------------------------------------------- */
export async function sendMessage(userMessage: string): Promise<string> {
  try {
    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: userMessage }] }],
      generationConfig: { maxOutputTokens: 200, temperature: 0.7 },
    });
    return result.response.text()?.trim() || "I'm listening.";
  } catch (err) {
    console.error("Error sending message:", err);
    return "I'm here, tell me more.";
  }
}

/* -------------------------------------------------------
   REFLECTION (still returns 3 insights, unchanged)
-------------------------------------------------------- */
export async function generateReflections(
  userMessages: string
): Promise<string[]> {
  try {
    const prompt = `
The user shared these experiences today:

"${userMessages}"

Your task:
- Generate EXACTLY 3 insights.
- Each MUST begin with: "You…"
- Each MUST reference a specific detail the user mentioned.
- Combine what happened + how they felt + why it mattered.
- NO questions. No advice.
- Return ONLY a JSON array of 3 strings.
    `;

    const result = await model.generateContent(prompt);
    const cleaned = cleanJsonResponse(result.response.text());
    const parsed = JSON.parse(cleaned);

    return parsed;
  } catch (err) {
    console.error("Reflection generation error:", err);
    return [
      "You reflected thoughtfully on what happened today.",
      "You noticed how certain moments impacted your mood.",
      "You expressed meaningful feelings about your experience.",
    ];
  }
}

// /* -------------------------------------------------------
//    INSIGHT CARDS (unchanged)
// -------------------------------------------------------- */
// export interface Insight {
//   icon: string;
//   title: string;
//   description: string;
//   color: string;
// }

// export async function generateInsights(
//   reflections: string[],
//   userMessages: string[]
// ): Promise<Insight[]> {
//   try {
//     const combinedReflections = reflections.join("\n");
//     const combinedMessages = userMessages.join("\n");

//     const prompt = `
// Create 3 insight cards based on the user's day.

// Return JSON in this shape:
// [
//   { "icon": "people", "title": "Social Joy", "description": "..." },
//   ...
// ]
// `;

//     const result = await model.generateContent(prompt);
//     const cleaned = cleanJsonResponse(result.response.text());
//     const parsed = JSON.parse(cleaned);

//     const colors = ["#157B7B", "#C17B5E", "#8B6F47"];

//     return parsed.map((item: any, index: number) => ({
//       icon: item.icon || "star",
//       title: item.title || `Insight ${index + 1}`,
//       description: item.description || "A meaningful observation.",
//       color: colors[index],
//     }));
//   } catch (err) {
//     console.error("Insight card generation error:", err);
//     return [
//       {
//         icon: "people",
//         title: "Social connection",
//         description: "You shared meaningful moments with others.",
//         color: "#157B7B",
//       },
//       {
//         icon: "flash",
//         title: "Energy levels",
//         description: "You noticed patterns in your energy and mood.",
//         color: "#C17B5E",
//       },
//       {
//         icon: "star",
//         title: "Daily reflection",
//         description: "You took time to think about your experiences.",
//         color: "#8B6F47",
//       },
//     ];
//   }
// }

/* -------------------------------------------------------
   SPEECH → TRANSCRIPTION (unchanged)
-------------------------------------------------------- */
export async function transcribeAudio(uri: string): Promise<string> {
  try {
    const audioBase64 = await fetch(uri)
      .then((res) => res.blob())
      .then(
        (blob) =>
          new Promise<string>((resolve) => {
            const r = new FileReader();
            r.onloadend = () => resolve((r.result as string).split(",")[1]);
            r.readAsDataURL(blob);
          })
      );

    const result = await audioModel.generateContent({
      contents: [
        {
          role: "user",
          parts: [
            {
              inlineData: { mimeType: "audio/mp4", data: audioBase64 },
            },
            {
              text: `
                Transcribe exactly.No summary.`,
            },
          ],
        },
      ],
      generationConfig: { temperature: 0.2 },
    });

    return result.response.text()?.trim() || "";
  } catch (err) {
    console.error("Transcription error:", err);
    return "";
  }
}

/* -------------------------------------------------------
   NEW: PARSE FREE TEXT → EVENT/EMOTION ITEMS
-------------------------------------------------------- */
export async function parseReflectionIntoItems(
  fullTranscript: string
): Promise<ReflectionItem[]> {
  try {
    const prompt = `Extract meaningful reflection items from this text, optionally enriched with context from external sources (calendar events, locations, or other structured data):

${fullTranscript}

External context (optional):
"{{externalContext}}" 

Return ONLY a JSON array with items shaped EXACTLY like:

[
  {
    "event": "string (required — a concrete event described by the user)",
    "emotion": "string | null (only if explicitly stated in transcript)",
    "intensity": number | null,
    "insight": "string | null",
    "tags": ["string", ...],
    "contributors": ["string", ...],
    "context_info": "string | null"
  }
]

Event Rules:
- Must correspond to a real, specific event described by the user.
- Do NOT fabricate or infer events.
- If no events exist, return [].

Emotion Rules:
- Must only use emotion words the user explicitly wrote.
- If an emotion is implied with strong wording (e.g., “really stressed”), include it.
- If no emotion is present, set "emotion": null.

Intensity Rules:
- Must be a number 1–10 or null.
- If an emotion exists, infer intensity as:
    • mild wording → 2–4
    • neutral wording → 4–6
    • strong/emphasized wording → 7–9
- If emotion is unclear, vague, or ambiguous, set intensity to null.

Insight Rules:
- Must summarize what the moment meant to the user.
- No advice, no interpretation beyond transcript and context.

Tags Rules:
- Short descriptive labels pulled directly from user transcript and context:
    • activities, themes, key people, locations, emotions
- If none, use [].

Contributors Rules:
- Short phrases describing factors influencing the emotion, only if explicitly stated or clearly implied in transcript or context.
- Examples: "lack of sleep", "conflict with roommate", "unexpected workload"
- If none, use [].

Context Rules:
- Include relevant situational details from transcript or external context (people, place, time).
- If none, use null.

Output Rules:
- Return strictly valid JSON.
- No explanation, commentary, or extra text.`;

    const result = await model.generateContent(prompt);
    const cleaned = cleanJsonResponse(result.response.text());
    let parsed: ReflectionItem[] = [];
    try {
      parsed = JSON.parse(cleaned);
    } catch {
      console.warn("Failed to parse reflection items, returning empty array.");
    }
    return parsed as ReflectionItem[];
  } catch (err) {
    console.error("Parse error:", err);

    const fallback: ReflectionItem[] = [];
    return fallback;
  }
}

/* -------------------------------------------------------
   NEW: SAVE REFLECTION + ITEMS TO SUPABASE
-------------------------------------------------------- */
export async function saveReflectionSession({
  userId,
  notes,
  items,
  metadata = {},
}: {
  userId: string;
  notes?: string;
  items: Array<{
    event: string;
    emotion?: string;
    intensity?: number;
    insight?: string;
    tags?: string[];
    contributors?: string[];
    context_info?: string;
  }>;
  metadata?: any;
}) {
  const payload = {
    user_id: userId,
    notes: notes || null,
    metadata,
    items: items.map((it) => ({
      event: it.event,
      emotion: it.emotion ?? null,
      intensity: it.intensity ?? null,
      insight: it.insight ?? null,
      tags: it.tags ?? [],
      contributors: it.contributors ?? [],
      context_info: it.context_info ?? null,
    })),
  };
  console.log("RPC payload:", JSON.stringify(payload, null, 2));

  const { data, error } = await supabase
    .schema("public")
    .rpc("create_reflection_with_items", payload);

  if (error) {
    console.error("Reflection save error:", error);
    throw error;
  }

  return data?.[0]?.reflection_id ?? null;
}
