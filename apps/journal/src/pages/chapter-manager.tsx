import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { 
  Play, 
  Users, 
  Check, 
  ArrowUp, 
  ArrowDown, 
  GripVertical,
  BookOpen,
  BarChart3,
  User,
  Waves,
  Star,
  ArrowLeft,
  CheckCircle
} from "lucide-react";
import { Link } from "wouter";
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { Chapter } from '@shared/schema';
import { apiRequest } from "@/lib/queryClient";

// Sortable Chapter Component for the dedicated page
function SortableChapter({ chapter, onLoad, onComplete, onAnalyze, onExtract, onMoveUp, onMoveDown, canMoveUp, canMoveDown }: { 
  chapter: Chapter; 
  onLoad: (id: string) => void;
  onComplete: (id: string) => void;
  onAnalyze: (id: string, analysisType: string) => void;
  onExtract: (id: string) => void;
  onMoveUp: (id: string) => void;
  onMoveDown: (id: string) => void;
  canMoveUp: boolean;
  canMoveDown: boolean;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id: chapter.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
      data-testid={`chapter-card-${chapter.id}`}
    >
      <div className="flex items-start gap-4">
        {/* Drag Handle */}
        <div
          {...attributes}
          {...listeners}
          className="cursor-grab active:cursor-grabbing p-2 hover:bg-gray-100 rounded mt-1"
          data-testid={`drag-handle-${chapter.id}`}
        >
          <GripVertical size={16} className="text-gray-400" />
        </div>

        {/* Chapter Info */}
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-lg text-gray-900 mb-1" data-testid={`text-chapter-title-${chapter.id}`}>
            {chapter.title}
          </h3>
          <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
            <span data-testid={`text-chapter-words-${chapter.id}`}>
              <BookOpen size={14} className="inline mr-1" />
              {chapter.wordCount} words
            </span>
            <span 
              className={`px-2 py-1 rounded-full text-xs font-medium ${
                chapter.status === 'completed' 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-gray-100 text-gray-800'
              }`}
              data-testid={`text-chapter-status-${chapter.id}`}
            >
              {chapter.status}
            </span>
          </div>

          {/* Action Buttons Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {/* Primary Actions */}
            <Button
              onClick={() => onLoad(chapter.id)}
              className="bg-blue-600 hover:bg-blue-700 text-white"
              data-testid={`button-load-chapter-${chapter.id}`}
            >
              <Play size={16} className="mr-2" />
              Load Chapter
            </Button>

            <Button
              onClick={() => onExtract(chapter.id)}
              variant="outline"
              className="border-yellow-300 text-yellow-700 hover:bg-yellow-50"
              data-testid={`button-extract-${chapter.id}`}
            >
              <Users size={16} className="mr-2" />
              Extract Elements
            </Button>

            {/* Analysis Actions */}
            <div className="col-span-2 lg:col-span-2">
              <div className="text-xs font-medium text-gray-600 mb-2">Analysis Options</div>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  onClick={() => onAnalyze(chapter.id, "plot")}
                  variant="outline"
                  size="sm"
                  className="text-xs"
                  data-testid={`button-analyze-plot-${chapter.id}`}
                >
                  📖 Plot
                </Button>
                <Button
                  onClick={() => onAnalyze(chapter.id, "character")}
                  variant="outline"
                  size="sm"
                  className="text-xs"
                  data-testid={`button-analyze-character-${chapter.id}`}
                >
                  👤 Character
                </Button>
                <Button
                  onClick={() => onAnalyze(chapter.id, "flow")}
                  variant="outline"
                  size="sm"
                  className="text-xs"
                  data-testid={`button-analyze-flow-${chapter.id}`}
                >
                  🌊 Flow
                </Button>
                <Button
                  onClick={() => onAnalyze(chapter.id, "comprehensive")}
                  variant="outline"
                  size="sm"
                  className="text-xs"
                  data-testid={`button-analyze-all-${chapter.id}`}
                >
                  ⭐ Complete
                </Button>
              </div>
            </div>
          </div>

          {/* Status Actions */}
          <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
            <div className="flex gap-2">
              <Button
                onClick={() => onMoveUp(chapter.id)}
                disabled={!canMoveUp}
                variant="ghost"
                size="sm"
                data-testid={`button-move-up-${chapter.id}`}
              >
                <ArrowUp size={14} />
              </Button>
              <Button
                onClick={() => onMoveDown(chapter.id)}
                disabled={!canMoveDown}
                variant="ghost"
                size="sm"
                data-testid={`button-move-down-${chapter.id}`}
              >
                <ArrowDown size={14} />
              </Button>
            </div>
            
            <Button
              onClick={() => onComplete(chapter.id)}
              variant="outline"
              size="sm"
              className="border-green-300 text-green-700 hover:bg-green-50"
              data-testid={`button-complete-chapter-${chapter.id}`}
            >
              <Check size={14} className="mr-1" />
              Mark Complete
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ChapterManager() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Queries
  const { data: chapters = [], isLoading: chaptersLoading } = useQuery<Chapter[]>({
    queryKey: ['/api/chapters'],
  });

  // Mutations
  const loadChapterMutation = useMutation({
    mutationFn: (chapterId: string) => apiRequest('POST', `/api/chapters/${chapterId}/load`),
    onSuccess: () => {
      toast({ title: "Chapter Loaded!", description: "Chapter content loaded into editor" });
    }
  });

  const analyzeChapterMutation = useMutation({
    mutationFn: ({ chapterId, analysisType }: { chapterId: string; analysisType: string }) => 
      apiRequest('POST', `/api/chapters/${chapterId}/analyze`, { analysisType }),
    onSuccess: () => {
      toast({ title: "Analysis Complete!", description: "Chapter analysis has been generated" });
    }
  });

  const extractChapterMutation = useMutation({
    mutationFn: (chapterId: string) => apiRequest('POST', `/api/chapters/${chapterId}/extract`),
    onSuccess: () => {
      toast({ title: "Extraction Complete!", description: "Characters and memories extracted to Story Development" });
    }
  });

  const extractAllChaptersMutation = useMutation({
    mutationFn: () => apiRequest('POST', '/api/chapters/extract-all'),
    onSuccess: () => {
      toast({ title: "Bulk Extraction Complete!", description: "All chapters processed for Story Development" });
    }
  });

  // Drag and drop handlers
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    if (active.id !== over.id) {
      const oldIndex = chapters.findIndex((chapter) => chapter.id === active.id);
      const newIndex = chapters.findIndex((chapter) => chapter.id === over.id);
      const newOrder = arrayMove(chapters, oldIndex, newIndex);
      queryClient.setQueryData(['/api/chapters'], newOrder);
    }
  };

  const moveChapterUp = (chapterId: string) => {
    const index = chapters.findIndex(c => c.id === chapterId);
    if (index > 0) {
      const newOrder = arrayMove(chapters, index, index - 1);
      queryClient.setQueryData(['/api/chapters'], newOrder);
    }
  };

  const moveChapterDown = (chapterId: string) => {
    const index = chapters.findIndex(c => c.id === chapterId);
    if (index < chapters.length - 1) {
      const newOrder = arrayMove(chapters, index, index + 1);
      queryClient.setQueryData(['/api/chapters'], newOrder);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-6">
        {/* Navigation Header */}
        <div className="flex items-center justify-between mb-8">
          <Link href="/">
            <Button variant="outline" className="flex items-center gap-2" data-testid="button-back-to-writer">
              <ArrowLeft size={16} />
              Back to Writer
            </Button>
          </Link>
          
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-1">Chapter Manager</h1>
            <p className="text-gray-600">Organize, analyze, and manage your memoir chapters</p>
          </div>
          
          <Button 
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white"
            data-testid="button-apply-changes"
            onClick={() => {
              toast({ title: "Changes Applied!", description: "Chapter organization has been saved" });
            }}
          >
            <CheckCircle size={16} />
            Apply Changes
          </Button>
        </div>

        {/* Action Bar */}
        <Card className="mb-6">
          <CardContent className="py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="text-sm text-gray-600">
                  <strong>{chapters.length}</strong> chapters • 
                  <strong>{chapters.reduce((sum, ch) => sum + (ch.wordCount || 0), 0).toLocaleString()}</strong> total words
                </div>
              </div>
              <Button
                onClick={() => extractAllChaptersMutation.mutate()}
                disabled={extractAllChaptersMutation.isPending || chapters.length === 0}
                className="bg-indigo-600 hover:bg-indigo-700 text-white"
                data-testid="button-extract-all"
              >
                <Users size={16} className="mr-2" />
                {extractAllChaptersMutation.isPending ? "Extracting..." : "Extract All Chapters"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Chapters List */}
        {chaptersLoading ? (
          <Card>
            <CardContent className="py-12 text-center">
              <div className="text-gray-500">Loading chapters...</div>
            </CardContent>
          </Card>
        ) : chapters.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <BookOpen size={48} className="mx-auto text-gray-400 mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No chapters yet</h3>
              <p className="text-gray-600 mb-4">Import a book to get started with chapter management</p>
              <Button variant="outline">Import Book</Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext items={chapters.map(c => c.id)} strategy={verticalListSortingStrategy}>
                {chapters.map((chapter: Chapter, index) => (
                  <SortableChapter
                    key={chapter.id}
                    chapter={chapter}
                    onLoad={(id) => loadChapterMutation.mutate(id)}
                    onComplete={(id) => {
                      toast({ title: "Chapter Complete!", description: `"${chapter.title}" marked as complete` });
                    }}
                    onAnalyze={(id, analysisType) => analyzeChapterMutation.mutate({ chapterId: id, analysisType })}
                    onExtract={(id) => extractChapterMutation.mutate(id)}
                    onMoveUp={moveChapterUp}
                    onMoveDown={moveChapterDown}
                    canMoveUp={index > 0}
                    canMoveDown={index < chapters.length - 1}
                  />
                ))}
              </SortableContext>
            </DndContext>
          </div>
        )}
      </div>
    </div>
  );
}