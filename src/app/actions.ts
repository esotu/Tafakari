
'use server';

import {
  personalizedJournalPrompts,
  type PersonalizedPromptsInput,
} from '@/ai/flows/personalized-prompts';

export async function getAIPrompt(
  input: PersonalizedPromptsInput
): Promise<{ prompt: string | null; error: string | null }> {
  try {
    const result = await personalizedJournalPrompts(input);
    return { prompt: result.prompt, error: null };
  } catch (error) {
    console.error('Error generating AI prompt:', error);
    return { prompt: null, error: 'Failed to generate a new prompt. Please try again.' };
  }
}
