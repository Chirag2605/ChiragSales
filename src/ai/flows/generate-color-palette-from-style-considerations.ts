'use server';

/**
 * @fileOverview A color palette generation AI agent based on style considerations.
 *
 * - generateColorPaletteFromStyleConsiderations - A function that handles the color palette generation process.
 * - GenerateColorPaletteInput - The input type for the generateColorPaletteFromStyleConsiderations function.
 * - GenerateColorPaletteOutput - The return type for the generateColorPaletteFromStyleConsiderations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateColorPaletteInputSchema = z.object({
  styleConsiderations: z
    .string()
    .describe(
      'A description of the desired style considerations for the color palette. e.g. modern, minimalist, trustworthy.'
    ),
});
export type GenerateColorPaletteInput = z.infer<typeof GenerateColorPaletteInputSchema>;

const GenerateColorPaletteOutputSchema = z.object({
  colorPalette: z
    .array(z.string())
    .describe('An array of hex color codes that represent the generated color palette.'),
});
export type GenerateColorPaletteOutput = z.infer<typeof GenerateColorPaletteOutputSchema>;

export async function generateColorPaletteFromStyleConsiderations(
  input: GenerateColorPaletteInput
): Promise<GenerateColorPaletteOutput> {
  return generateColorPaletteFromStyleConsiderationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateColorPalettePrompt',
  input: {schema: GenerateColorPaletteInputSchema},
  output: {schema: GenerateColorPaletteOutputSchema},
  prompt: `You are a color palette expert. Given the style considerations, generate a color palette consisting of hex codes.

Style Considerations: {{{styleConsiderations}}}

Output the color palette as a JSON array of hex codes. For example: ["#4F46E5", "#F9FAFB", "#06B6D4"]`,
});

const generateColorPaletteFromStyleConsiderationsFlow = ai.defineFlow(
  {
    name: 'generateColorPaletteFromStyleConsiderationsFlow',
    inputSchema: GenerateColorPaletteInputSchema,
    outputSchema: GenerateColorPaletteOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
