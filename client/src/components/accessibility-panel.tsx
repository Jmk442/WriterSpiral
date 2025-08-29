import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Accessibility,
  Focus,
  Mic,
  Volume2,
  Eye,
  Type,
  Palette,
  Moon,
  Sun,
  Settings,
  X,
} from "lucide-react";
import { ThemeCustomizer, useTheme } from "./theme-customizer";

interface AccessibilitySettings {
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
}

export function AccessibilityPanel({
  isOpen,
  onClose,
  onSettingsChange,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSettingsChange: (settings: AccessibilitySettings) => void;
}) {
  const { currentTheme, changeTheme } = useTheme();
  const [showThemeCustomizer, setShowThemeCustomizer] = useState(false);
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
    autoSave: false, // Now enabled with smart limits
    wordGoals: false,
    breakReminders: false,
  });

  // Load settings from localStorage on mount
  useEffect(() => {
    const savedSettings = localStorage.getItem("spiralaccessibility-settings");
    if (savedSettings) {
      const parsed = JSON.parse(savedSettings);
      // Auto-save now has smart limits, but default to off for user choice
      if (parsed.autoSave === undefined) parsed.autoSave = false;
      // Don't auto-enable focus mode on app load - user should choose when to enter focus mode
      parsed.focusMode = false;
      setSettings(parsed);
      onSettingsChange(parsed);
    }
  }, []); // Remove onSettingsChange dependency to prevent infinite loop

  // Save settings to localStorage and notify parent
  const updateSetting = (key: keyof AccessibilitySettings, value: any) => {
    const newSettings = {
      ...settings,
      [key]: value,
    };
    // Auto-save now has smart limits and error handling
    // Users can enable/disable as needed
    setSettings(newSettings);
    localStorage.setItem(
      "spiralaccessibility-settings",
      JSON.stringify(newSettings),
    );
    onSettingsChange(newSettings);
  };

  const startVoiceCommands = () => {
    if ("webkitSpeechRecognition" in window || "SpeechRecognition" in window) {
      const SpeechRecognition =
        (window as any).webkitSpeechRecognition ||
        (window as any).SpeechRecognition;
      const recognition = new SpeechRecognition();

      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = "en-US";

      recognition.onresult = (event: any) => {
        const command =
          event.results[event.results.length - 1][0].transcript.toLowerCase();

        // Voice command processing
        if (command.includes("save")) {
          const saveButton = document.querySelector(
            '[data-testid="button-save"]',
          ) as HTMLButtonElement;
          saveButton?.click();
        } else if (command.includes("new chapter")) {
          // Trigger new chapter template
        } else if (command.includes("read text")) {
          // Trigger text-to-speech
          const text = document.querySelector(
            '[data-testid="editor-content"]',
          )?.textContent;
          if (text && "speechSynthesis" in window) {
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.rate = settings.readingSpeed / 200;
            speechSynthesis.speak(utterance);
          }
        }
      };

      recognition.start();
      updateSetting("voiceCommands", true);
    }
  };

  const readText = (text: string) => {
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = settings.readingSpeed / 200;
      speechSynthesis.speak(utterance);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-2xl max-h-[80vh] overflow-y-auto">
        <CardHeader className="relative">
          <CardTitle className="flex items-center gap-2 pr-12">
            <Accessibility className="text-purple-500" />
            Accessibility & Focus Settings
          </CardTitle>
          <Button
            onClick={onClose}
            className="absolute top-3 right-3 w-8 h-8 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center"
            data-testid="button-close-accessibility"
            title="Close Settings"
          >
            <X size={16} />
          </Button>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Focus & Concentration */}
          <div className="space-y-4">
            <h3 className="font-semibold flex items-center gap-2">
              <Focus className="text-blue-500" size={20} />
              Focus & Concentration (ADHD Support)
            </h3>

            <div className="grid grid-cols-1 gap-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="focus-mode">
                  Focus Mode (Hide distractions)
                </Label>
                <Switch
                  id="focus-mode"
                  checked={settings.focusMode}
                  onCheckedChange={(checked) =>
                    updateSetting("focusMode", checked)
                  }
                  data-testid="switch-focus-mode"
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label htmlFor="auto-save">Smart Auto-save (every 30 seconds)</Label>
                  <p className="text-xs text-gray-500">Automatically saves when you have version space remaining</p>
                </div>
                <Switch
                  id="auto-save"
                  checked={settings.autoSave}
                  onCheckedChange={(checked) =>
                    updateSetting("autoSave", checked)
                  }
                  data-testid="switch-auto-save"
                />
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="break-reminders">Break reminders</Label>
                <Switch
                  id="break-reminders"
                  checked={settings.breakReminders}
                  onCheckedChange={(checked) =>
                    updateSetting("breakReminders", checked)
                  }
                  data-testid="switch-break-reminders"
                />
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="word-goals">Word count goals</Label>
                <Switch
                  id="word-goals"
                  checked={settings.wordGoals}
                  onCheckedChange={(checked) =>
                    updateSetting("wordGoals", checked)
                  }
                  data-testid="switch-word-goals"
                />
              </div>
            </div>
          </div>

          {/* Voice & Audio */}
          <div className="space-y-4">
            <h3 className="font-semibold flex items-center gap-2">
              <Mic className="text-green-500" size={20} />
              Voice & Audio Support
            </h3>

            <div className="grid grid-cols-1 gap-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="voice-commands">Voice commands</Label>
                <div className="flex items-center gap-2">
                  <Switch
                    id="voice-commands"
                    checked={settings.voiceCommands}
                    onCheckedChange={(checked) => {
                      if (checked) {
                        startVoiceCommands();
                      } else {
                        updateSetting("voiceCommands", false);
                      }
                    }}
                    data-testid="switch-voice-commands"
                  />
                  {settings.voiceCommands && (
                    <Button
                      size="sm"
                      onClick={startVoiceCommands}
                      data-testid="button-start-voice"
                    >
                      <Mic size={16} />
                    </Button>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="text-to-speech">Text-to-speech</Label>
                <Switch
                  id="text-to-speech"
                  checked={settings.textToSpeech}
                  onCheckedChange={(checked) =>
                    updateSetting("textToSpeech", checked)
                  }
                  data-testid="switch-text-to-speech"
                />
              </div>

              <div className="space-y-2">
                <Label>Reading speed: {settings.readingSpeed} WPM</Label>
                <Slider
                  value={[settings.readingSpeed]}
                  onValueChange={(value) =>
                    updateSetting("readingSpeed", value[0])
                  }
                  min={100}
                  max={300}
                  step={25}
                  className="w-full"
                  data-testid="slider-reading-speed"
                />
              </div>

              <Button
                onClick={() =>
                  readText(
                    "This is a sample of how text-to-speech sounds at your selected speed.",
                  )
                }
                variant="outline"
                className="w-full"
                data-testid="button-test-speech"
              >
                <Volume2 size={16} />
                Test Speech
              </Button>
            </div>
          </div>

          {/* Visual Settings */}
          <div className="space-y-4">
            <h3 className="font-semibold flex items-center gap-2">
              <Eye className="text-orange-500" size={20} />
              Visual & Reading Support
            </h3>

            <div className="grid grid-cols-1 gap-4">
              <div className="space-y-2">
                <Label>Font size: {settings.fontSize}px</Label>
                <Slider
                  value={[settings.fontSize]}
                  onValueChange={(value) => updateSetting("fontSize", value[0])}
                  min={12}
                  max={24}
                  step={1}
                  className="w-full"
                  data-testid="slider-font-size"
                />
              </div>

              <div className="space-y-2">
                <Label>Line height: {settings.lineHeight}</Label>
                <Slider
                  value={[settings.lineHeight]}
                  onValueChange={(value) =>
                    updateSetting("lineHeight", value[0])
                  }
                  min={1.2}
                  max={2.0}
                  step={0.1}
                  className="w-full"
                  data-testid="slider-line-height"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contrast">Contrast theme</Label>
                <Select
                  value={settings.contrast}
                  onValueChange={(value) => updateSetting("contrast", value)}
                >
                  <SelectTrigger id="contrast" data-testid="select-contrast">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="normal">Normal</SelectItem>
                    <SelectItem value="high">High contrast</SelectItem>
                    <SelectItem value="dark">Dark mode</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Quick Color Themes</Label>
                <div className="grid grid-cols-3 gap-2">
                  <Button
                    onClick={() => changeTheme('mauve')}
                    variant={currentTheme === 'mauve' ? 'default' : 'outline'}
                    size="sm"
                    className="h-8 text-xs"
                  >
                    Purple
                  </Button>
                  <Button
                    onClick={() => changeTheme('calm')}
                    variant={currentTheme === 'calm' ? 'default' : 'outline'}
                    size="sm"
                    className="h-8 text-xs"
                  >
                    Blue
                  </Button>
                  <Button
                    onClick={() => changeTheme('warm')}
                    variant={currentTheme === 'warm' ? 'default' : 'outline'}
                    size="sm"
                    className="h-8 text-xs"
                  >
                    Orange
                  </Button>
                </div>
                <Button
                  onClick={() => setShowThemeCustomizer(true)}
                  variant="ghost"
                  size="sm"
                  className="w-full text-xs"
                >
                  More Options...
                </Button>
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="reduced-motion">Reduce animations</Label>
                <Switch
                  id="reduced-motion"
                  checked={settings.reducedMotion}
                  onCheckedChange={(checked) =>
                    updateSetting("reducedMotion", checked)
                  }
                  data-testid="switch-reduced-motion"
                />
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="space-y-4">
            <h3 className="font-semibold flex items-center gap-2">
              <Settings className="text-gray-500" size={20} />
              Quick Actions
            </h3>

            <div className="grid grid-cols-2 gap-2">
              <Button
                onClick={() => {
                  const text = document.querySelector(
                    '[data-testid="editor-content"]',
                  )?.textContent;
                  if (text) readText(text);
                }}
                variant="outline"
                size="sm"
                data-testid="button-read-content"
              >
                <Volume2 size={16} />
                Read Content
              </Button>

              <Button
                onClick={() => updateSetting("focusMode", !settings.focusMode)}
                variant="outline"
                size="sm"
                data-testid="button-toggle-focus"
              >
                <Focus size={16} />
                Toggle Focus
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Theme Customizer Modal */}
      <ThemeCustomizer
        isOpen={showThemeCustomizer}
        onClose={() => setShowThemeCustomizer(false)}
        currentTheme={currentTheme}
        onThemeChange={changeTheme}
      />
    </div>
  );
}
