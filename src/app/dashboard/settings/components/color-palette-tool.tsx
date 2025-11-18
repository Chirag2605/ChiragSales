'use client';

import { useState, type ChangeEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  generateColorPaletteFromLogo,
  GenerateColorPaletteFromLogoOutput,
} from '@/ai/flows/generate-color-palette-from-logo';
import {
  generateColorPaletteFromStyleConsiderations,
  GenerateColorPaletteOutput,
} from '@/ai/flows/generate-color-palette-from-style-considerations';
import { Loader2, Palette, Upload } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';

export function ColorPaletteTool() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('style');
  const [isLoading, setIsLoading] = useState(false);
  const [styleConsiderations, setStyleConsiderations] = useState('');
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [logoDataUri, setLogoDataUri] = useState<string | null>(null);
  const [palette, setPalette] = useState<string[] | null>(null);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        toast({
          variant: 'destructive',
          title: 'Invalid File Type',
          description: 'Please upload an image file.',
        });
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result as string);
        setLogoDataUri(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerateFromStyle = async () => {
    if (!styleConsiderations) {
      toast({
        variant: 'destructive',
        title: 'Input Required',
        description: 'Please describe the style you want.',
      });
      return;
    }
    setIsLoading(true);
    setPalette(null);
    try {
      const result: GenerateColorPaletteOutput =
        await generateColorPaletteFromStyleConsiderations({
          styleConsiderations,
        });
      setPalette(result.colorPalette);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Generation Failed',
        description: 'Could not generate palette. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateFromLogo = async () => {
    if (!logoDataUri) {
      toast({
        variant: 'destructive',
        title: 'Logo Required',
        description: 'Please upload a logo image first.',
      });
      return;
    }
    setIsLoading(true);
    setPalette(null);
    try {
      const result: GenerateColorPaletteFromLogoOutput =
        await generateColorPaletteFromLogo({ logoDataUri });
      setPalette(result.colorPalette);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Generation Failed',
        description: 'Could not generate palette from logo. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const ColorPaletteDisplay = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-10 text-center">
          <Loader2 className="h-10 w-10 animate-spin text-muted-foreground" />
          <p className="mt-4 text-sm text-muted-foreground">
            Generating your color palette...
          </p>
        </div>
      );
    }

    if (!palette) {
      return (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-10 text-center">
          <Palette className="h-10 w-10 text-muted-foreground" />
          <p className="mt-4 text-sm text-muted-foreground">
            Your generated palette will appear here.
          </p>
        </div>
      );
    }

    return (
      <div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {palette.map((color, index) => (
            <div key={index} className="flex flex-col items-center gap-2">
              <div
                className="h-24 w-full rounded-lg shadow-inner"
                style={{ backgroundColor: color }}
              />
              <span className="text-sm font-medium">{color}</span>
            </div>
          ))}
        </div>
        <Button className="mt-6 w-full">Apply Palette</Button>
      </div>
    );
  };

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Tabs defaultValue="style" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="style">From Style</TabsTrigger>
          <TabsTrigger value="logo">From Logo</TabsTrigger>
        </TabsList>
        <TabsContent value="style" className="mt-4">
          <div className="space-y-4">
            <Label htmlFor="style-considerations">Style Considerations</Label>
            <Textarea
              id="style-considerations"
              placeholder="e.g., modern, minimalist, trustworthy, energetic..."
              value={styleConsiderations}
              onChange={(e) => setStyleConsiderations(e.target.value)}
              rows={4}
            />
            <Button onClick={handleGenerateFromStyle} disabled={isLoading} className="w-full">
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : null}
              Generate Palette
            </Button>
          </div>
        </TabsContent>
        <TabsContent value="logo" className="mt-4">
          <div className="space-y-4">
            <Label htmlFor="logo-upload">Upload Logo</Label>
            <div className="flex items-center justify-center w-full">
              <label
                htmlFor="logo-upload-input"
                className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-lg cursor-pointer bg-muted/50 hover:bg-muted"
              >
                {logoPreview ? (
                  <Image
                    src={logoPreview}
                    alt="Logo preview"
                    width={128}
                    height={128}
                    className="object-contain h-32"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <Upload className="w-8 h-8 mb-4 text-muted-foreground" />
                    <p className="mb-2 text-sm text-muted-foreground">
                      <span className="font-semibold">Click to upload</span> or drag
                      and drop
                    </p>
                    <p className="text-xs text-muted-foreground">
                      SVG, PNG, JPG or GIF
                    </p>
                  </div>
                )}
                <Input
                  id="logo-upload-input"
                  type="file"
                  className="hidden"
                  onChange={handleFileChange}
                  accept="image/*"
                />
              </label>
            </div>
            <Button onClick={handleGenerateFromLogo} disabled={isLoading || !logoDataUri} className="w-full">
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : null}
              Generate from Logo
            </Button>
          </div>
        </TabsContent>
      </Tabs>
      <div className="rounded-lg bg-muted/50 p-6">
        <ColorPaletteDisplay />
      </div>
    </div>
  );
}
