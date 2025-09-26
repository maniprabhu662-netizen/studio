'use server';

/**
 * @fileOverview An AI agent for generating smart meeting preparation suggestions.
 *
 * - smartMeetingPrep - A function that handles the meeting preparation process.
 * - SmartMeetingPrepInput - The input type for the smartMeetingPrep function.
 * - SmartMeetingPrepOutput - The return type for the smartMeetingPrep function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SmartMeetingPrepInputSchema = z.object({
  appointmentDetails: z
    .string()
    .describe('Detailed information about the upcoming appointment, including purpose, attendees, and agenda.'),
});
export type SmartMeetingPrepInput = z.infer<typeof SmartMeetingPrepInputSchema>;

const SmartMeetingPrepOutputSchema = z.object({
  suggestions: z
    .string()
    .describe('A list of suggestions, questions, or to-dos to help the user prepare for a more productive meeting.'),
});
export type SmartMeetingPrepOutput = z.infer<typeof SmartMeetingPrepOutputSchema>;

export async function smartMeetingPrep(input: SmartMeetingPrepInput): Promise<SmartMeetingPrepOutput> {
  return smartMeetingPrepFlow(input);
}

const prompt = ai.definePrompt({
  name: 'smartMeetingPrepPrompt',
  input: {schema: SmartMeetingPrepInputSchema},
  output: {schema: SmartMeetingPrepOutputSchema},
  prompt: `You are an AI assistant designed to help users prepare for upcoming appointments.

  Analyze the following appointment details and provide a list of suggestions, questions, or to-dos that could help the user have a more productive meeting.

  Appointment Details: {{{appointmentDetails}}}

  Suggestions:`,
});

const smartMeetingPrepFlow = ai.defineFlow(
  {
    name: 'smartMeetingPrepFlow',
    inputSchema: SmartMeetingPrepInputSchema,
    outputSchema: SmartMeetingPrepOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
