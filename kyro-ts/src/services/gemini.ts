import { GoogleGenerativeAI } from "@google/generative-ai";
import { EXPO_PUBLIC_GEMINI_API_KEY } from "@env";

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(EXPO_PUBLIC_GEMINI_API_KEY);

// Text chat model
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

/* -------------------------------------------------------
   Clean JSON text
-------------------------------------------------------- */
function cleanJsonResponse(text: string): string {
  let cleaned = text.trim();
  cleaned = cleaned.replace(/```json/i, "");
  cleaned = cleaned.replace(/```/, "");
  cleaned = cleaned.trim();
  return cleaned;
}

/* -------------------------------------------------------
   TEXT → TEXT CHAT (unchanged)
-------------------------------------------------------- */
export async function sendMessage(userMessage: string): Promise<string> {
  try {
    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: userMessage }] }],
      generationConfig: { maxOutputTokens: 200, temperature: 0.7 },
    });

    const text = result.response.text();
    return text?.trim() || "I'm listening — tell me more.";
  } catch (err) {
    console.error("Error sending message:", err);
    return "I'm here — feel free to share whatever is on your mind.";
  }
}

/* -------------------------------------------------------
   REFLECTION GENERATION (IMPROVED)
-------------------------------------------------------- */
export async function generateReflections(
  userMessages: string[]
): Promise<string[]> {
  try {
    const combined = userMessages.join("\n");

    const prompt = `
The user shared these experiences today:

"${combined}"

Your task:
- Generate EXACTLY 3 insights.
- Each MUST begin with: "You…"
- Each MUST reference a **specific detail** the user mentioned
  (event, person, place, activity, feeling).
- Combine:
    • what happened
    • how it made them feel
    • why it mattered
- NO questions.
- NO advice.
- NO assumptions or hallucinations.
- Keep insights warm, simple, reflective.
- Return ONLY a JSON array of 3 strings.

Example output:
[
  "You felt energized seeing your favorite artist perform live.",
  "You enjoyed being in an atmosphere that felt exciting and meaningful to you.",
  "You appreciated how the experience lifted your mood and brought genuine happiness."
]
    `;

    const result = await model.generateContent(prompt);
    const raw = result.response.text();
    const cleaned = cleanJsonResponse(raw);

    const parsed = JSON.parse(cleaned);

    if (!Array.isArray(parsed) || parsed.length !== 3) {
      throw new Error("Invalid reflection response");
    }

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

/* -------------------------------------------------------
   INSIGHT CARD GENERATION (unchanged logic, better prompt)
-------------------------------------------------------- */

export interface Insight {
  icon: string;
  title: string;
  description: string;
  color: string;
}

export async function generateInsights(
  reflections: string[],
  userMessages: string[]
): Promise<Insight[]> {
  try {
    const combinedReflections = reflections.join("\n");
    const combinedMessages = userMessages.join("\n");

    const prompt = `
Create 3 insight cards based on the user's day.

User's original experiences:
"${combinedMessages}"

Generated reflections:
"${combinedReflections}"

For each insight card, generate:
- "icon": an Ionicons name (people, heart, flash, star, chatbubble, musical-notes, sunny, etc.)
- "title": short (2–4 words)
- "description": 1 sentence describing the deeper theme

Format:
[
  { "icon": "people", "title": "Social Joy", "description": "You felt uplifted being around people who mattered to you." },
  { "icon": "musical-notes", "title": "Meaningful Moments", "description": "The concert created a memorable emotional high for you." },
  { "icon": "heart", "title": "Emotional Brightness", "description": "You noticed how the experience boosted your overall mood." }
]

Return ONLY JSON.
`;

    const result = await model.generateContent(prompt);
    const raw = result.response.text();
    const cleaned = cleanJsonResponse(raw);
    const parsed = JSON.parse(cleaned);

    const colors = ["#157B7B", "#C17B5E", "#8B6F47"];

    return parsed.map((item: any, index: number) => ({
      icon: item.icon || "star",
      title: item.title || `Insight ${index + 1}`,
      description: item.description || "A meaningful observation.",
      color: colors[index],
    }));
  } catch (err) {
    console.error("Insight generation error:", err);
    return [
      {
        icon: "people",
        title: "Social connection",
        description: "You shared meaningful moments with others.",
        color: "#157B7B",
      },
      {
        icon: "flash",
        title: "Energy levels",
        description: "You noticed patterns in your energy and mood.",
        color: "#C17B5E",
      },
      {
        icon: "star",
        title: "Daily reflection",
        description: "You took time to think about your experiences.",
        color: "#8B6F47",
      },
    ];
  }
}

/* -------------------------------------------------------
   SPEECH → TRANSCRIPTION (MUCH BETTER)
-------------------------------------------------------- */

// Audio model
const audioModel = genAI.getGenerativeModel({
  model: "gemini-2.0-flash",
});

/**
 * Convert recorded audio → faithful text transcript
 */
export async function transcribeAudio(uri: string): Promise<string> {
  try {
    const audioBase64 = await fetch(uri)
      .then((res) => res.blob())
      .then(
        (blob) =>
          new Promise<string>((resolve) => {
            const reader = new FileReader();
            reader.onloadend = () =>
              resolve((reader.result as string).split(",")[1]);
            reader.readAsDataURL(blob);
          })
      );

    const result = await audioModel.generateContent({
      contents: [
        {
          role: "user",
          parts: [
            {
              inlineData: {
                mimeType: "audio/mp4",
                data: audioBase64,
              },
            },
            {
              text: `
Transcribe the audio.
Rules:
- Preserve EVERY detail: events, people, names, places, feelings.
- Do NOT summarize.
- Do NOT paraphrase.
- Do NOT add or remove meaning.
- Return ONLY clean written text exactly reflecting what the user said.
`
            }
          ],
        },
      ],
      generationConfig: { temperature: 0.2 }
    });

    const text = result.response.text();
    return text?.trim() || "";
  } catch (err) {
    console.error("Transcription error:", err);
    return "";
  }
}
