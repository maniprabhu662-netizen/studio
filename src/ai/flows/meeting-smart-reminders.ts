'use server';

/**
 * @fileOverview An AI agent for generating smart meeting preparation suggestions.
 *
 * - meetingSmartReminders - A function that handles the meeting preparation process.
 * - MeetingSmartRemindersInput - The input type for the meetingSmartReminders function.
 * - MeetingSmartRemindersOutput - The return type for the meetingSmartReminders function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MeetingSmartRemindersInputSchema = z.object({
  appointmentDetails: z
    .string()
    .describe('Detailed information about the upcoming appointment, including purpose, attendees, and agenda.'),
});
export type MeetingSmartRemindersInput = z.infer<typeof MeetingSmartRemindersInputSchema>;

const MeetingSmartRemindersOutputSchema = z.object({
  suggestions: z
    .string()
    .describe('A list of suggestions, questions, or to-dos to help the user prepare for a more productive meeting.'),
});
export type MeetingSmartRemindersOutput = z.infer<typeof MeetingSmartRemindersOutputSchema>;

export async function meetingSmartReminders(input: MeetingSmartRemindersInput): Promise<MeetingSmartRemindersOutput> {
  return meetingSmartRemindersFlow(input);
}

const prompt = ai.definePrompt({
  name: 'meetingSmartRemindersPrompt',
  input: {schema: MeetingSmartRemindersInputSchema},
  output: {schema: MeetingSmartRemindersOutputSchema},
  prompt: `You are an AI assistant designed to help users prepare for upcoming appointments.

  Analyze the following appointment details and provide a list of suggestions, questions, or to-dos that could help the user have a more productive meeting.

  Appointment Details: {{{appointmentDetails}}}

  Suggestions:`,
});

const meetingSmartRemindersFlow = ai.defineFlow(
  {
    name: 'meetingSmartRemindersFlow',
    inputSchema: MeetingSmartRemindersInputSchema,
    outputSchema: MeetingSmartRemindersOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
