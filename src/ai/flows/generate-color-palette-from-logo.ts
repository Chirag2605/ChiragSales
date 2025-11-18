'use server';
/**
 * @fileOverview Generates a color palette from a logo image using AI.
 *
 * - generateColorPaletteFromLogo - A function that takes a logo image data URI and generates a color palette.
 * - GenerateColorPaletteFromLogoInput - The input type for the generateColorPaletteFromLogo function.
 * - GenerateColorPaletteFromLogoOutput - The return type for the generateColorPaletteFromLogo function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateColorPaletteFromLogoInputSchema = z.object({
  logoDataUri: z
    .string()
    .describe(
      "A logo image, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type GenerateColorPaletteFromLogoInput = z.infer<typeof GenerateColorPaletteFromLogoInputSchema>;

const GenerateColorPaletteFromLogoOutputSchema = z.object({
  colorPalette: z
    .array(z.string())
    .describe('An array of hex color codes generated from the logo.'),
});
export type GenerateColorPaletteFromLogoOutput = z.infer<typeof GenerateColorPaletteFromLogoOutputSchema>;

export async function generateColorPaletteFromLogo(
  input: GenerateColorPaletteFromLogoInput
): Promise<GenerateColorPaletteFromLogoOutput> {
  return generateColorPaletteFromLogoFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateColorPaletteFromLogoPrompt',
  input: {schema: GenerateColorPaletteFromLogoInputSchema},
  output: {schema: GenerateColorPaletteFromLogoOutputSchema},
  prompt: `You are an expert color palette generator for web applications. Given a logo image, extract the
  dominant colors and generate a color palette of 5 hex codes that would be suitable for use in a web application.
  Return the color palette as a JSON array.

  Logo Image: {{media url=logoDataUri}}
  `,
});

const generateColorPaletteFromLogoFlow = ai.defineFlow(
  {
    name: 'generateColorPaletteFromLogoFlow',
    inputSchema: GenerateColorPaletteFromLogoInputSchema,
    outputSchema: GenerateColorPaletteFromLogoOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
