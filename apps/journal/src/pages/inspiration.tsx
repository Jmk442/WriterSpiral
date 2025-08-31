import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Navigation } from "@/components/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { 
  Lightbulb, 
  Shuffle, 
  Heart, 
  MapPin, 
  Clock, 
  Users,
  BookOpen,
  Sparkles,
  Target,
  RefreshCw,
  Wand2
} from "lucide-react";

export default function InspirationPage() {
  const [generatedPrompt, setGeneratedPrompt] = useState("");
  const [customPrompt, setCustomPrompt] = useState("");
  const { toast } = useToast();

  const promptCategories = [
    {
      title: "Memory Triggers",
      icon: Clock,
      prompts: [
        "What smell instantly transports you to childhood?",
        "Describe the first time you felt truly independent",
        "What was your biggest fear as a child?",
        "Tell about a moment when everything changed",
        "What did your grandmother's hands look like?"
      ]
    },
    {
      title: "Relationship Dynamics",
      icon: Users,
      prompts: [
        "Who was your first real friend and what made them special?",
        "Describe a conversation that changed your perspective",
        "What did you learn about love from watching your parents?",
        "Who challenged you to become better?",
        "What would you tell your younger self about relationships?"
      ]
    },
    {
      title: "Places & Settings",
      icon: MapPin,
      prompts: [
        "Describe your childhood bedroom in vivid detail",
        "What place made you feel most at peace?",
        "Where did you go when you needed to think?",
        "What does your hometown smell like?",
        "Describe a place you've never been but dream about"
      ]
    },
    {
      title: "Emotions & Growth",
      icon: Heart,
      prompts: [
        "When did you first feel like an adult?",
        "Describe a moment of pure joy",
        "What mistake taught you the most?",
        "When did you feel most proud of yourself?",
        "What fear did you overcome and how?"
      ]
    }
  ];

  const characterTraits = [
    "Compassionate", "Stubborn", "Witty", "Anxious", "Brave", "Nostalgic",
    "Ambitious", "Gentle", "Fierce", "Curious", "Loyal", "Creative",
    "Practical", "Dreamy", "Protective", "Adventurous", "Wise", "Playful"
  ];

  const plotDirections = [
    "What if this memory was actually a turning point?",
    "How would this story change if told from another person's perspective?",
    "What would happen if you met your past self?",
    "How did this experience prepare you for what came next?",
    "What if you had made a different choice in this moment?",
    "How would your parents tell this same story?",
    "What was really happening beneath the surface?",
    "How does this connect to who you are today?"
  ];

  const generatePromptMutation = useMutation({
    mutationFn: async (type: string) => {
      const prompts = {
        memory: promptCategories[0].prompts,
        relationship: promptCategories[1].prompts,
        place: promptCategories[2].prompts,
        emotion: promptCategories[3].prompts,
        plot: plotDirections
      };
      
      const selectedPrompts = prompts[type as keyof typeof prompts];
      const randomPrompt = selectedPrompts[Math.floor(Math.random() * selectedPrompts.length)];
      return randomPrompt;
    },
    onSuccess: (prompt) => {
      setGeneratedPrompt(prompt);
      toast({ title: "New Prompt Generated!", description: "Use this to spark your writing" });
    }
  });

  const aiExpandMutation = useMutation({
    mutationFn: async (prompt: string) => {
      const response = await apiRequest("POST", "/api/rewrite", {
        content: `Writing prompt: ${prompt}\n\nExpand this into a detailed writing exercise with specific questions and guidance for memoir writing.`,
        rewriteType: "accessibility"
      });
      return response.json();
    },
    onSuccess: (data) => {
      setGeneratedPrompt(data.rewritten);
      toast({ title: "Prompt Expanded!", description: "AI has created a detailed writing exercise" });
    }
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
      <div className="spiral-header">
        <h1>Writing Inspiration</h1>
        <p>Spark your creativity with prompts, ideas, and character development tools</p>
      </div>
      
      <div className="p-10">
        <Navigation />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Generated Prompt Display */}
          <div className="lg:col-span-2">
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="text-yellow-500" />
                  Your Writing Prompt
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg mb-4">
                  <p className="text-lg leading-relaxed" data-testid="text-generated-prompt">
                    {generatedPrompt || "Click any category button to generate a writing prompt"}
                  </p>
                </div>
                
                <div className="flex gap-2 flex-wrap mb-4">
                  <Button
                    onClick={() => generatePromptMutation.mutate("memory")}
                    className="spiral-btn spiral-btn-secondary"
                    data-testid="button-generate-memory"
                  >
                    <Clock size={16} />
                    Memory Trigger
                  </Button>
                  <Button
                    onClick={() => generatePromptMutation.mutate("relationship")}
                    className="spiral-btn spiral-btn-tertiary"
                    data-testid="button-generate-relationship"
                  >
                    <Users size={16} />
                    Relationships
                  </Button>
                  <Button
                    onClick={() => generatePromptMutation.mutate("place")}
                    className="spiral-btn spiral-btn-success"
                    data-testid="button-generate-place"
                  >
                    <MapPin size={16} />
                    Places
                  </Button>
                  <Button
                    onClick={() => generatePromptMutation.mutate("emotion")}
                    className="spiral-btn spiral-btn-warning"
                    data-testid="button-generate-emotion"
                  >
                    <Heart size={16} />
                    Emotions
                  </Button>
                  
                  {generatedPrompt && (
                    <Button
                      onClick={() => aiExpandMutation.mutate(generatedPrompt)}
                      className="spiral-btn spiral-btn-primary"
                      disabled={aiExpandMutation.isPending}
                      data-testid="button-expand-prompt"
                    >
                      <Target size={16} />
                      {aiExpandMutation.isPending ? "Expanding..." : "AI Expand"}
                    </Button>
                  )}
                </div>
                
                {/* Apply Button */}
                {generatedPrompt && (
                  <div className="flex gap-2">
                    <Button
                      onClick={() => {
                        // Store the prompt for use in journal
                        localStorage.setItem('spiral-current-prompt', generatedPrompt);
                        // Navigate to journal
                        window.location.href = '/app';
                      }}
                      className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-medium"
                      data-testid="button-apply-prompt"
                    >
                      <BookOpen size={16} className="mr-2" />
                      Apply to Journal
                    </Button>
                    <Button
                      onClick={() => {
                        navigator.clipboard.writeText(generatedPrompt);
                        toast({ title: "Copied!", description: "Prompt copied to clipboard" });
                      }}
                      variant="outline"
                      data-testid="button-copy-prompt"
                    >
                      Copy
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Prompt Categories */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {promptCategories.map((category, index) => {
                const Icon = category.icon;
                return (
                  <Card key={index}>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-lg">
                        <Icon className="text-blue-500" size={20} />
                        {category.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {category.prompts.slice(0, 3).map((prompt, i) => (
                          <li key={i} className="text-sm text-gray-600">
                            • {prompt}
                          </li>
                        ))}
                      </ul>
                      <Button
                        onClick={() => setGeneratedPrompt(category.prompts[Math.floor(Math.random() * category.prompts.length)])}
                        className="mt-3 w-full spiral-btn spiral-btn-tertiary"
                        data-testid={`button-random-${category.title.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        <Shuffle size={14} />
                        Random from this category
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Sidebar Tools */}
          <div className="space-y-6">
            {/* Character Trait Generator */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="text-green-500" />
                  Character Traits
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  Random traits to inspire character development
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {characterTraits.slice(0, 6).map((trait, i) => (
                    <span 
                      key={i} 
                      className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded"
                    >
                      {trait}
                    </span>
                  ))}
                </div>
                <Button 
                  className="w-full spiral-btn spiral-btn-success"
                  data-testid="button-shuffle-traits"
                >
                  <RefreshCw size={14} />
                  Shuffle Traits
                </Button>
              </CardContent>
            </Card>

            {/* What-If Generator */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="text-purple-500" />
                  What-If Questions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  Plot direction suggestions
                </p>
                <Button
                  onClick={() => setGeneratedPrompt(plotDirections[Math.floor(Math.random() * plotDirections.length)])}
                  className="w-full spiral-btn spiral-btn-secondary"
                  data-testid="button-what-if"
                >
                  <Lightbulb size={14} />
                  Generate What-If
                </Button>
              </CardContent>
            </Card>

            {/* AI Formatting Guide */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wand2 className="text-purple-500" />
                  AI Formatting Commands
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  Use these commands when asking AI to rewrite your text:
                </p>
                <div className="space-y-3 text-sm">
                  <div className="p-3 bg-blue-50 rounded border-l-4 border-blue-400">
                    <strong className="text-blue-800">Gentle reflection:</strong>
                    <p className="text-gray-700 mt-1">"Help me reflect on this experience with gentle, healing language"</p>
                  </div>
                  <div className="p-3 bg-green-50 rounded border-l-4 border-green-400">
                    <strong className="text-green-800">Flow naturally:</strong>
                    <p className="text-gray-700 mt-1">"Rewrite this so my thoughts flow naturally, like I'm talking to a trusted friend"</p>
                  </div>
                  <div className="p-3 bg-purple-50 rounded border-l-4 border-purple-400">
                    <strong className="text-purple-800">Process emotions:</strong>
                    <p className="text-gray-700 mt-1">"Help me process these feelings in a way that honors my experience"</p>
                  </div>
                  <div className="p-3 bg-indigo-50 rounded border-l-4 border-indigo-400">
                    <strong className="text-indigo-800">Find meaning:</strong>
                    <p className="text-gray-700 mt-1">"Help me understand what this experience taught me about myself"</p>
                  </div>
                  <div className="p-3 bg-teal-50 rounded border-l-4 border-teal-400">
                    <strong className="text-teal-800">Organize thoughts:</strong>
                    <p className="text-gray-700 mt-1">"Help me organize these thoughts in a way that feels clear and peaceful"</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Custom Prompt */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="text-blue-500" />
                  Custom Prompt
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Textarea
                  value={customPrompt}
                  onChange={(e) => setCustomPrompt(e.target.value)}
                  placeholder="Write your own writing prompt or formatting instruction..."
                  className="mb-3"
                  data-testid="textarea-custom-prompt"
                />
                <Button
                  onClick={() => setGeneratedPrompt(customPrompt)}
                  disabled={!customPrompt.trim()}
                  className="w-full spiral-btn spiral-btn-primary"
                  data-testid="button-use-custom"
                >
                  Use This Prompt
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}