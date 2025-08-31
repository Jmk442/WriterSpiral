import { Navigation } from "@/components/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, Calendar, Accessibility, Focus, Volume2, BookOpen, Sparkles, Shield } from "lucide-react";

export default function HowToPage() {
  const guides = [
    {
      title: "Starting Your Journal Journey",
      icon: Heart,
      content: [
        "Take a deep breath before you begin writing",
        "There's no right or wrong way to journal - write what feels true",
        "Start with just a few sentences if that's all you can manage",
        "Use the mood selector to help you acknowledge your feelings",
        "Remember: this is your safe space to be completely honest"
      ]
    },
    {
      title: "Daily Journaling Practice",
      icon: Calendar,
      content: [
        "Try to write at the same time each day to build a gentle routine",
        "Even one sentence counts as a complete entry",
        "Use the gentle prompts when you don't know what to write",
        "Tag your entries to track patterns and growth over time",
        "Be patient with yourself on difficult days"
      ]
    },
    {
      title: "Processing Difficult Emotions",
      icon: Shield,
      content: [
        "It's okay to write about painful experiences at your own pace",
        "Use custom mood descriptions when preset options don't fit",
        "Take breaks if you feel overwhelmed - your wellbeing comes first",
        "Remember that healing isn't linear - some days will be harder",
        "Consider sharing entries with a trusted friend or therapist if it helps"
      ]
    },
    {
      title: "Using Accessibility Features",
      icon: Accessibility,
      content: [
        "Open the Accessibility Panel to customize your experience",
        "Use Focus Mode when you need to minimize distractions",
        "Try voice commands if typing feels difficult",
        "Adjust text size and colors to reduce eye strain",
        "Set up break reminders for gentle self-care"
      ]
    },
    {
      title: "Creating Your Memoir",
      icon: BookOpen,
      content: [
        "Journal regularly - your memoir will grow naturally from daily entries",
        "Use the Export feature to compile entries into a chronological story",
        "Your journal entries become the raw material for your life story",
        "Focus on moments that feel significant to you, big or small",
        "Trust that your story matters and deserves to be told"
      ]
    },
    {
      title: "Self-Care While Writing",
      icon: Focus,
      content: [
        "Honor your emotional limits and take breaks when needed",
        "Celebrate small wins - every word written is progress",
        "Use the breathing reminder to stay grounded",
        "Write with compassion for yourself and your experiences",
        "Remember that journaling is an act of self-love and healing"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="spiral-header">
        <h1>Journaling Guide</h1>
        <p>Gentle guidance for trauma-aware journaling and healing through writing</p>
      </div>
      
      <div className="p-10">
        <Navigation />
        
        {/* Breathing Reminder */}
        <Card className="mb-8 bg-gradient-to-r from-blue-50 to-green-50 border border-blue-200">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-lg text-gray-700 mb-2">
                💙 Before exploring these guides, take at least one deep, intentional breath.
              </p>
              <p className="text-sm text-gray-600">
                You're taking care of yourself by learning. That's beautiful.
              </p>
            </div>
          </CardContent>
        </Card>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {guides.map((guide, index) => {
            const Icon = guide.icon;
            return (
              <Card key={index} className="h-full bg-white/90 backdrop-blur-sm border border-blue-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <Icon className="text-blue-500" size={24} />
                    {guide.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {guide.content.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <span className="text-blue-500 mt-1">💙</span>
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
        
        <Card className="mt-8 bg-white/90 backdrop-blur-sm border border-green-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="text-green-500" />
              Gentle Reminders for Your Journey
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3 text-green-600 flex items-center gap-2">
                  <Heart size={16} />
                  Healing-Focused Practices:
                </h4>
                <ul className="space-y-2 text-sm">
                  <li>💙 Write with self-compassion, not self-criticism</li>
                  <li>💙 Honor your feelings without judgment</li>
                  <li>💙 Take breaks when emotions feel too intense</li>
                  <li>💙 Celebrate every word you write - it takes courage</li>
                  <li>💙 Trust your own pace and rhythm</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3 text-blue-600 flex items-center gap-2">
                  <Shield size={16} />
                  Gentle Boundaries:
                </h4>
                <ul className="space-y-2 text-sm">
                  <li>💙 You don't have to share everything you write</li>
                  <li>💙 It's okay to write about happy memories too</li>
                  <li>💙 Some days you might only write one sentence - that's enough</li>
                  <li>💙 You can skip difficult topics until you feel ready</li>
                  <li>💙 Your story belongs to you - tell it your way</li>
                </ul>
              </div>
            </div>
            
            <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
              <p className="text-center text-gray-700 font-medium">
                Remember: Journaling is not about perfect writing - it's about honest expression and gentle self-discovery.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}