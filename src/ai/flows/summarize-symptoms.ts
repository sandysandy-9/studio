'use server';

/**
 * @fileOverview Summarizes user-logged symptoms to provide a quick health overview.
 *
 * - summarizeSymptoms - A function to summarize symptoms.
 * - SummarizeSymptomsInput - The input type for the summarizeSymptoms function.
 * - SummarizeSymptomsOutput - The return type for the summarizeSymptoms function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeSymptomsInputSchema = z.object({
  symptoms: z
    .string()
    .describe(
      'A string containing the user-logged symptoms, ideally with associated dates.'
    ),
});
export type SummarizeSymptomsInput = z.infer<typeof SummarizeSymptomsInputSchema>;

const SummarizeSymptomsOutputSchema = z.object({
  summary: z
    .string()
    .describe('A concise summary of the user-logged symptoms.'),
});
export type SummarizeSymptomsOutput = z.infer<typeof SummarizeSymptomsOutputSchema>;

export async function summarizeSymptoms(input: SummarizeSymptomsInput): Promise<SummarizeSymptomsOutput> {
  return summarizeSymptomsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeSymptomsPrompt',
  input: {schema: SummarizeSymptomsInputSchema},
  output: {schema: SummarizeSymptomsOutputSchema},
  prompt: `You are an AI assistant that summarizes a user's logged symptoms to provide a quick overview of their health status.

  Summarize the following symptoms:
  {{{symptoms}}}
  `,
});

const summarizeSymptomsFlow = ai.defineFlow(
  {
    name: 'summarizeSymptomsFlow',
    inputSchema: SummarizeSymptomsInputSchema,
    outputSchema: SummarizeSymptomsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
