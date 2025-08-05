'use server';

/**
 * @fileOverview Personalized journal prompts flow. Provides personalized prompts based on past entries.
 *
 * - personalizedJournalPrompts - A function that generates personalized journal prompts.
 * - PersonalizedPromptsInput - The input type for the personalizedJournalPrompts function.
 * - PersonalizedPromptsOutput - The return type for the personalizedJournalPrompts function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedPromptsInputSchema = z.object({
  pastEntries: z.string().describe('The user\'s past journal entries.'),
});
export type PersonalizedPromptsInput = z.infer<
  typeof PersonalizedPromptsInputSchema
>;

const PersonalizedPromptsOutputSchema = z.object({
  prompt: z.string().describe('A personalized journal prompt.'),
});
export type PersonalizedPromptsOutput = z.infer<
  typeof PersonalizedPromptsOutputSchema
>;

export async function personalizedJournalPrompts(
  input: PersonalizedPromptsInput
): Promise<PersonalizedPromptsOutput> {
  return personalizedPromptsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedPromptsPrompt',
  input: {schema: PersonalizedPromptsInputSchema},
  output: {schema: PersonalizedPromptsOutputSchema},
  prompt: `You are a personal journal assistant. Generate a single thoughtful and unique journaling prompt based on the user\'s past entries, tailored to encourage deeper self-reflection.

Past Entries: {{{pastEntries}}}

Prompt:`,
});

const personalizedPromptsFlow = ai.defineFlow(
  {
    name: 'personalizedPromptsFlow',
    inputSchema: PersonalizedPromptsInputSchema,
    outputSchema: PersonalizedPromptsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
