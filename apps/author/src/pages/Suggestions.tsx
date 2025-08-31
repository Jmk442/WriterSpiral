import React, { useState } from 'react';
import { Card, Button } from '@spiral/ui';
import { 
  Brain, 
  Users, 
  TrendingUp, 
  GitMerge, 
  Sparkles, 
  MessageSquare,
  Target,
  BookOpen,
  Lightbulb
} from 'lucide-react';

interface Suggestion {
  type: string;
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
}

export function Suggestions() {
  const [inputText, setInputText] = useState("");
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisType, setAnalysisType] = useState("comprehensive");

  const analyzeContent = async (type: string) => {
    if (!inputText.trim()) {
      alert("Please enter some text to analyze");
      return;
    }

    setIsAnalyzing(true);
    
    // Simulate AI analysis
    setTimeout(() => {
      const mockSuggestions: Suggestion[] = [
        {
          type: type,
          title: "Enhance Character Development",
          description: "Consider adding more specific details about the protagonist's internal thoughts and motivations in this scene.",
          priority: "high"
        },
        {
          type: type,
          title: "Improve Pacing",
          description: "The narrative moves quickly here. Adding sensory details could help readers connect more deeply.",
          priority: "medium"
        },
        {
          type: type,
          title: "Strengthen Dialogue",
          description: "The conversation could be more natural with contractions and speech patterns specific to each character.",
          priority: "medium"
        }
      ];
      
      setSuggestions(mockSuggestions);
      setIsAnalyzing(false);
    }, 2000);
  };

  const analysisOptions = [
    {
      id: "plot",
      name: "Plot Analysis",
      icon: TrendingUp,
      description: "Analyze narrative arc, pacing, and story progression",
      color: "blue"
    },
    {
      id: "character",
      name: "Character Development",
      icon: Users,
      description: "Review character depth, growth, and consistency",
      color: "green"
    },
    {
      id: "flow",
      name: "Flow & Readability",
      icon: GitMerge,
      description: "Check transitions, rhythm, and sentence variety",
      color: "purple"
    },
    {
      id: "continuity",
      name: "Continuity Check",
      icon: Target,
      description: "Find inconsistencies and timeline issues",
      color: "red"
    },
    {
      id: "comprehensive",
      name: "Full Analysis",
      icon: Brain,
      description: "Complete review covering all aspects",
      color: "indigo"
    }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-50 border-red-200';
      case 'medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'low': return 'text-green-600 bg-green-50 border-green-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-3 flex items-center gap-3">
          <Brain className="text-blue-600" size={36} />
          AI Writing Analysis
        </h1>
        <p className="text-lg text-gray-600">Get comprehensive feedback and suggestions to improve your manuscript</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Panel - Input */}
        <div className="space-y-6">
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <MessageSquare size={20} />
              Content to Analyze
            </h2>
            
            <div className="space-y-4">
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Paste your chapter content or manuscript section here for AI analysis..."
                className="w-full h-64 p-4 border border-gray-300 rounded-md resize-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              
              <div className="text-sm text-gray-500">
                {inputText.length} characters • {inputText.split(/\s+/).filter(w => w.length > 0).length} words
              </div>
            </div>
          </Card>

          {/* Analysis Options */}
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Sparkles size={20} />
              Analysis Type
            </h2>
            
            <div className="grid gap-3">
              {analysisOptions.map((option) => {
                const Icon = option.icon;
                const isSelected = analysisType === option.id;
                
                return (
                  <button
                    key={option.id}
                    onClick={() => setAnalysisType(option.id)}
                    className={`p-4 text-left rounded-lg border-2 transition-colors ${
                      isSelected
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon size={20} className={isSelected ? 'text-blue-600' : 'text-gray-500'} />
                      <div>
                        <div className="font-medium">{option.name}</div>
                        <div className="text-sm text-gray-600">{option.description}</div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
            
            <Button 
              onClick={() => analyzeContent(analysisType)}
              disabled={isAnalyzing || !inputText.trim()}
              className="w-full mt-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
            >
              {isAnalyzing ? (
                <>
                  <Brain className="animate-pulse mr-2" size={16} />
                  Analyzing...
                </>
              ) : (
                <>
                  <Lightbulb className="mr-2" size={16} />
                  Analyze Content
                </>
              )}
            </Button>
          </Card>
        </div>

        {/* Right Panel - Results */}
        <div className="space-y-6">
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Target size={20} />
              Analysis Results
            </h2>
            
            {suggestions.length === 0 ? (
              <div className="text-center py-12">
                <Brain className="mx-auto mb-4 text-gray-400" size={48} />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No analysis yet</h3>
                <p className="text-gray-600">Enter your content and select an analysis type to get AI-powered writing suggestions</p>
              </div>
            ) : (
              <div className="space-y-4">
                {suggestions.map((suggestion, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-medium text-gray-900">{suggestion.title}</h3>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getPriorityColor(suggestion.priority)}`}>
                        {suggestion.priority}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700">{suggestion.description}</p>
                  </div>
                ))}
                
                <Button 
                  onClick={() => setSuggestions([])}
                  variant="outline"
                  className="w-full"
                >
                  Clear Suggestions
                </Button>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}