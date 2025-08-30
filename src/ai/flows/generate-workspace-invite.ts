'use server';

/**
 * @fileOverview AI agent for generating or approving Workspace invitations.
 *
 * - generateWorkspaceInvite - A function that handles the workspace invite generation/approval process.
 * - GenerateWorkspaceInviteInput - The input type for the generateWorkspaceInvite function.
 * - GenerateWorkspaceInviteOutput - The return type for the generateWorkspaceInvite function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateWorkspaceInviteInputSchema = z.object({
  userEmail: z.string().email().describe('The email address of the user to invite.'),
  workspaceName: z.string().describe('The name of the workspace.'),
  workspaceMembers: z.array(z.string().email()).describe('A list of current workspace member email addresses.'),
  securityConfiguration: z.string().describe('A description of the workspace security configuration and policies.'),
});
export type GenerateWorkspaceInviteInput = z.infer<typeof GenerateWorkspaceInviteInputSchema>;

const GenerateWorkspaceInviteOutputSchema = z.object({
  shouldApprove: z.boolean().describe('Whether the invitation should be automatically approved.'),
  reason: z.string().describe('The reasoning behind the approval or rejection of the invitation.'),
});
export type GenerateWorkspaceInviteOutput = z.infer<typeof GenerateWorkspaceInviteOutputSchema>;

export async function generateWorkspaceInvite(input: GenerateWorkspaceInviteInput): Promise<GenerateWorkspaceInviteOutput> {
  return generateWorkspaceInviteFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateWorkspaceInvitePrompt',
  input: {schema: GenerateWorkspaceInviteInputSchema},
  output: {schema: GenerateWorkspaceInviteOutputSchema},
  prompt: `You are an AI assistant responsible for evaluating workspace invitation requests.

  Based on the following information, determine if the invitation for the user should be automatically approved or if it requires manual review.

  User Email: {{{userEmail}}}
  Workspace Name: {{{workspaceName}}}
  Workspace Members: {{#each workspaceMembers}}{{{this}}}, {{/each}}
  Security Configuration: {{{securityConfiguration}}}

  Consider the user's email address, the workspace name, the current members of the workspace, and the security configuration.

  If the user's email domain matches the domain of existing workspace members and the security configuration allows it, automatically approve the invitation.
  If the user's email is from a public domain (e.g., gmail.com, outlook.com) or the security configuration requires manual review for all new members, set shouldApprove to false.

  Provide a clear and concise reason for your decision in the 'reason' field.
`,
});

const generateWorkspaceInviteFlow = ai.defineFlow(
  {
    name: 'generateWorkspaceInviteFlow',
    inputSchema: GenerateWorkspaceInviteInputSchema,
    outputSchema: GenerateWorkspaceInviteOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
