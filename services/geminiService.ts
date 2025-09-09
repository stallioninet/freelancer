

import { GoogleGenAI, Type } from "@google/genai";
import type { AiGeneratedProject } from '../types.js';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const projectSchema = {
  type: Type.OBJECT,
  properties: {
    title: {
      type: Type.STRING,
      description: "A concise and compelling title for the project, under 15 words.",
    },
    description: {
      type: Type.STRING,
      description: "A detailed, professional project description (2-3 paragraphs) outlining the goals, key features, and deliverables.",
    },
    skills: {
      type: Type.ARRAY,
      items: {
        type: Type.STRING,
        description: "A technical or creative skill required for the project.",
      },
      description: "A list of 5-8 essential skills needed to complete this project.",
    },
    budgetCategory: {
        type: Type.STRING,
        enum: ['Small ($100 - $500)', 'Medium ($500 - $2000)', 'Large ($2000+)'],
        description: "An estimated budget category based on the project's complexity."
    }
  },
  required: ['title', 'description', 'skills', 'budgetCategory'],
};

/**
 * Generates structured project details using the Gemini API based on a user's initial idea.
 * @param {string} idea - The user's project idea as a string.
 * @returns {Promise<AiGeneratedProject>} A promise that resolves to a structured project object.
 * @throws {Error} Throws an error if the API call fails or the response is malformed.
 */
export async function generateProjectDetails(idea: string): Promise<AiGeneratedProject> {
  try {
    const prompt = `
      Act as an experienced project manager creating a job posting for a freelancer platform.
      Based on the user's idea, generate a complete, well-structured project post.
      The tone should be professional, clear, and encouraging.
      
      User's Idea: "${idea}"
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: projectSchema,
      },
    });

    const jsonString = response.text.trim();
    const parsedJson = JSON.parse(jsonString);

    // Validate the parsed object to ensure it matches the expected type
    if (
      typeof parsedJson.title === 'string' &&
      typeof parsedJson.description === 'string' &&
      Array.isArray(parsedJson.skills) &&
      parsedJson.skills.every((s: unknown) => typeof s === 'string') &&
      ['Small ($100 - $500)', 'Medium ($500 - $2000)', 'Large ($2000+)'].includes(parsedJson.budgetCategory)
    ) {
      return parsedJson as AiGeneratedProject;
    } else {
      console.error("Parsed JSON does not match AiGeneratedProject type:", parsedJson);
      throw new Error("AI returned data in an unexpected format.");
    }

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to generate project details. The AI service may be unavailable or the request was malformed.");
  }
}