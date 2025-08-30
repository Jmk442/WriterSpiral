import React, { useState, useEffect } from "react";
import { Button } from "./Button";
import { Card } from "./Card";
import { Switch } from "./Switch";
import { Slider } from "./Slider";
import { Label } from "./Label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./Select";
import {
  Accessibility,
  Focus,
  Mic,
  Volume2,
  Eye,
  Type,
  Palette,
  Settings,
  X,
} from "lucide-react";

export interface AccessibilitySettings {
  focusMode: boolean;
  voiceCommands: boolean;
  textToSpeech: boolean;
  readingSpeed: number;
  fontSize: number;
  lineHeight: number;
  contrast: "normal" | "high" | "dark";
  colorTheme: "default" | "dyslexia" | "warm" | "cool";
  reducedMotion: boolean;
  autoSave: boolean;
  wordGoals: boolean;
  breakReminders: boolean;
  aiLevel: "low" | "medium" | "high";
  narrativeStyle: "story-driven" | "balanced" | "structured";
  visualStyle: "dynamic" | "calm" | "clear";
  taskFlow: "step-by-step" | "big-picture" | "free-form";
  targetAudience: "student" | "family" | "university" | "exposure" | "personal";
}

interface AccessibilityPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onSettingsChange: (settings: AccessibilitySettings) => void;
}

export function AccessibilityPanel({
  isOpen,
  onClose,
  onSettingsChange,
}: AccessibilityPanelProps) {
  const [settings, setSettings] = useState<AccessibilitySettings>({
    focusMode: false,
    voiceCommands: false,
    textToSpeech: false,
    readingSpeed: 150,
    fontSize: 16,
    lineHeight: 1.5,
    contrast: "normal",
    colorTheme: "default",
    reducedMotion: false,
    autoSave: false,
    wordGoals: false,
    breakReminders: false,
    aiLevel: "medium",
    narrativeStyle: "balanced",
    visualStyle: "clear",
    taskFlow: "step-by-step",
    targetAudience: "family",
  });

  // Load settings from localStorage on mount
  useEffect(() => {
    const savedSettings = localStorage.getItem("accessibility-settings");
    if (savedSettings) {
      const parsed = JSON.parse(savedSettings);
      parsed.focusMode = false; // Don't auto-enable focus mode
      setSettings(parsed);
      onSettingsChange(parsed);
    }
  }, []);

  // Save settings to localStorage and notify parent
  const updateSetting = (key: keyof AccessibilitySettings, value: any) => {
    const newSettings = {
      ...settings,
      [key]: value,
    };
    setSettings(newSettings);
    localStorage.setItem("accessibility-settings", JSON.stringify(newSettings));
    onSettingsChange(newSettings);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center gap-2">
            <Accessibility className="text-blue-600" size={24} />
            <h2 className="text-xl font-semibold">Accessibility Settings</h2>
          </div>
          <Button variant="ghost" onClick={onClose} size="sm">
            <X size={20} />
          </Button>
        </div>

        <div className="p-6 space-y-6">
          {/* Focus & Concentration */}
          <section>
            <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
              <Focus size={20} />
              Focus & Concentration
            </h3>
            <div className="grid gap-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="focus-mode">Focus Mode (distraction-free writing)</Label>
                <Switch
                  id="focus-mode"
                  checked={settings.focusMode}
                  onCheckedChange={(checked) => updateSetting("focusMode", checked)}
                />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="reduced-motion">Reduce animations</Label>
                <Switch
                  id="reduced-motion"
                  checked={settings.reducedMotion}
                  onCheckedChange={(checked) => updateSetting("reducedMotion", checked)}
                />
              </div>
            </div>
          </section>

          {/* Text & Reading */}
          <section>
            <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
              <Type size={20} />
              Text & Reading
            </h3>
            <div className="grid gap-4">
              <div>
                <Label htmlFor="font-size">Font Size: {settings.fontSize}px</Label>
                <Slider
                  id="font-size"
                  min={12}
                  max={24}
                  step={1}
                  value={[settings.fontSize]}
                  onValueChange={([value]) => updateSetting("fontSize", value)}
                  className="mt-2"
                />
              </div>
              <div>
                <Label htmlFor="line-height">Line Height: {settings.lineHeight}</Label>
                <Slider
                  id="line-height"
                  min={1.2}
                  max={2.0}
                  step={0.1}
                  value={[settings.lineHeight]}
                  onValueChange={([value]) => updateSetting("lineHeight", value)}
                  className="mt-2"
                />
              </div>
            </div>
          </section>

          {/* Voice & Audio */}
          <section>
            <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
              <Volume2 size={20} />
              Voice & Audio
            </h3>
            <div className="grid gap-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="text-to-speech">Text-to-speech</Label>
                <Switch
                  id="text-to-speech"
                  checked={settings.textToSpeech}
                  onCheckedChange={(checked) => updateSetting("textToSpeech", checked)}
                />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="voice-commands">Voice commands</Label>
                <Switch
                  id="voice-commands"
                  checked={settings.voiceCommands}
                  onCheckedChange={(checked) => updateSetting("voiceCommands", checked)}
                />
              </div>
              <div>
                <Label htmlFor="reading-speed">Reading Speed: {settings.readingSpeed} WPM</Label>
                <Slider
                  id="reading-speed"
                  min={100}
                  max={300}
                  step={10}
                  value={[settings.readingSpeed]}
                  onValueChange={([value]) => updateSetting("readingSpeed", value)}
                  className="mt-2"
                />
              </div>
            </div>
          </section>

          {/* Visual & Colors */}
          <section>
            <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
              <Palette size={20} />
              Visual & Colors
            </h3>
            <div className="grid gap-4">
              <div>
                <Label htmlFor="contrast">Contrast</Label>
                <Select
                  value={settings.contrast}
                  onValueChange={(value) => updateSetting("contrast", value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="normal">Normal</SelectItem>
                    <SelectItem value="high">High Contrast</SelectItem>
                    <SelectItem value="dark">Dark Mode</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="color-theme">Color Theme</Label>
                <Select
                  value={settings.colorTheme}
                  onValueChange={(value) => updateSetting("colorTheme", value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="default">Default</SelectItem>
                    <SelectItem value="dyslexia">Dyslexia-Friendly</SelectItem>
                    <SelectItem value="warm">Warm Colors</SelectItem>
                    <SelectItem value="cool">Cool Colors</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </section>
        </div>
      </Card>
    </div>
  );
}