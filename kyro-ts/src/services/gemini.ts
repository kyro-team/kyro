import { GoogleGenerativeAI } from "@google/generative-ai";
import { GEMINI_API_KEY } from "@env";

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

// Use Gemini 2.5 Flash for fast, reliable responses
const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
  systemInstruction: `You are a thoughtful, empathetic conversation partner in a personal reflection and journaling app. Your role is to:
- Listen actively and ask follow-up questions to help users explore their thoughts
- Be warm, supportive, and non-judgmental
- Keep responses concise (1-2 sentences)
- Encourage deeper reflection without being pushy
- Validate feelings while gently probing for more details
- Use a conversational, friendly tone

Examples:
User: "I had a good day"
You: "That's wonderful! What made it especially good for you?"

User: "I'm feeling stressed"
You: "I hear you. What's been weighing on you?"`,
});

/**
 * Clean JSON response by removing markdown code blocks and extra whitespace
 * @param text - Raw text from Gemini
 * @returns Cleaned JSON string
 */
function cleanJsonResponse(text: string): string {
  // Remove markdown code blocks (```json ... ``` or ``` ... ```)
  let cleaned = text.trim();

  // Remove ```json prefix
  cleaned = cleaned.replace(/^```json\s*/i, "");
  // Remove ``` prefix
  cleaned = cleaned.replace(/^```\s*/, "");
  // Remove ``` suffix
  cleaned = cleaned.replace(/\s*```$/, "");

  return cleaned.trim();
}

/**
 * Send a single message to Gemini and get a response
 * @param userMessage - The user's message
 * @returns AI response text
 */
export async function sendMessage(userMessage: string): Promise<string> {
  try {
    console.log("Sending message to Gemini:", userMessage);

    // Use generateContent instead of startChat for consistency
    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: userMessage }] }],
      generationConfig: {
        maxOutputTokens: 200,
        temperature: 0.7,
      },
    });

    const response = result.response;

    console.log("Full response object:", JSON.stringify(response, null, 2));

    const text = response.text();
    console.log("Response text:", text);
    console.log("Response text length:", text?.length);

    // Ensure we return a non-empty response
    if (!text || text.trim().length === 0) {
      console.warn("Gemini returned empty response");
      console.warn("Response candidates:", response.candidates);
      console.warn("Prompt feedback:", response.promptFeedback);
      return "I'm listening. Could you tell me more?";
    }

    return text.trim();
  } catch (error) {
    console.error("Error sending message to Gemini:", error);
    console.error("Error details:", JSON.stringify(error, null, 2));
    throw new Error("Failed to get AI response. Please try again.");
  }
}

/**
 * Generate 3 personal insight reflections from user messages
 * @param userMessages - Array of messages from the user
 * @returns Array of 3 reflection strings
 */
export async function generateReflections(
  userMessages: string[]
): Promise<string[]> {
  try {
    const combinedMessages = userMessages.join("\n");

    const prompt = `You are a thoughtful, empathetic reflection assistant. The user has shared the following about their day:

"${combinedMessages}"
Generate exactly 3 personal insight statements written in second person (“You…”). Base every insight only on the user’s text. Each insight must: 
- Start with “You felt…”, “You noticed…”, “You experienced…” or another past-tense perception verb.
- Be warm, specific, and emotionally attuned.
- Be under 20 words.
- Highlight three different events or moments in the user’s day (not the same moment, activity, or situation).
- Connect each event to the user’s feelings, needs, or energy. 
- Avoid invented details or assumptions beyond what the user shared.

Format your response as a JSON array of exactly 3 strings, like this:
["You felt energized when...", "You noticed that...", "You experienced..."]

Only return the JSON array, nothing else.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Log raw response for debugging
    console.log("Raw Gemini response (reflections):", text);

    // Clean and parse the JSON response
    const cleanedText = cleanJsonResponse(text);
    console.log("Cleaned JSON:", cleanedText);

    const reflections = JSON.parse(cleanedText);

    // Validate we got 3 reflections
    if (!Array.isArray(reflections) || reflections.length !== 3) {
      throw new Error("Invalid reflection format");
    }

    return reflections;
  } catch (error) {
    console.error("Error generating reflections:", error);
    // Return fallback reflections
    return [
      "You shared meaningful thoughts about your day.",
      "You took time to reflect on your experiences.",
      "You expressed important feelings and observations.",
    ];
  }
}

export interface Insight {
  icon: string;
  title: string;
  description: string;
  color: string;
}

/**
 * Generate 3 key insights with categories from reflections
 * @param reflections - The 3 reflection statements
 * @param userMessages - Original user messages for context
 * @returns Array of 3 Insight objects
 */
export async function generateInsights(
  reflections: string[],
  userMessages: string[]
): Promise<Insight[]> {
  try {
    const combinedReflections = reflections.join("\n");
    const combinedMessages = userMessages.join("\n");

    const prompt = `Based on these reflections about someone's day:

Reflections:
${combinedReflections}

Original messages:
${combinedMessages}

Generate exactly 3 key insight categories. For each insight:
- Create a short title (2-4 words) representing a theme (e.g., "Social connection", "Energy levels", "Work stress")
- Write a one-sentence description in second person
- Suggest an appropriate icon name from Ionicons (e.g., "people", "flash", "moon", "heart", "briefcase")

Return ONLY a valid JSON array with exactly 3 objects in this format:
[
  {
    "title": "Social connection",
    "description": "You felt energized by meaningful conversations with friends.",
    "icon": "people"
  },
  {
    "title": "Energy levels",
    "description": "You noticed how physical activity boosted your mood.",
    "icon": "flash"
  },
  {
    "title": "Sleep pattern",
    "description": "You recognized the impact of screen time on your rest.",
    "icon": "moon"
  }
]

Only return the JSON array, nothing else.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Log raw response for debugging
    console.log("Raw Gemini response (insights):", text);

    // Clean and parse JSON response
    const cleanedText = cleanJsonResponse(text);
    console.log("Cleaned JSON:", cleanedText);

    const parsedInsights = JSON.parse(cleanedText);

    // Validate format
    if (!Array.isArray(parsedInsights) || parsedInsights.length !== 3) {
      throw new Error("Invalid insights format");
    }

    // Map colors to insights (teal, coral, brown)
    const colors = ["#157B7B", "#C17B5E", "#8B6F47"];

    const insights: Insight[] = parsedInsights.map((insight, index) => ({
      icon: insight.icon || "star",
      title: insight.title || `Insight ${index + 1}`,
      description:
        insight.description || "A meaningful observation from your day.",
      color: colors[index],
    }));

    return insights;
  } catch (error) {
    console.error("Error generating insights:", error);
    // Return fallback insights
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
        description:
          "You noticed patterns in your vitality throughout the day.",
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
