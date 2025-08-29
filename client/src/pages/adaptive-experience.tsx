import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Navigation } from "@/components/navigation";
import { ThemeCustomizer, useTheme } from "@/components/theme-customizer";
import { 
  Focus, 
  Mic, 
  Volume2, 
  Palette, 
  Brain,
  Settings,
  Headphones,
  Eye,
  Zap,
  Target
} from "lucide-react";

interface AdaptiveSettings {
  focusMode: boolean;
  voiceCommands: boolean;
  audioFeedback: boolean;
  textToSpeech: boolean;
  readingSpeed: number;
  aiAssistanceLevel: "minimal" | "moderate" | "comprehensive";
  autoSuggestions: boolean;
  breakReminders: boolean;
  wordGoals: boolean;
}

export default function AdaptiveExperiencePage() {
  const { currentTheme, changeTheme } = useTheme();
  const [showThemeCustomizer, setShowThemeCustomizer] = useState(false);
  const [settings, setSettings] = useState<AdaptiveSettings>({
    focusMode: false,
    voiceCommands: false,
    audioFeedback: false,
    textToSpeech: false,
    readingSpeed: 150,
    aiAssistanceLevel: "moderate",
    autoSuggestions: true,
    breakReminders: false,
    wordGoals: false,
  });

  // Load settings from localStorage
  useEffect(() => {
    const savedSettings = localStorage.getItem("adaptive-writing-settings");
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings));
    }
  }, []);

  // Save settings to localStorage
  const updateSetting = (key: keyof AdaptiveSettings, value: any) => {
    const newSettings = { ...settings, [key]: value };
    setSettings(newSettings);
    localStorage.setItem("adaptive-writing-settings", JSON.stringify(newSettings));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
      <div className="spiral-header">
        <h1>Adaptive Writing Experience</h1>
        <p>Customize your writing environment to match your unique needs and preferences</p>
      </div>
      
      <div className="p-10">
        <Navigation />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Focus & Environment */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Focus className="text-blue-500" />
                Focus & Environment
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="focus-mode">Focus Mode</Label>
                  <p className="text-sm text-gray-600 mt-1">
                    Minimize distractions and highlight only your writing area
                  </p>
                </div>
                <Switch
                  id="focus-mode"
                  checked={settings.focusMode}
                  onCheckedChange={(checked) => updateSetting("focusMode", checked)}
                  data-testid="switch-focus-mode"
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="break-reminders">Break Reminders</Label>
                  <p className="text-sm text-gray-600 mt-1">
                    Gentle reminders to take breaks during long writing sessions
                  </p>
                </div>
                <Switch
                  id="break-reminders"
                  checked={settings.breakReminders}
                  onCheckedChange={(checked) => updateSetting("breakReminders", checked)}
                  data-testid="switch-break-reminders"
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="word-goals">Word Count Goals</Label>
                  <p className="text-sm text-gray-600 mt-1">
                    Set and track daily writing goals with visual progress
                  </p>
                </div>
                <Switch
                  id="word-goals"
                  checked={settings.wordGoals}
                  onCheckedChange={(checked) => updateSetting("wordGoals", checked)}
                  data-testid="switch-word-goals"
                />
              </div>
            </CardContent>
          </Card>

          {/* Voice & Audio */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Headphones className="text-green-500" />
                Voice & Audio Features
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="voice-commands">Voice Control</Label>
                  <p className="text-sm text-gray-600 mt-1">
                    Use voice commands to control the editor and dictate text
                  </p>
                </div>
                <Switch
                  id="voice-commands"
                  checked={settings.voiceCommands}
                  onCheckedChange={(checked) => updateSetting("voiceCommands", checked)}
                  data-testid="switch-voice-commands"
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="audio-feedback">Audio Feedback</Label>
                  <p className="text-sm text-gray-600 mt-1">
                    Hear typing sounds and confirmation audio for actions
                  </p>
                </div>
                <Switch
                  id="audio-feedback"
                  checked={settings.audioFeedback}
                  onCheckedChange={(checked) => updateSetting("audioFeedback", checked)}
                  data-testid="switch-audio-feedback"
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="text-to-speech">Text-to-Speech</Label>
                  <p className="text-sm text-gray-600 mt-1">
                    Listen to your writing read aloud for review and editing
                  </p>
                </div>
                <Switch
                  id="text-to-speech"
                  checked={settings.textToSpeech}
                  onCheckedChange={(checked) => updateSetting("textToSpeech", checked)}
                  data-testid="switch-text-to-speech"
                />
              </div>

              {settings.textToSpeech && (
                <div className="space-y-2 pl-4 border-l-2 border-green-200">
                  <Label>Reading Speed: {settings.readingSpeed} WPM</Label>
                  <Slider
                    value={[settings.readingSpeed]}
                    onValueChange={(value) => updateSetting("readingSpeed", value[0])}
                    min={100}
                    max={300}
                    step={25}
                    className="w-full"
                    data-testid="slider-reading-speed"
                  />
                </div>
              )}
            </CardContent>
          </Card>

          {/* Visual Customization */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="text-purple-500" />
                Visual Customization
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <Label>Quick Color Themes</Label>
                <div className="grid grid-cols-3 gap-3">
                  <Button
                    onClick={() => changeTheme('mauve')}
                    variant={currentTheme === 'mauve' ? 'default' : 'outline'}
                    size="sm"
                    className="adaptive-btn adaptive-btn-primary"
                    data-testid="theme-purple"
                  >
                    Purple
                  </Button>
                  <Button
                    onClick={() => changeTheme('calm')}
                    variant={currentTheme === 'calm' ? 'default' : 'outline'}
                    size="sm"
                    className="adaptive-btn adaptive-btn-secondary"
                    data-testid="theme-blue"
                  >
                    Blue
                  </Button>
                  <Button
                    onClick={() => changeTheme('warm')}
                    variant={currentTheme === 'warm' ? 'default' : 'outline'}
                    size="sm"
                    className="adaptive-btn adaptive-btn-tertiary"
                    data-testid="theme-orange"
                  >
                    Orange
                  </Button>
                </div>
                
                <Button
                  onClick={() => setShowThemeCustomizer(true)}
                  variant="ghost"
                  size="sm"
                  className="w-full adaptive-btn adaptive-btn-ghost"
                  data-testid="button-advanced-themes"
                >
                  <Eye size={16} className="mr-2" />
                  Advanced Accessibility Themes
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* AI Assistance Level */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="text-orange-500" />
                AI Assistance Level
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <Label htmlFor="ai-level">Choose your preferred level of AI support</Label>
                <Select
                  value={settings.aiAssistanceLevel}
                  onValueChange={(value) => updateSetting("aiAssistanceLevel", value)}
                >
                  <SelectTrigger id="ai-level" data-testid="select-ai-level">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="minimal">
                      <div className="flex items-center gap-2">
                        <Target className="w-4 h-4 text-green-500" />
                        <div>
                          <div className="font-medium">Minimal</div>
                          <div className="text-xs text-gray-500">Basic suggestions only</div>
                        </div>
                      </div>
                    </SelectItem>
                    <SelectItem value="moderate">
                      <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-blue-500" />
                        <div>
                          <div className="font-medium">Moderate</div>
                          <div className="text-xs text-gray-500">Balanced assistance (recommended)</div>
                        </div>
                      </div>
                    </SelectItem>
                    <SelectItem value="comprehensive">
                      <div className="flex items-center gap-2">
                        <Brain className="w-4 h-4 text-purple-500" />
                        <div>
                          <div className="font-medium">Comprehensive</div>
                          <div className="text-xs text-gray-500">Full AI guidance and analysis</div>
                        </div>
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="auto-suggestions">Auto Suggestions</Label>
                  <p className="text-sm text-gray-600 mt-1">
                    Show writing suggestions as you type
                  </p>
                </div>
                <Switch
                  id="auto-suggestions"
                  checked={settings.autoSuggestions}
                  onCheckedChange={(checked) => updateSetting("autoSuggestions", checked)}
                  data-testid="switch-auto-suggestions"
                />
              </div>

              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-medium text-sm mb-2">Current AI Level: {
                  settings.aiAssistanceLevel === 'minimal' ? 'Minimal Support' :
                  settings.aiAssistanceLevel === 'moderate' ? 'Moderate Support' :
                  'Comprehensive Support'
                }</h4>
                <p className="text-xs text-gray-600">
                  {settings.aiAssistanceLevel === 'minimal' && "You'll receive basic grammar and spell checking."}
                  {settings.aiAssistanceLevel === 'moderate' && "You'll get balanced writing suggestions and structural feedback."}
                  {settings.aiAssistanceLevel === 'comprehensive' && "You'll receive detailed analysis, plot suggestions, and comprehensive writing guidance."}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex gap-4 justify-center">
          <Button 
            size="lg" 
            className="adaptive-btn adaptive-btn-primary"
            data-testid="button-save-settings"
          >
            <Settings size={18} className="mr-2" />
            Save Preferences
          </Button>
          <Button 
            variant="outline" 
            size="lg"
            className="adaptive-btn adaptive-btn-outline"
            data-testid="button-reset-settings"
            onClick={() => {
              localStorage.removeItem("adaptive-writing-settings");
              setSettings({
                focusMode: false,
                voiceCommands: false,
                audioFeedback: false,
                textToSpeech: false,
                readingSpeed: 150,
                aiAssistanceLevel: "moderate",
                autoSuggestions: true,
                breakReminders: false,
                wordGoals: false,
              });
            }}
          >
            Reset to Defaults
          </Button>
        </div>

        {/* Theme Customizer Modal */}
        <ThemeCustomizer
          isOpen={showThemeCustomizer}
          onClose={() => setShowThemeCustomizer(false)}
          currentTheme={currentTheme}
          onThemeChange={changeTheme}
        />
      </div>
    </div>
  );
}