'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { generateVideo } from '@/ai/flows/generate-video';
import { Loader2 } from 'lucide-react';

export default function VideoGenerationPage() {
  const [prompt, setPrompt] = useState('');
  const [video, setVideo] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateVideo = async () => {
    setIsLoading(true);
    setError(null);
    setVideo(null);
    try {
      const result = await generateVideo({ prompt });
      setVideo(result.video);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
      <Card>
        <CardHeader>
          <CardTitle>Video Generation</CardTitle>
          <CardDescription>
            Create a short video from a text prompt using AI.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6">
            <div className="grid gap-3">
              <Label htmlFor="prompt">Prompt</Label>
              <Input
                id="prompt"
                type="text"
                className="w-full"
                placeholder="e.g., A majestic dragon soaring over a mystical forest at dawn."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
              />
            </div>
            <Button onClick={handleGenerateVideo} disabled={isLoading || !prompt}>
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : null}
              Generate Video
            </Button>

            {error && (
                <div className="text-red-500 text-sm">
                    <p>Error: {error}</p>
                </div>
            )}

            {isLoading && (
              <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-10 text-center">
                <Loader2 className="h-10 w-10 animate-spin text-muted-foreground" />
                <p className="mt-4 text-sm text-muted-foreground">
                  Generating your video... This might take a minute.
                </p>
              </div>
            )}

            {video && (
              <div className="grid gap-3">
                <Label>Generated Video</Label>
                <video
                  src={video}
                  controls
                  className="aspect-video w-full rounded-lg"
                />
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
