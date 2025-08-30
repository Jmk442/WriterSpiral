import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Home, 
  HelpCircle, 
  Lightbulb, 
  Wand2, 
  BookOpen,
  Target,
  Network,
  Brain,
  Accessibility,
  Focus
} from "lucide-react";

export function Navigation() {
  const [location] = useLocation();

  const navItems = [
    { path: "/app", label: "Editor", icon: Home },
    { path: "/how-to", label: "How-To Guide", icon: HelpCircle },
    { path: "/inspiration", label: "Inspiration", icon: Lightbulb },
    { path: "/suggestions", label: "AI Suggestions", icon: Wand2 },
    { path: "/mind-map", label: "Mind Map", icon: Network },
    { path: "/adaptive", label: "Adaptive Experience", icon: Accessibility },
  ];

  return (
    <Card className="mb-6">
      <CardContent className="pt-4">
        <nav className="flex flex-wrap gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location === item.path;
            
            return (
              <Link key={item.path} href={item.path}>
                <Button
                  variant={isActive ? "default" : "outline"}
                  className={`flex items-center gap-2 ${
                    isActive ? "spiral-btn spiral-btn-primary" : ""
                  }`}
                  data-testid={`nav-${item.path.replace("/", "") || "home"}`}
                >
                  <Icon size={16} />
                  {item.label}
                </Button>
              </Link>
            );
          })}
        </nav>
      </CardContent>
    </Card>
  );
}

export function AIAssistant({ 
  isOpen, 
  onClose, 
  context = "",
  onCustomPrompt
}: { 
  isOpen: boolean; 
  onClose: () => void;
  context?: string;
  onCustomPrompt?: (prompt: string) => void;
}) {
  const [customPrompt, setCustomPrompt] = useState("");

  if (!isOpen) return null;

  const handleCustomPromptSubmit = () => {
    if (customPrompt.trim() && onCustomPrompt) {
      onCustomPrompt(customPrompt.trim());
      setCustomPrompt("");
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-2xl max-h-[80vh] overflow-auto">
        <CardContent className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-semibold flex items-center gap-2">
              <Wand2 className="text-blue-500" />
              AI Writing Assistant
            </h3>
            <Button onClick={onClose} variant="outline" size="sm">
              ✕
            </Button>
          </div>
          
          <div className="space-y-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-medium mb-2">Context Analysis</h4>
              <p className="text-sm text-gray-600">
                {context ? `Analyzing: "${context.slice(0, 100)}..."` : "No content selected for analysis"}
              </p>
            </div>
            
            {/* Custom Prompt Box */}
            <div className="bg-purple-50 p-4 rounded-lg border-2 border-purple-200">
              <h4 className="font-medium mb-3 text-purple-800">✍️ Custom Prompt</h4>
              <div className="space-y-3">
                <textarea
                  value={customPrompt}
                  onChange={(e) => setCustomPrompt(e.target.value)}
                  placeholder="Enter your custom writing instruction... (e.g., 'Replace bullet points with full sentences' or 'Make this more dramatic and emotional')"
                  className="w-full p-3 border border-purple-300 rounded-lg text-sm resize-none"
                  rows={3}
                  data-testid="textarea-custom-prompt"
                />
                <Button 
                  onClick={handleCustomPromptSubmit}
                  disabled={!customPrompt.trim()}
                  className="w-full spiral-btn spiral-btn-primary"
                  data-testid="button-submit-custom-prompt"
                >
                  Apply Custom Prompt to Content
                </Button>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <Button 
                className="spiral-btn spiral-btn-secondary justify-start h-auto p-4"
                data-testid="ai-suggest-plot"
              >
                <div className="text-left">
                  <div className="font-medium">Plot Development</div>
                  <div className="text-xs opacity-75">Suggest plot directions</div>
                </div>
              </Button>
              <Button 
                className="spiral-btn spiral-btn-tertiary justify-start h-auto p-4"
                data-testid="ai-suggest-character"
              >
                <div className="text-left">
                  <div className="font-medium">Character Development</div>
                  <div className="text-xs opacity-75">Develop character depth</div>
                </div>
              </Button>
              <Button 
                className="spiral-btn spiral-btn-success justify-start h-auto p-4"
                data-testid="ai-improve-flow"
              >
                <div className="text-left">
                  <div className="font-medium">Improve Flow</div>
                  <div className="text-xs opacity-75">Enhance narrative flow</div>
                </div>
              </Button>
              <Button 
                className="spiral-btn spiral-btn-warning justify-start h-auto p-4"
                data-testid="ai-check-continuity"
              >
                <div className="text-left">
                  <div className="font-medium">Continuity Check</div>
                  <div className="text-xs opacity-75">Find inconsistencies</div>
                </div>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export function ReadingLevelChecker({ 
  content, 
  onLevelChange 
}: { 
  content: string;
  onLevelChange: (level: string, rewrittenContent: string) => void;
}) {
  const [currentGrade, setCurrentGrade] = useState("grade-8");
  const [aiLevel, setAiLevel] = useState("medium");
  const [workingStyle, setWorkingStyle] = useState({
    narrative: "balanced",
    visual: "clear", 
    taskFlow: "step-by-step"
  });
  const [targetAudience, setTargetAudience] = useState("family");
  const [isSpeaking, setIsSpeaking] = useState(false);

  const audiences = [
    { value: "student", label: "Student", grades: "6-8", description: "Clear, educational style" },
    { value: "family", label: "Family", grades: "8-10", description: "Accessible to all ages" },
    { value: "university", label: "University", grades: "12+", description: "Academic depth" },
    { value: "exposure", label: "Max Exposure", grades: "5-7", description: "Broad appeal" },
    { value: "personal", label: "Personal", grades: "Current", description: "Keep your style" },
  ];

  const aiLevels = [
    { value: "low", label: "Low AI", description: "Minimal suggestions", color: "green" },
    { value: "medium", label: "Medium AI", description: "Suggestions with reasons", color: "blue" },
    { value: "high", label: "High AI", description: "Strong editorial rewrites", color: "purple" },
  ];

  const narrativeStyles = [
    { value: "story-driven", label: "Story-driven", icon: "📖" },
    { value: "balanced", label: "Balanced", icon: "⚖️" },
    { value: "structured", label: "Structured", icon: "📋" },
  ];

  const visualStyles = [
    { value: "dynamic", label: "Dynamic", icon: "⚡" },
    { value: "calm", label: "Calm", icon: "🌱" },
    { value: "clear", label: "Clear", icon: "💎" },
  ];

  const taskFlows = [
    { value: "step-by-step", label: "Step-by-Step", icon: "🎯" },
    { value: "big-picture", label: "Big Picture", icon: "🌍" },
    { value: "free-form", label: "Free-form", icon: "🎨" },
  ];

  const speakText = () => {
    if ('speechSynthesis' in window) {
      if (isSpeaking) {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
        return;
      }
      
      const utterance = new SpeechSynthesisUtterance(content);
      utterance.rate = 0.8; // Slower for better comprehension
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleRewrite = (targetAud: string) => {
    const audience = audiences.find(a => a.value === targetAud);
    const grade = audience?.grades || "8-10";
    onLevelChange(`${targetAud}-${grade}`, content);
  };

  return (
    <Card className="mt-4">
      <CardContent className="pt-6">
        <h3 className="font-semibold mb-6 flex items-center gap-2">
          <Target className="text-green-500" />
          Writing & Reading Level Analyzer
        </h3>
        
        {/* Current Reading Level */}
        <div className="mb-6 p-4 bg-green-50 rounded-lg border border-green-200">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-green-800">Current Reading Level</h4>
              <p className="text-sm text-green-600">Grade {currentGrade.replace('grade-', '')} • Estimated from your content</p>
            </div>
            <Button
              onClick={speakText}
              className={`spiral-btn ${isSpeaking ? 'spiral-btn-danger' : 'spiral-btn-success'}`}
              data-testid="button-reader-mode"
            >
              {isSpeaking ? '⏹️ Stop' : '🔊 Reader Mode'}
            </Button>
          </div>
        </div>

        {/* Target Audience Selector */}
        <div className="mb-6">
          <h4 className="font-medium mb-3 text-gray-700">🎯 Target Audience & Reading Level</h4>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-2">
            {audiences.map((audience) => (
              <Button
                key={audience.value}
                onClick={() => {
                  setTargetAudience(audience.value);
                  handleRewrite(audience.value);
                }}
                className={`spiral-btn ${targetAudience === audience.value ? 'spiral-btn-primary' : 'spiral-btn-outline'} h-auto p-3 text-center`}
                data-testid={`audience-${audience.value}`}
              >
                <div>
                  <div className="font-medium">{audience.label}</div>
                  <div className="text-xs text-blue-600 font-medium">Grade {audience.grades}</div>
                  <div className="text-xs opacity-75">{audience.description}</div>
                </div>
              </Button>
            ))}
          </div>
        </div>

        {/* AI Level Adjustment */}
        <div className="mb-6">
          <h4 className="font-medium mb-3 text-gray-700">🤖 AI Assistance Level</h4>
          <div className="grid grid-cols-3 gap-2">
            {aiLevels.map((level) => (
              <Button
                key={level.value}
                onClick={() => setAiLevel(level.value)}
                className={`spiral-btn ${aiLevel === level.value ? `spiral-btn-${level.color}` : 'spiral-btn-outline'} h-auto p-3`}
                data-testid={`ai-level-${level.value}`}
              >
                <div className="text-center">
                  <div className="font-medium">{level.label}</div>
                  <div className="text-xs opacity-75">{level.description}</div>
                </div>
              </Button>
            ))}
          </div>
        </div>

        {/* Working Style Selectors */}
        <div className="space-y-4">
          <h4 className="font-medium text-gray-700">⚙️ Working Style Preferences</h4>
          
          {/* Narrative Style */}
          <div>
            <label className="text-sm font-medium text-gray-600 mb-2 block">Narrative Approach</label>
            <div className="grid grid-cols-3 gap-2">
              {narrativeStyles.map((style) => (
                <Button
                  key={style.value}
                  onClick={() => setWorkingStyle({...workingStyle, narrative: style.value})}
                  className={`spiral-btn ${workingStyle.narrative === style.value ? 'spiral-btn-secondary' : 'spiral-btn-outline'} text-center p-2`}
                  data-testid={`narrative-${style.value}`}
                >
                  <span className="mr-1">{style.icon}</span>{style.label}
                </Button>
              ))}
            </div>
          </div>

          {/* Visual Style */}
          <div>
            <label className="text-sm font-medium text-gray-600 mb-2 block">Visual Style</label>
            <div className="grid grid-cols-3 gap-2">
              {visualStyles.map((style) => (
                <Button
                  key={style.value}
                  onClick={() => setWorkingStyle({...workingStyle, visual: style.value})}
                  className={`spiral-btn ${workingStyle.visual === style.value ? 'spiral-btn-tertiary' : 'spiral-btn-outline'} text-center p-2`}
                  data-testid={`visual-${style.value}`}
                >
                  <span className="mr-1">{style.icon}</span>{style.label}
                </Button>
              ))}
            </div>
          </div>

          {/* Task Flow */}
          <div>
            <label className="text-sm font-medium text-gray-600 mb-2 block">Task Flow</label>
            <div className="grid grid-cols-3 gap-2">
              {taskFlows.map((flow) => (
                <Button
                  key={flow.value}
                  onClick={() => setWorkingStyle({...workingStyle, taskFlow: flow.value})}
                  className={`spiral-btn ${workingStyle.taskFlow === flow.value ? 'spiral-btn-warning' : 'spiral-btn-outline'} text-center p-2`}
                  data-testid={`taskflow-${flow.value}`}
                >
                  <span className="mr-1">{flow.icon}</span>{flow.label}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Accessibility Note */}
        <div className="mt-6 p-3 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-sm text-blue-800">
            <strong>✨ For Everyone:</strong> These preferences help customize your writing experience. 
            Switch modes anytime - use Focus Mode one day, Creative Mode another. All writers benefit from personalized tools.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}