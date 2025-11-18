'use server';
import { config } from 'dotenv';
config();

import '@/ai/flows/generate-color-palette-from-logo.ts';
import '@/ai/flows/generate-color-palette-from-style-considerations.ts';
import '@/ai/flows/generate-video.ts';
