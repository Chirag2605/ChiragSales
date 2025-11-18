import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ColorPaletteTool } from './components/color-palette-tool';

export default function SettingsPage() {
  return (
    <div className="mx-auto grid w-full max-w-6xl gap-6">
      <div className="grid gap-2">
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground">
          Manage your workspace and appearance settings.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Color Palette Customization</CardTitle>
          <CardDescription>
            Use our AI tool to generate a new color palette for your workspace.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ColorPaletteTool />
        </CardContent>
      </Card>
    </div>
  );
}
