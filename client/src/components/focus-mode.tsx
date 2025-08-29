import { useState, useEffect, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Focus, X, Target, Clock, TrendingUp } from "lucide-react";

interface FocusModeProps {
  isActive: boolean;
  onExit: () => void;
  content: string;
  wordGoal?: number;
  onContentChange?: (content: string) => void;
}

export function FocusMode({ isActive, onExit, content, wordGoal = 500, onContentChange }: FocusModeProps) {
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [startTime] = useState(Date.now());
  const [wordCount, setWordCount] = useState(0);
  const [showBreakReminder, setShowBreakReminder] = useState(false);
  const [focusContent, setFocusContent] = useState(content);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!isActive) return;

    const timer = setInterval(() => {
      setTimeElapsed(Math.floor((Date.now() - startTime) / 1000));
    }, 1000);

    // Break reminder every 25 minutes (Pomodoro technique)
    const breakTimer = setInterval(() => {
      setShowBreakReminder(true);
    }, 25 * 60 * 1000);

    return () => {
      clearInterval(timer);
      clearInterval(breakTimer);
    };
  }, [isActive, startTime]);

  useEffect(() => {
    const words = focusContent.trim().split(/\s+/).filter(word => word.length > 0).length;
    setWordCount(words);
  }, [focusContent]);

  useEffect(() => {
    setFocusContent(content);
  }, [content]);

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newContent = e.target.value;
    setFocusContent(newContent);
    if (onContentChange) {
      onContentChange(newContent);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const wordProgress = Math.min((wordCount / wordGoal) * 100, 100);
  const wordsPerMinute = timeElapsed > 0 ? Math.round((wordCount / timeElapsed) * 60) : 0;

  if (!isActive) return null;

  return (
    <div className="fixed inset-0 bg-gray-50 z-50">
      {/* Minimal Header */}
      <div className="bg-white border-b px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Focus className="text-blue-500" size={20} />
          <span className="font-medium text-gray-700">Focus Mode</span>
        </div>
        
        <div className="flex items-center gap-6">
          {/* Stats */}
          <div className="flex items-center gap-6 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <Clock size={16} />
              {formatTime(timeElapsed)}
            </div>
            <div className="flex items-center gap-2">
              <Target size={16} />
              {wordCount}/{wordGoal} words
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp size={16} />
              {wordsPerMinute} WPM
            </div>
          </div>
          
          <Button
            onClick={onExit}
            variant="outline"
            size="sm"
            data-testid="button-exit-focus"
          >
            <X size={16} />
            Exit Focus
          </Button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-white border-b px-6 py-2">
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600 min-w-0">Progress:</span>
          <Progress value={wordProgress} className="flex-1" />
          <span className="text-sm text-gray-600 min-w-0">{Math.round(wordProgress)}%</span>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="h-[calc(100vh-120px)] p-6">
        <div className="max-w-4xl mx-auto h-full">
          <textarea
            ref={textareaRef}
            value={focusContent}
            onChange={handleContentChange}
            placeholder="Start writing your memoir here..."
            className="w-full h-full bg-white rounded-lg shadow-sm border p-8 resize-none outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg leading-relaxed"
            data-testid="focus-mode-editor"
            autoFocus
          />
        </div>
      </div>

      {/* Break Reminder Modal */}
      {showBreakReminder && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-60">
          <Card className="w-96">
            <CardContent className="pt-6 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="text-blue-500" size={32} />
              </div>
              <h3 className="text-lg font-semibold mb-2">Time for a Break!</h3>
              <p className="text-gray-600 mb-6">
                You've been writing for 25 minutes. Take a 5-minute break to rest your eyes and mind.
              </p>
              <div className="flex gap-3">
                <Button
                  onClick={() => setShowBreakReminder(false)}
                  variant="outline"
                  className="flex-1"
                  data-testid="button-skip-break"
                >
                  Keep Writing
                </Button>
                <Button
                  onClick={() => {
                    setShowBreakReminder(false);
                    onExit();
                  }}
                  className="flex-1"
                  data-testid="button-take-break"
                >
                  Take Break
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}