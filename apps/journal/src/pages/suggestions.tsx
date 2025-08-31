import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Navigation } from "@/components/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { 
  Wand2, 
  Users, 
  TrendingUp, 
  CheckCircle,
  AlertCircle,
  BookOpen,
  Target,
  Lightbulb
} from "lucide-react";

export default function SuggestionsPage() {
  const [inputText, setInputText] = useState("");
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const { toast } = useToast();

  const analyzeContentMutation = useMutation({
    mutationFn: async (data: { content: string; analysisType: string }) => {
      setIsAnalyzing(true);
      
      let prompt = "";
      switch (data.analysisType) {
        case "plot":
          prompt = `Analyze this memoir content and provide specific plot development suggestions. Focus on narrative arc, pacing, tension, and story progression. Respond with JSON: { "suggestions": [{"type": "plot", "title": "suggestion title", "description": "detailed description", "priority": "high/medium/low"}] }`;
          break;
        case "character":
          prompt = `Analyze this memoir content for character development opportunities. Look for ways to deepen character portrayal, add complexity, and show growth. Respond with JSON: { "suggestions": [{"type": "character", "title": "suggestion title", "description": "detailed description", "priority": "high/medium/low"}] }`;
          break;
        case "flow":
          prompt = `Analyze this memoir content for flow and readability improvements. Focus on transitions, sentence variety, paragraph structure, and narrative rhythm. Respond with JSON: { "suggestions": [{"type": "flow", "title": "suggestion title", "description": "detailed description", "priority": "high/medium/low"}] }`;
          break;
        case "continuity":
          prompt = `Check this memoir content for continuity issues, inconsistencies, timeline problems, and logical gaps. Respond with JSON: { "suggestions": [{"type": "continuity", "title": "issue found", "description": "detailed explanation and fix", "priority": "high/medium/low"}] }`;
          break;
        default:
          prompt = `Provide comprehensive writing suggestions for this memoir content including plot, character, flow, and continuity feedback. Respond with JSON: { "suggestions": [{"type": "general", "title": "suggestion title", "description": "detailed description", "priority": "high/medium/low"}] }`;
      }

      const response = await apiRequest("POST", "/api/rewrite", {
        content: data.content + "\n\nAnalysis request: " + prompt,
        rewriteType: "accessibility"
      });
      return response.json();
    },
    onSuccess: (data) => {
      setIsAnalyzing(false);
      try {
        // Try to parse JSON response
        const parsed = JSON.parse(data.rewritten);
        if (parsed.suggestions) {
          setSuggestions(parsed.suggestions);
        } else {
          // Fallback: create suggestions from text response
          setSuggestions([{
            type: "general",
            title: "AI Analysis",
            description: data.rewritten,
            priority: "medium"
          }]);
        }
        toast({ title: "Analysis Complete!", description: "AI suggestions generated successfully" });
      } catch (error) {
        // Fallback for non-JSON responses
        setSuggestions([{
          type: "general",
          title: "AI Feedback",
          description: data.rewritten,
          priority: "medium"
        }]);
        toast({ title: "Analysis Complete!", description: "AI feedback ready" });
      }
    },
    onError: () => {
      setIsAnalyzing(false);
      toast({ 
        title: "Analysis Failed", 
        description: "Could not analyze content. Please try again.",
        variant: "destructive" 
      });
    }
  });

  const suggestionTypes = [
    {
      type: "plot",
      title: "Plot Development",
      icon: TrendingUp,
      description: "Analyze narrative arc, pacing, and story progression",
      color: "blue"
    },
    {
      type: "character",
      title: "Character Development", 
      icon: Users,
      description: "Suggestions for deepening character portrayal",
      color: "green"
    },
    {
      type: "flow",
      title: "Improve Flow",
      icon: BookOpen,
      description: "Enhance readability and narrative rhythm",
      color: "purple"
    },
    {
      type: "continuity",
      title: "Continuity Check",
      icon: CheckCircle,
      description: "Find inconsistencies and timeline issues",
      color: "orange"
    }
  ];

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case "high": return <AlertCircle className="text-red-500" size={16} />;
      case "medium": return <Target className="text-yellow-500" size={16} />;
      case "low": return <Lightbulb className="text-green-500" size={16} />;
      default: return <Target className="text-blue-500" size={16} />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "border-red-200 bg-red-50";
      case "medium": return "border-yellow-200 bg-yellow-50";
      case "low": return "border-green-200 bg-green-50";
      default: return "border-blue-200 bg-blue-50";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
      <div className="spiral-header">
        <h1>AI Suggestions</h1>
        <p>Get intelligent feedback on plot, character development, flow, and continuity</p>
      </div>
      
      <div className="p-6 max-w-7xl mx-auto">
        <Navigation />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Input Section */}
          <div className="lg:col-span-2">
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-xl">
                  <Wand2 className="text-blue-500" size={24} />
                  Content Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="content-input" className="text-lg font-medium">
                      Paste your memoir content for AI analysis
                    </Label>
                    <Textarea
                      id="content-input"
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      placeholder="Paste a chapter, section, or paragraph that you'd like feedback on..."
                      className="min-h-[250px] mt-3 text-base leading-relaxed"
                      data-testid="textarea-content-analysis"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    {suggestionTypes.map((type) => {
                      const Icon = type.icon;
                      return (
                        <Button
                          key={type.type}
                          onClick={() => analyzeContentMutation.mutate({
                            content: inputText,
                            analysisType: type.type
                          })}
                          disabled={isAnalyzing || !inputText.trim()}
                          className="spiral-btn spiral-btn-tertiary h-auto p-6 text-center min-h-[120px]"
                          data-testid={`button-analyze-${type.type}`}
                        >
                          <div className="flex flex-col items-center justify-center h-full">
                            <Icon size={24} className="mx-auto mb-3" />
                            <div className="font-medium text-base leading-tight text-center">{type.title}</div>
                          </div>
                        </Button>
                      );
                    })}
                  </div>

                  <Button
                    onClick={() => analyzeContentMutation.mutate({
                      content: inputText,
                      analysisType: "comprehensive"
                    })}
                    disabled={isAnalyzing || !inputText.trim()}
                    className="w-full spiral-btn spiral-btn-primary text-lg py-4"
                    data-testid="button-comprehensive-analysis"
                  >
                    {isAnalyzing ? "Analyzing..." : "Comprehensive Analysis"}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Suggestions Display */}
            {suggestions.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">AI Suggestions & Feedback</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {suggestions.map((suggestion, index) => (
                      <div 
                        key={index}
                        className={`p-6 rounded-lg border-2 ${getPriorityColor(suggestion.priority)}`}
                      >
                        <div className="flex items-start gap-3">
                          {getPriorityIcon(suggestion.priority)}
                          <div className="flex-1">
                            <h4 className="font-semibold mb-3 flex items-center gap-3 text-lg">
                              {suggestion.title}
                              <span className={`px-2 py-1 text-sm rounded capitalize
                                ${suggestion.type === 'plot' ? 'bg-blue-100 text-blue-800' : ''}
                                ${suggestion.type === 'character' ? 'bg-green-100 text-green-800' : ''}
                                ${suggestion.type === 'flow' ? 'bg-purple-100 text-purple-800' : ''}
                                ${suggestion.type === 'continuity' ? 'bg-orange-100 text-orange-800' : ''}
                                ${suggestion.type === 'general' ? 'bg-gray-100 text-gray-800' : ''}
                              `}>
                                {suggestion.type}
                              </span>
                            </h4>
                            <p className="text-lg text-gray-700 leading-relaxed">
                              {suggestion.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Analysis Types */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Analysis Types</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {suggestionTypes.map((type) => {
                    const Icon = type.icon;
                    return (
                      <div key={type.type} className="flex items-start gap-4 p-3 rounded-lg bg-gray-50">
                        <Icon className="text-blue-500 mt-1" size={20} />
                        <div>
                          <h4 className="font-medium text-lg">{type.title}</h4>
                          <p className="text-base text-gray-600">{type.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Tips */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Tips for Better Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-base">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">•</span>
                    <span>Provide at least a paragraph of content for meaningful analysis</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">•</span>
                    <span>Include context about the chapter or section</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">•</span>
                    <span>Try different analysis types for varied feedback</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">•</span>
                    <span>Use comprehensive analysis for overall review</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Button 
                    onClick={() => setInputText("")}
                    className="w-full spiral-btn spiral-btn-secondary text-base py-3"
                    data-testid="button-clear-content"
                  >
                    Clear Content
                  </Button>
                  <Button 
                    onClick={() => setSuggestions([])}
                    className="w-full spiral-btn spiral-btn-warning text-base py-3"
                    data-testid="button-clear-suggestions"
                  >
                    Clear Suggestions
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}