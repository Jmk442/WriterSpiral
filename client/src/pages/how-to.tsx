import { Navigation } from "@/components/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Lightbulb, Target, Users, Zap, FileText, Accessibility } from "lucide-react";

export default function HowToPage() {
  const guides = [
    {
      title: "Getting Started with Memoir Writing",
      icon: BookOpen,
      content: [
        "Choose a central theme or period of your life to focus on",
        "Start with memorable moments that shaped you",
        "Write in chronological order or by themes",
        "Use the chapter template feature for structure",
        "Save versions frequently to track your progress"
      ]
    },
    {
      title: "Using AI Writing Features",
      icon: Zap,
      content: [
        "Use 'AI Rewrite (Accessibility)' to simplify complex passages",
        "Try 'Improve Flow' to enhance narrative smoothness",
        "Ask the AI Assistant for plot and character suggestions",
        "Use reading level checker to adapt for different audiences",
        "Experiment with different tones and styles"
      ]
    },
    {
      title: "AI Formatting Commands",
      icon: FileText,
      content: [
        "Add 'Remove bullet points and format as paragraphs' to convert lists",
        "Use 'Convert to narrative text without bullets' for story flow",
        "Try 'Reformat this as flowing prose' to improve structure",
        "Ask to 'Remove all lists and write in complete sentences'",
        "Include specific formatting requests in any rewrite command"
      ]
    },
    {
      title: "Character Development",
      icon: Users,
      content: [
        "Create detailed character profiles for key people",
        "Show characters through actions, not just descriptions",
        "Include dialogue that reveals personality",
        "Use the inspiration page for character trait ideas",
        "Ask AI for character development suggestions"
      ]
    },
    {
      title: "Organizing Your Story",
      icon: Target,
      content: [
        "Use the chapter flow to organize your narrative",
        "Import existing content and let AI split it into chapters",
        "Drag chapters to reorder your story structure",
        "Use version control to try different arrangements",
        "Export your work in multiple formats when ready"
      ]
    },
    {
      title: "Editing and Refinement",
      icon: FileText,
      content: [
        "Read your work aloud to catch awkward phrasing",
        "Use AI rewriting for different reading levels",
        "Check for consistency in names, dates, and details",
        "Get feedback from the AI suggestion system",
        "Save multiple versions as you refine"
      ]
    },
    {
      title: "Finding Inspiration",
      icon: Lightbulb,
      content: [
        "Use the inspiration page for writing prompts",
        "Try the story seeds generator for new ideas",
        "Look at photo albums or journals for memory triggers",
        "Ask family members about their memories",
        "Use the 'what-if' question generator for plot ideas"
      ]
    },
    {
      title: "Adaptive Writing Experience",
      icon: Accessibility,
      content: [
        "Customize your visual theme (Purple, Blue, or Orange)",
        "Enable Focus Mode to minimize distractions",
        "Use Voice Control for hands-free dictation",
        "Turn on Audio Feedback for typing confirmation",
        "Set your preferred AI Assistance Level (Minimal, Moderate, or Comprehensive)",
        "Configure break reminders for healthy writing sessions"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
      <div className="spiral-header">
        <h1>How-To Guide</h1>
        <p>Master memoir writing with these comprehensive guides</p>
      </div>
      
      <div className="p-10">
        <Navigation />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {guides.map((guide, index) => {
            const Icon = guide.icon;
            return (
              <Card key={index} className="h-full">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <Icon className="text-blue-500" size={24} />
                    {guide.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {guide.content.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <span className="text-blue-500 mt-1">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
        
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Quick Tips for Success</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3 text-green-600">Do:</h4>
                <ul className="space-y-1 text-sm">
                  <li>• Write regularly, even if just 15 minutes daily</li>
                  <li>• Use specific details and sensory descriptions</li>
                  <li>• Show emotions through actions and dialogue</li>
                  <li>• Save multiple versions of important chapters</li>
                  <li>• Use AI assistance when you're stuck</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3 text-red-600">Don't:</h4>
                <ul className="space-y-1 text-sm">
                  <li>• Try to write everything perfectly in the first draft</li>
                  <li>• Include every detail of every event</li>
                  <li>• Worry about chronological order initially</li>
                  <li>• Delete old versions (use version control instead)</li>
                  <li>• Give up when facing writer's block</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}