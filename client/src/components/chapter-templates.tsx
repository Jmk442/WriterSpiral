import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { BookOpen, Sparkles, Target, Users, Clock } from "lucide-react";

export function ChapterTemplates({ onTemplateSelect }: { onTemplateSelect: (title: string, content: string) => void }) {
  const [customTitle, setCustomTitle] = useState("");
  const { toast } = useToast();

  const templates = [
    {
      title: "Early Childhood Memory",
      icon: Clock,
      description: "Explore formative early experiences",
      outline: `Chapter: [Your Title Here]

[Begin writing your chapter here...]

This chapter explores [main theme]. The journey from [starting point] to [destination] reveals [insight].

Key moments include:
- [Moment 1]
- [Moment 2] 
- [Moment 3]

The deeper meaning emerges as [philosophical insight]...`
    },
    {
      title: "Relationship Dynamics",
      icon: Users,
      description: "Examine important relationships",
      outline: `Chapter: [Your Title Here]

[Begin writing your chapter here...]

This chapter explores my relationship with [person]. Our connection taught me [lesson].

Key interactions:
- [First meeting/early memory]
- [Defining moment]
- [Growth or change]

What I learned about [love/friendship/family] through this relationship...`
    },
    {
      title: "Life Challenge",
      icon: Target,
      description: "Navigate through difficulties",
      outline: `Chapter: [Your Title Here]

[Begin writing your chapter here...]

This was a time when I faced [challenge]. The experience transformed my understanding of [concept].

The journey included:
- [The challenge appears]
- [Struggling with it]
- [Finding strength/solution]
- [What I learned]

Looking back, this taught me that [wisdom gained]...`
    },
    {
      title: "Turning Point",
      icon: Sparkles,
      description: "Capture moments of change",
      outline: `Chapter: [Your Title Here]

[Begin writing your chapter here...]

Everything changed when [event]. This moment shifted my perspective on [topic].

Before this moment:
- [How things were]
- [My beliefs/understanding]

The turning point:
- [What happened]
- [How I felt]

After this experience:
- [How I changed]
- [New understanding]

This experience taught me [key lesson]...`
    }
  ];

  const generateTemplateMutation = useMutation({
    mutationFn: async (prompt: string) => {
      const response = await apiRequest("POST", "/api/rewrite", {
        content: `Create a detailed chapter template for memoir writing with the theme: "${prompt}". Include writing prompts, structure guidance, and specific questions to help the author develop their story. Respond with a complete chapter outline that they can fill in.`,
        rewriteType: "accessibility"
      });
      return response.json();
    },
    onSuccess: (data) => {
      onTemplateSelect(customTitle || "AI Generated Chapter", data.rewritten);
      setCustomTitle("");
      toast({ title: "Template Created!", description: "AI-generated chapter template is ready" });
    },
    onError: () => {
      toast({ 
        title: "Error", 
        description: "Failed to generate template",
        variant: "destructive" 
      });
    }
  });

  return (
    <Card className="mt-6">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BookOpen className="text-blue-500" />
          Chapter Templates
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {templates.map((template, index) => {
            const Icon = template.icon;
            return (
              <Card key={index} className="cursor-pointer hover:shadow-md transition-shadow">
                <CardContent className="pt-4">
                  <div className="flex items-start gap-3">
                    <Icon className="text-blue-500 mt-1" size={20} />
                    <div className="flex-1">
                      <h4 className="font-semibold mb-2">{template.title}</h4>
                      <p className="text-sm text-gray-600 mb-3">{template.description}</p>
                      <Button
                        onClick={() => onTemplateSelect(template.title, template.outline)}
                        className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-medium"
                        data-testid={`template-${template.title.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        Use This Template
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="border-t pt-4">
          <h4 className="text-lg font-semibold mb-3 flex items-center gap-2">
            <Sparkles className="text-yellow-500" />
            AI Custom Template
          </h4>
          <div className="flex gap-3">
            <div className="flex-1">
              <Label htmlFor="custom-template">Describe your chapter theme</Label>
              <Input
                id="custom-template"
                value={customTitle}
                onChange={(e) => setCustomTitle(e.target.value)}
                placeholder="e.g., 'My first job experience' or 'Moving to a new city'"
                className="mt-1"
                data-testid="input-custom-template"
              />
            </div>
            <button
              onClick={() => generateTemplateMutation.mutate(customTitle)}
              disabled={generateTemplateMutation.isPending || !customTitle.trim()}
              style={{
                background: 'linear-gradient(to right, #2563eb, #1d4ed8)',
                color: 'white',
                fontWeight: '500',
                border: 'none'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = 'linear-gradient(to right, #1d4ed8, #1e40af)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'linear-gradient(to right, #2563eb, #1d4ed8)';
              }}
              className="flex items-center gap-2 h-10 px-4 rounded-lg self-end disabled:opacity-50 cursor-pointer transition-all"
              data-testid="button-generate-template"
            >
              {generateTemplateMutation.isPending ? "Creating..." : "Generate"}
            </button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}