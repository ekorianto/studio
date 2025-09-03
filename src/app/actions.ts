"use server";

import { generateDataSummary } from "@/ai/flows/generate-data-summary";

export async function getAiSummary(data: string) {
  try {
    // Artificial delay to simulate network latency
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const result = await generateDataSummary({ spreadsheetData: data });
    return { success: true, summary: result.summary };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Failed to generate summary." };
  }
}
