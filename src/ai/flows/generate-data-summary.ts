'use server';

/**
 * @fileOverview Generates a complex summary of data from a spreadsheet.
 *
 * - generateDataSummary - A function that generates a summary of the data.
 * - GenerateDataSummaryInput - The input type for the generateDataSummary function.
 * - GenerateDataSummaryOutput - The return type for the generateDataSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDataSummaryInputSchema = z.object({
  spreadsheetData: z
    .string()
    .describe('Data from the spreadsheet in string format.'),
});
export type GenerateDataSummaryInput = z.infer<typeof GenerateDataSummaryInputSchema>;

const GenerateDataSummaryOutputSchema = z.object({
  summary: z.string().describe('A complex summary of the data.'),
});
export type GenerateDataSummaryOutput = z.infer<typeof GenerateDataSummaryOutputSchema>;

export async function generateDataSummary(input: GenerateDataSummaryInput): Promise<GenerateDataSummaryOutput> {
  return generateDataSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateDataSummaryPrompt',
  input: {schema: GenerateDataSummaryInputSchema},
  output: {schema: GenerateDataSummaryOutputSchema},
  prompt: `You are an expert data analyst. Generate a complex summary of the following data:\n\n{{spreadsheetData}}`,
});

const generateDataSummaryFlow = ai.defineFlow(
  {
    name: 'generateDataSummaryFlow',
    inputSchema: GenerateDataSummaryInputSchema,
    outputSchema: GenerateDataSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
