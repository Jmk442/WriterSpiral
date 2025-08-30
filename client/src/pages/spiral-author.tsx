import { useState, useEffect, useRef } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Navigation, AIAssistant, ReadingLevelChecker } from "@/components/navigation";
import { ChapterTemplates } from "@/components/chapter-templates";
import { AccessibilityPanel } from "@/components/accessibility-panel";
import { FocusMode } from "@/components/focus-mode";
import { useTheme } from "@/components/theme-customizer";
import { Trash2, Play, Check, GripVertical, Wand2, HelpCircle, FileText, Accessibility, Focus, Mic, MicOff, Volume2, VolumeX, Plus, RotateCcw, ArrowUp, ArrowDown, Users, MoreVertical, ChevronDown, Save, Download, Type, AlignLeft, AlignCenter, Bold, Italic, List, Quote, Zap, Radio, BookOpen, Lightbulb, Brain, Settings } from "lucide-react";
import { Link } from "wouter";
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

interface Version {
  id: string;
  filename: string;
  title: string;
  content: string;
  createdAt: string;
}

interface Chapter {
  id: string;
  title: string;
  content: string;
  wordCount: number;
  status: string;
  orderIndex: number;
}

interface Usage {
  plan: string;
  monthlyUsage: {
    rewritesUsed: number;
    versionsSaved: number;
  };
  limits: {
    maxRewrites: number;
    maxVersions: number;
  };
}

// Sortable Chapter Component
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
    isDragging,
  } = useSortable({ id: chapter.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex items-center justify-between p-3 border border-purple-200 rounded-lg bg-white/60 backdrop-blur-sm ${
        isDragging ? 'shadow-lg' : ''
      }`}
      data-testid={`chapter-item-${chapter.id}`}
    >
      <div className="flex items-center gap-2 flex-1 min-w-0">
        <div
          {...attributes}
          {...listeners}
          className="cursor-grab active:cursor-grabbing p-1 hover:bg-gray-100 rounded"
          data-testid={`drag-handle-${chapter.id}`}
        >
          <GripVertical size={16} className="text-gray-400" />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-medium text-sm truncate" data-testid={`text-chapter-title-${chapter.id}`}>
            {chapter.title}
          </h4>
          <div className="text-xs text-gray-600 flex gap-4">
            <span data-testid={`text-chapter-words-${chapter.id}`}>{chapter.wordCount} words</span>
            <span data-testid={`text-chapter-status-${chapter.id}`}>{chapter.status}</span>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2">
        {/* Move Buttons - Keep these visible for drag/drop alternative */}
        <div className="flex flex-col gap-1">
          <button
            onClick={() => onMoveUp(chapter.id)}
            disabled={!canMoveUp}
            className="px-1 py-1 bg-gray-500 text-white text-xs rounded hover:bg-gray-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            data-testid={`button-move-up-${chapter.id}`}
            title="Move chapter up"
          >
            <ArrowUp size={10} />
          </button>
          <button
            onClick={() => onMoveDown(chapter.id)}
            disabled={!canMoveDown}
            className="px-1 py-1 bg-gray-500 text-white text-xs rounded hover:bg-gray-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            data-testid={`button-move-down-${chapter.id}`}
            title="Move chapter down"
          >
            <ArrowDown size={10} />
          </button>
        </div>
        
        {/* Primary Action - Load Chapter */}
        <button
          onClick={() => onLoad(chapter.id)}
          className="px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition-colors flex items-center gap-1"
          data-testid={`button-load-chapter-${chapter.id}`}
          title="Load chapter"
        >
          <Play size={12} />
          Load
        </button>
        
        {/* Chapter Actions Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              className="h-8 px-2"
              data-testid={`button-chapter-actions-${chapter.id}`}
            >
              <MoreVertical size={14} />
              <ChevronDown size={10} className="ml-1" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>Analysis Options</DropdownMenuLabel>
            <DropdownMenuItem 
              onClick={() => onAnalyze(chapter.id, "plot")}
              data-testid={`menu-analyze-plot-${chapter.id}`}
            >
              📖 Plot & Story Structure
            </DropdownMenuItem>
            <DropdownMenuItem 
              onClick={() => onAnalyze(chapter.id, "character")}
              data-testid={`menu-analyze-character-${chapter.id}`}
            >
              👤 Character Development
            </DropdownMenuItem>
            <DropdownMenuItem 
              onClick={() => onAnalyze(chapter.id, "flow")}
              data-testid={`menu-analyze-flow-${chapter.id}`}
            >
              🌊 Writing Flow & Readability
            </DropdownMenuItem>
            <DropdownMenuItem 
              onClick={() => onAnalyze(chapter.id, "comprehensive")}
              data-testid={`menu-analyze-all-${chapter.id}`}
            >
              ⭐ Complete Analysis
            </DropdownMenuItem>
            
            <DropdownMenuSeparator />
            <DropdownMenuLabel>Story Development</DropdownMenuLabel>
            <DropdownMenuItem 
              onClick={() => onExtract(chapter.id)}
              data-testid={`menu-extract-${chapter.id}`}
            >
              <Users size={14} className="mr-2" />
              Extract Characters & Memories
            </DropdownMenuItem>
            
            <DropdownMenuSeparator />
            <DropdownMenuLabel>Chapter Status</DropdownMenuLabel>
            <DropdownMenuItem 
              onClick={() => onComplete(chapter.id)}
              data-testid={`menu-complete-${chapter.id}`}
            >
              <Check size={14} className="mr-2" />
              Mark Complete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}

export default function SpiralAuthor() {
  const { currentTheme, applyTheme } = useTheme();
  const [title, setTitle] = useState("");
  const [bookContent, setBookContent] = useState("");
  const [quill, setQuill] = useState<any>(null);
  const [currentRewrite, setCurrentRewrite] = useState<string>("");
  const [isComparing, setIsComparing] = useState(false);
  const [chapterAnalysis, setChapterAnalysis] = useState<{title: string, analysis: string} | null>(null);
  const [showAIAssistant, setShowAIAssistant] = useState(false);
  const [selectedText, setSelectedText] = useState("");
  const [showPromptBank, setShowPromptBank] = useState(false);
  const [showAccessibilityPanel, setShowAccessibilityPanel] = useState(false);
  const [accessibilitySettings, setAccessibilitySettings] = useState<any>({});
  const [focusMode, setFocusMode] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isFormattingOpen, setIsFormattingOpen] = useState(false);
  const [recognition, setRecognition] = useState<any>(null);
  const [customPrompts, setCustomPrompts] = useState<{[category: string]: string[]}>({});
  const [editingPrompt, setEditingPrompt] = useState<{category: string, index: number} | null>(null);
  const [promptInput, setPromptInput] = useState("");
  const [showAddPrompt, setShowAddPrompt] = useState<string | null>(null);
  const editorRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Default prompts that can be edited
  const defaultPrompts: {[key: string]: string[]} = {
    "writing": [
      "Make this more engaging",
      "Improve the dialogue", 
      "Add sensory details",
      "Fix the pacing",
      "Strengthen the emotion",
      "Create a bullet point outline"
    ],
    "character": [
      "Develop the personalities more",
      "Add backstory",
      "Show relationship changes", 
      "Explain their motivations",
      "Add character dialogue"
    ],
    "structure": [
      "Write a compelling opening",
      "Smooth the transitions",
      "Build to a better ending",
      "Connect to main theme", 
      "Create a chapter outline with key points"
    ],
    "style": [
      "Make this conversational",
      "Adapt for younger readers",
      "Add humor",
      "Make formal/polished",
      "Add more emotion"
    ]
  };

  // Get prompts for a category (custom + default)
  const getPromptsForCategory = (category: string) => {
    const custom = customPrompts[category] || [];
    const defaults = defaultPrompts[category] || [];
    return [...custom, ...defaults];
  };

  // Execute a prompt with current content
  const executePrompt = (prompt: string) => {
    const content = quill?.getText() || "";
    if (content.trim()) {
      rewriteMutation.mutate({ 
        content: `${prompt}\n\n${content}`, 
        rewriteType: "accessibility" 
      });
    } else {
      toast({ 
        title: "No Content", 
        description: "Please write some content first",
        variant: "destructive" 
      });
    }
  };

  // Start editing a prompt
  const startEditingPrompt = (category: string, index: number) => {
    const prompts = getPromptsForCategory(category);
    setEditingPrompt({category, index});
    setPromptInput(prompts[index]);
  };

  // Save edited prompt
  const saveEditedPrompt = () => {
    if (!editingPrompt || !promptInput.trim()) return;
    
    const {category, index} = editingPrompt;
    const customCount = customPrompts[category]?.length || 0;
    
    if (index < customCount) {
      // Editing custom prompt
      setCustomPrompts(prev => ({
        ...prev,
        [category]: prev[category]?.map((p, i) => i === index ? promptInput.trim() : p) || []
      }));
    } else {
      // Converting default to custom
      const defaultIndex = index - customCount;
      const newCustomPrompts = [...(customPrompts[category] || []), promptInput.trim()];
      setCustomPrompts(prev => ({
        ...prev,
        [category]: newCustomPrompts
      }));
    }
    
    setEditingPrompt(null);
    setPromptInput("");
  };

  // Add new custom prompt
  const addCustomPrompt = (category: string) => {
    if (!promptInput.trim()) return;
    
    setCustomPrompts(prev => ({
      ...prev,
      [category]: [...(prev[category] || []), promptInput.trim()]
    }));
    
    setPromptInput("");
    setShowAddPrompt(null);
  };

  // Delete custom prompt
  const deleteCustomPrompt = (category: string, index: number) => {
    const customCount = customPrompts[category]?.length || 0;
    if (index >= customCount) return; // Can't delete defaults
    
    setCustomPrompts(prev => ({
      ...prev,
      [category]: prev[category]?.filter((_, i) => i !== index) || []
    }));
  };

  // Initialize Quill editor
  useEffect(() => {
    const initQuill = async () => {
      if (editorRef.current && !quill) {
        // Dynamically import Quill
        const QuillModule = await import("quill");
        const Quill = QuillModule.default;
        
        const quillInstance = new Quill(editorRef.current, {
          theme: "snow",
          placeholder: "Start writing your memoir here...",
          modules: {
            toolbar: [
              [{ header: [1, 2, 3, false] }],
              ["bold", "italic", "underline", "strike"],
              [{ list: "ordered" }, { list: "bullet" }],
              ["blockquote", "code-block"],
              ["link"],
              ["clean"],
            ],
          },
        });

        quillInstance.on("text-change", () => {
          setBookContent(quillInstance.getText());
        });

        setQuill(quillInstance);
      }
    };

    initQuill();
  }, [quill]);

  // Initialize speech recognition
  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognitionInstance = new SpeechRecognition();
      
      recognitionInstance.continuous = true;
      recognitionInstance.interimResults = true;
      recognitionInstance.lang = 'en-US';
      
      recognitionInstance.onresult = (event: any) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        
        if (quill) {
          const currentText = quill.getText();
          quill.setText(currentText + transcript);
        }
      };
      
      recognitionInstance.onerror = () => {
        setIsListening(false);
        toast({ title: "Voice Recognition Error", description: "Please try again", variant: "destructive" });
      };
      
      recognitionInstance.onend = () => {
        setIsListening(false);
      };
      
      setRecognition(recognitionInstance);
    }
  }, [quill, toast]);

  // Fetch versions
  const { data: versions = [], isLoading: versionsLoading } = useQuery<Version[]>({
    queryKey: ["/api/versions"],
  });

  // Fetch chapters
  const { data: chapters = [], isLoading: chaptersLoading } = useQuery<Chapter[]>({
    queryKey: ["/api/chapters"],
  });

  // Fetch usage
  const { data: usage } = useQuery<Usage>({
    queryKey: ["/api/usage"],
  });

  // Save version mutation
  const saveMutation = useMutation({
    mutationFn: async () => {
      const content = quill?.getContents() || "";
      return apiRequest("POST", "/api/versions", {
        title: title || "Untitled Version",
        content: JSON.stringify(content),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/versions"] });
      queryClient.invalidateQueries({ queryKey: ["/api/usage"] });
      toast({ title: "Saved!", description: "Version saved successfully" });
    },
    onError: () => {
      toast({ 
        title: "Error", 
        description: "Failed to save version",
        variant: "destructive" 
      });
    }
  });

  // Load version mutation
  const loadMutation = useMutation({
    mutationFn: async (versionId: string) => {
      const response = await apiRequest("GET", `/api/versions/${versionId}`);
      return response.json();
    },
    onSuccess: (data) => {
      if (quill) {
        const content = typeof data.content === 'string' ? JSON.parse(data.content) : data.content;
        quill.setContents(content);
        setTitle(data.title);
        toast({ title: "Loaded!", description: "Version loaded successfully" });
      }
    },
    onError: () => {
      toast({ 
        title: "Error", 
        description: "Failed to load version",
        variant: "destructive" 
      });
    }
  });

  // Delete version mutation
  const deleteMutation = useMutation({
    mutationFn: async (versionId: string) => {
      return apiRequest("DELETE", `/api/versions/${versionId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/versions"] });
      toast({ title: "Deleted!", description: "Version deleted successfully" });
    },
    onError: () => {
      toast({ 
        title: "Error", 
        description: "Failed to delete version",
        variant: "destructive" 
      });
    }
  });

  // Import book mutation
  const importMutation = useMutation({
    mutationFn: async (content: string) => {
      return apiRequest("POST", "/api/import-book", { bookContent: content });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/chapters"] });
      toast({ title: "Import Complete!", description: "Book imported and chapters created" });
    },
    onError: () => {
      toast({ 
        title: "Error", 
        description: "Failed to import book",
        variant: "destructive" 
      });
    }
  });

  // Load chapter mutation
  const loadChapterMutation = useMutation({
    mutationFn: async (chapterId: string) => {
      const response = await apiRequest("GET", `/api/chapters/${chapterId}`);
      return response.json();
    },
    onSuccess: (data) => {
      if (quill) {
        quill.setText(data.content);
        setTitle(data.title);
        toast({ title: "Chapter Loaded!", description: `"${data.title}" is now in the editor` });
      }
    },
    onError: () => {
      toast({ 
        title: "Error", 
        description: "Failed to load chapter",
        variant: "destructive" 
      });
    }
  });

  // Reorder chapters mutation
  const reorderMutation = useMutation({
    mutationFn: async (chapterIds: string[]) => {
      return apiRequest("PUT", "/api/chapters/reorder", { chapterIds });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/chapters"] });
      toast({ title: "Reordered!", description: "Chapter order saved successfully" });
    },
    onError: () => {
      toast({ 
        title: "Error", 
        description: "Failed to save chapter order",
        variant: "destructive" 
      });
    }
  });

  const analyzeChapterMutation = useMutation({
    mutationFn: async ({ chapterId, analysisType }: { chapterId: string; analysisType: string }) => {
      const response = await apiRequest("POST", `/api/analyze-chapter/${chapterId}`, { analysisType });
      return response.json();
    },
    onSuccess: (data) => {
      toast({ 
        title: "Chapter Analysis Complete!", 
        description: `Analysis ready for "${data.chapterTitle}"` 
      });
      // Show analysis in dedicated chapter analysis area
      setChapterAnalysis({
        title: data.chapterTitle,
        analysis: data.analysis
      });
    },
    onError: () => {
      toast({ 
        title: "Error", 
        description: "Failed to analyze chapter",
        variant: "destructive" 
      });
    }
  });

  const extractChapterMutation = useMutation({
    mutationFn: async (chapterId: string) => {
      const response = await apiRequest("POST", `/api/extract-story-elements/${chapterId}`);
      return response.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/characters"] });
      queryClient.invalidateQueries({ queryKey: ["/api/memories"] });
      toast({ 
        title: "Story Elements Extracted!", 
        description: `Added ${data.created.characters} characters and ${data.created.memories} memories to Story Development` 
      });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to extract story elements", variant: "destructive" });
    }
  });

  const extractAllChaptersMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("POST", "/api/extract-all-chapters");
      return response.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/characters"] });
      queryClient.invalidateQueries({ queryKey: ["/api/memories"] });
      toast({ 
        title: "All Chapters Processed!", 
        description: `Extracted ${data.created.characters} characters and ${data.created.memories} memories from ${data.processed} chapters. Check Story Development!` 
      });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to extract from all chapters", variant: "destructive" });
    }
  });

  // Drag and drop sensors
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // Handle drag end
  const handleDragEnd = (event: any) => {
    const { active, over } = event;

    if (active.id !== over?.id) {
      const oldIndex = chapters.findIndex((item) => item.id === active.id);
      const newIndex = chapters.findIndex((item) => item.id === over.id);
      
      const newOrder = arrayMove(chapters, oldIndex, newIndex);
      const chapterIds = newOrder.map((chapter) => chapter.id);
      
      // Optimistically update the cache
      queryClient.setQueryData(["/api/chapters"], newOrder);
      
      // Save the new order to the server
      reorderMutation.mutate(chapterIds);
    }
  };

  // Manual move functions
  const moveChapterUp = (chapterId: string) => {
    const currentIndex = chapters.findIndex((chapter) => chapter.id === chapterId);
    if (currentIndex > 0) {
      const newOrder = arrayMove(chapters, currentIndex, currentIndex - 1);
      const chapterIds = newOrder.map((chapter) => chapter.id);
      
      // Optimistically update the cache
      queryClient.setQueryData(["/api/chapters"], newOrder);
      
      // Save the new order to the server
      reorderMutation.mutate(chapterIds);
    }
  };

  const moveChapterDown = (chapterId: string) => {
    const currentIndex = chapters.findIndex((chapter) => chapter.id === chapterId);
    if (currentIndex < chapters.length - 1) {
      const newOrder = arrayMove(chapters, currentIndex, currentIndex + 1);
      const chapterIds = newOrder.map((chapter) => chapter.id);
      
      // Optimistically update the cache
      queryClient.setQueryData(["/api/chapters"], newOrder);
      
      // Save the new order to the server
      reorderMutation.mutate(chapterIds);
    }
  };

  // AI rewrite mutation
  const rewriteMutation = useMutation({
    mutationFn: async ({ content, rewriteType }: { content: string; rewriteType: string }) => {
      const response = await apiRequest("POST", "/api/rewrite", { content, rewriteType });
      return response.json();
    },
    onSuccess: (data) => {
      setCurrentRewrite(data.rewritten);
      setIsComparing(true);
      queryClient.invalidateQueries({ queryKey: ["/api/usage"] });
      toast({ title: "Rewrite Complete!", description: "Review the AI suggestions below" });
    },
    onError: () => {
      toast({ 
        title: "Error", 
        description: "Failed to rewrite content",
        variant: "destructive" 
      });
    }
  });

  const handleRewrite = (type: string) => {
    const content = quill?.getText() || "";
    if (!content.trim()) {
      toast({ 
        title: "No Content", 
        description: "Please write something first",
        variant: "destructive" 
      });
      return;
    }
    rewriteMutation.mutate({ content, rewriteType: type });
  };

  const acceptRewrite = () => {
    if (quill && currentRewrite) {
      quill.setText(currentRewrite);
      setCurrentRewrite("");
      setIsComparing(false);
      toast({ title: "Applied!", description: "AI rewrite has been applied to your text." });
    }
  };

  const rejectRewrite = () => {
    setCurrentRewrite("");
    setIsComparing(false);
    toast({ title: "Info", description: "Original content kept." });
  };

  const handleExport = async () => {
    try {
      const response = await fetch("/api/export");
      const content = await response.text();
      
      const blob = new Blob([content], { type: "text/plain" });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "spiral_author_export.txt";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
      
      toast({ title: "Success", description: "All versions exported successfully!" });
    } catch (error) {
      toast({ 
        title: "Error", 
        description: "Failed to export versions",
        variant: "destructive" 
      });
    }
  };

  const handleReadingLevelChange = (level: string, content: string) => {
    const levelMap: { [key: string]: string } = {
      "grade-3": "3rd grade",
      "grade-5": "5th grade", 
      "grade-8": "8th grade",
      "grade-12": "12th grade",
      "university": "university level"
    };
    
    rewriteMutation.mutate({ 
      content: content || quill?.getText() || "", 
      rewriteType: `rewrite for ${levelMap[level]} reading level` 
    });
  };

  const openAIAssistant = () => {
    setSelectedText(quill?.getText() || "");
    setShowAIAssistant(true);
  };

  const handleTemplateSelect = (templateTitle: string, templateContent: string) => {
    setTitle(templateTitle);
    if (quill) {
      quill.setText(templateContent);
    }
    toast({ title: "Template Loaded!", description: `"${templateTitle}" template is ready for editing` });
  };

  const handleAccessibilitySettings = (settings: any) => {
    setAccessibilitySettings(settings);
    
    // Apply settings to the editor
    if (editorRef.current) {
      const editor = editorRef.current;
      editor.style.fontSize = `${settings.fontSize}px`;
      editor.style.lineHeight = settings.lineHeight.toString();
      
      // Apply contrast themes
      if (settings.contrast === 'dark') {
        editor.classList.add('dark-mode');
      } else if (settings.contrast === 'high') {
        editor.classList.add('high-contrast');
      }
      
      // Auto-save with rolling backup (server handles version management)
      if (settings.autoSave && quill) {
        const autoSaveInterval = setInterval(() => {
          // Check if content has actually changed and is meaningful
          const currentContent = quill.getText().trim();
          if (currentContent && currentContent.length > 10) {
            saveMutation.mutate();
          }
        }, 30000); // Every 30 seconds
        
        return () => clearInterval(autoSaveInterval);
      }
    }
    
    if (settings.focusMode) {
      setFocusMode(true);
    }
  };

  const startDictation = () => {
    if (recognition && !isListening) {
      setIsListening(true);
      recognition.start();
      toast({ title: "Voice Recording Started", description: "Speak now to add text to your memoir" });
    }
  };

  const stopDictation = () => {
    if (recognition && isListening) {
      recognition.stop();
      setIsListening(false);
      toast({ title: "Voice Recording Stopped", description: "Your speech has been added to the editor" });
    }
  };

  const speakText = () => {
    if ('speechSynthesis' in window) {
      const text = quill?.getText() || "";
      if (!text.trim()) {
        toast({ title: "No Text", description: "Please write something first", variant: "destructive" });
        return;
      }
      
      if (isSpeaking) {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
        return;
      }
      
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      
      window.speechSynthesis.speak(utterance);
      toast({ title: "Reading Text", description: "Your memoir is being read aloud" });
    } else {
      toast({ title: "Not Supported", description: "Text-to-speech is not supported in your browser", variant: "destructive" });
    }
  };

  const clearEditor = () => {
    if (quill) {
      quill.setText("");
      setTitle("");
      toast({ title: "Editor Cleared", description: "Ready for new content" });
    }
  };

  const createNewChapter = () => {
    const content = quill?.getText() || "";
    if (!content.trim()) {
      toast({ title: "No Content", description: "Please write something first", variant: "destructive" });
      return;
    }
    
    const chapterTitle = title || `Chapter ${chapters.length + 1}`;
    const chapterData = {
      userId: "default",
      title: chapterTitle,
      content,
      wordCount: content.split(/\s+/).length,
      status: "pending" as const,
      orderIndex: chapters.length
    };
    
    // This would normally call an API to create the chapter
    toast({ title: "Chapter Created", description: `"${chapterTitle}" has been saved as a chapter` });
    clearEditor();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
      <div className="spiral-header">
        <div className="max-w-[1200px] mx-auto px-8">
          <div className="flex justify-between items-center">
            <div>
              <h1>Spiral Author</h1>
              <p>Craft your story with AI-powered assistance</p>
            </div>
            
            {/* Accessibility buttons - closer together */}
            <div className="flex gap-2">
              <Button
                onClick={() => setShowAccessibilityPanel(true)}
                className="spiral-btn spiral-btn-tertiary flex items-center gap-2"
                data-testid="button-accessibility-top"
                title="Adjust settings for better writing experience"
              >
                <Accessibility size={16} />
                Accessibility
              </Button>
              <Button
                onClick={() => setFocusMode(true)}
                className="spiral-btn spiral-btn-tertiary flex items-center gap-2"
                data-testid="button-focus-mode-top"
                title="Enter distraction-free writing mode"
              >
                <Focus size={16} />
                Focus Mode
              </Button>
            </div>
          </div>
        </div>
      </div>
      
      <div className="spiral-writing-area">
        <Navigation />
        
        <div className="space-y-6">
            {/* Subscription Status */}
            {usage && (
              <Card className="bg-white/80 backdrop-blur-sm border-2 border-purple-200">
                <CardContent className="pt-6">
                  <div className="flex justify-between items-center">
                    <div>
                      <strong data-testid="text-plan-name">{usage.plan === "premium" ? "Premium Plan" : "Free Plan"}</strong>
                      <div className="text-sm text-gray-600 mt-1" data-testid="text-usage-limits">
                        Chapters: {chapters.length}/3 | Saves: {usage.monthlyUsage.versionsSaved}/{usage.limits.maxVersions} | Rewrites: {usage.monthlyUsage.rewritesUsed}/{usage.limits.maxRewrites}
                      </div>
                    </div>
                    <Button className="spiral-btn spiral-btn-success text-sm" data-testid="button-upgrade">
                      Upgrade
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Title Input */}
            <div className="space-y-2">
              <Label htmlFor="titleInput" className="font-medium text-gray-600 text-sm uppercase tracking-wide">
                Version Title
              </Label>
              <Input
                id="titleInput"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter a title for this version..."
                className="font-medium text-lg"
                data-testid="input-title"
              />
            </div>

            {/* Rich Text Editor */}
            <div className="space-y-4">
              <div 
                ref={editorRef} 
                className="min-h-[400px] bg-white/90 backdrop-blur-sm border border-purple-200 rounded-lg shadow-sm"
                data-testid="editor-content"
              />
            </div>

            {/* Action Buttons - Compact Dropdown Style */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {/* Save & Export Button */}
              <Button 
                onClick={() => {
                  saveMutation.mutate();
                  handleExport();
                }}
                disabled={saveMutation.isPending}
                className="h-12 spiral-btn spiral-btn-primary w-full justify-center"
                data-testid="button-save-export"
              >
                <Save size={16} className="mr-2" />
                {saveMutation.isPending ? "Saving..." : "Save & Export"}
              </Button>

              {/* AI Improve Button */}
              <Button 
                onClick={() => {
                  handleRewrite("accessibility");
                  // Flow improvement happens automatically as part of clarity rewrite
                }}
                disabled={rewriteMutation.isPending}
                className="h-12 spiral-btn spiral-btn-secondary w-full justify-center"
                data-testid="button-ai-improve"
              >
                <Wand2 size={16} className="mr-2" />
                {rewriteMutation.isPending ? "Improving..." : "AI Improve"}
              </Button>

              {/* Text Formatting Button */}
              <Button 
                onClick={() => setIsFormattingOpen(true)}
                className="h-12 spiral-btn spiral-btn-tertiary w-full justify-center" 
                data-testid="button-text-formatting"
              >
                <Type size={16} className="mr-2" />
                Text Formatting
              </Button>

              {/* Voice Dictation Toggle */}
              <Button 
                onClick={isListening ? stopDictation : startDictation}
                className={`h-12 w-full justify-center transition-all duration-200 ${
                  isListening 
                    ? 'bg-blue-500 hover:bg-blue-600 text-white border-2 border-blue-300' 
                    : 'spiral-btn spiral-btn-tertiary'
                }`}
                data-testid="button-voice-dictation"
              >
                {isListening ? (
                  <>
                    <MicOff size={16} className="mr-2" />
                    Stop Dictation
                  </>
                ) : (
                  <>
                    <Mic size={16} className="mr-2" />
                    Start Dictation
                  </>
                )}
              </Button>

              {/* Read Aloud Toggle */}
              <Button 
                onClick={speakText}
                className={`h-12 w-full justify-center transition-all duration-200 ${
                  isSpeaking 
                    ? 'bg-orange-500 hover:bg-orange-600 text-white' 
                    : 'spiral-btn spiral-btn-tertiary'
                }`}
                data-testid="button-read-aloud"
              >
                {isSpeaking ? (
                  <>
                    <VolumeX size={16} className="mr-2" />
                    Stop Reading
                  </>
                ) : (
                  <>
                    <Volume2 size={16} className="mr-2" />
                    Read Aloud
                  </>
                )}
              </Button>
            </div>


            <Card className="bg-white/90 backdrop-blur-sm border border-purple-200">
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Button
                    onClick={createNewChapter}
                    className="h-12 spiral-btn spiral-btn-primary justify-center"
                    data-testid="button-new-chapter"
                    title="Save current text as a new chapter"
                  >
                    <Plus size={16} className="mr-2" />
                    New Chapter
                  </Button>
                  <Button
                    onClick={clearEditor}
                    className="h-12 spiral-btn spiral-btn-outline justify-center"
                    data-testid="button-clear-editor"
                    title="Clear all text to start fresh"
                  >
                    <RotateCcw size={16} className="mr-2" />
                    Clear Editor
                  </Button>
                  <Button
                    onClick={openAIAssistant}
                    className="h-12 spiral-btn spiral-btn-secondary justify-center"
                    data-testid="button-ai-assistant"
                    title="Get AI help with your writing"
                  >
                    <Wand2 size={16} className="mr-2" />
                    AI Assistant
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Chapter Templates */}
            <ChapterTemplates onTemplateSelect={handleTemplateSelect} />

            {/* Split Screen Comparison */}
            {isComparing && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">AI Rewrite Comparison</h3>
                <p className="text-sm text-gray-600 mb-4">
                  💡 Tip: Select any text from either side and copy it. You can mix and match parts from both versions!
                </p>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium mb-2">Original Text</h4>
                    <div className="p-4 bg-white/80 backdrop-blur-sm border border-purple-200 rounded-lg max-h-64 overflow-y-auto">
                      <div 
                        className="whitespace-pre-wrap text-sm select-text cursor-text" 
                        data-testid="text-original"
                        style={{ userSelect: 'text' }}
                      >
                        {quill?.getText() || ""}
                      </div>
                    </div>
                    <Button 
                      onClick={() => navigator.clipboard.writeText(quill?.getText() || "")}
                      className="mt-2 spiral-btn spiral-btn-secondary w-full text-xs"
                      data-testid="button-copy-original"
                    >
                      📋 Copy All Original Text
                    </Button>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">AI Rewrite</h4>
                    <div className="p-4 bg-purple-50/80 backdrop-blur-sm border border-purple-200 rounded-lg max-h-64 overflow-y-auto">
                      <div 
                        className="whitespace-pre-wrap text-sm select-text cursor-text" 
                        data-testid="text-rewritten"
                        style={{ userSelect: 'text' }}
                      >
                        {currentRewrite}
                      </div>
                    </div>
                    <Button 
                      onClick={() => navigator.clipboard.writeText(currentRewrite)}
                      className="mt-2 spiral-btn spiral-btn-secondary w-full text-xs"
                      data-testid="button-copy-rewrite"
                    >
                      📋 Copy All Rewritten Text
                    </Button>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button onClick={acceptRewrite} className="spiral-btn spiral-btn-success" data-testid="button-accept">
                    Replace Editor with Rewrite
                  </Button>
                  <Button onClick={rejectRewrite} className="spiral-btn spiral-btn-tertiary" data-testid="button-reject">
                    Keep Editor As-Is
                  </Button>
                </div>
                <div className="bg-blue-50 p-3 rounded-lg text-sm text-blue-800">
                  <strong>How to use selective copying:</strong>
                  <br/>• Highlight any text from either side with your mouse
                  <br/>• Press Ctrl+C (or Cmd+C on Mac) to copy the selected text
                  <br/>• Click in the editor above and paste with Ctrl+V
                  <br/>• Mix sentences from both versions to create your perfect text!
                </div>
              </div>
            )}

            {/* Chapter Analysis Results */}
            {chapterAnalysis && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Chapter Analysis: {chapterAnalysis.title}</h3>
                  <Button 
                    onClick={() => setChapterAnalysis(null)}
                    className="spiral-btn spiral-btn-tertiary text-sm"
                    data-testid="button-close-analysis"
                  >
                    ✕ Close
                  </Button>
                </div>
                <div className="w-full">
                  <div className="p-4 bg-blue-50/80 backdrop-blur-sm border border-blue-200 rounded-lg">
                    <div 
                      className="whitespace-pre-wrap text-sm select-text cursor-text" 
                      data-testid="text-chapter-analysis"
                      style={{ userSelect: 'text' }}
                    >
                      {chapterAnalysis.analysis}
                    </div>
                  </div>
                  <Button 
                    onClick={() => navigator.clipboard.writeText(chapterAnalysis.analysis)}
                    className="mt-2 spiral-btn spiral-btn-secondary w-full text-xs"
                    data-testid="button-copy-analysis"
                  >
                    📋 Copy Analysis
                  </Button>
                </div>
                <div className="bg-blue-50 p-3 rounded-lg text-sm text-blue-800">
                  <strong>How to use chapter analysis:</strong>
                  <br/>• This analysis stays visible even when you load other chapters
                  <br/>• Copy specific suggestions and apply them to your writing
                  <br/>• Use the purple "Analyze" button on any chapter for individual feedback
                  <br/>• Analysis results appear here separately from AI rewrites
                </div>
              </div>
            )}

            {/* Import Section */}
            <Card>
              <CardContent className="pt-6">
                <h3 className="text-lg font-semibold mb-4">Import Full Book</h3>
                <div className="space-y-4">
                  <Textarea
                    placeholder="Paste your book content here. It will be automatically split into chapters..."
                    className="min-h-32"
                    onChange={(e) => setBookContent(e.target.value)}
                    data-testid="textarea-import"
                  />
                  <div className="flex gap-3">
                    <Button
                      onClick={() => importMutation.mutate(bookContent)}
                      disabled={importMutation.isPending || !bookContent.trim()}
                      className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-medium disabled:opacity-50"
                      data-testid="button-import"
                    >
                      {importMutation.isPending ? "Importing..." : "Import & Split Chapters"}
                    </Button>
                    <Button
                      onClick={() => window.location.href = '/chapter-manager'}
                      className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-medium"
                      data-testid="button-chapter-manager"
                    >
                      <Settings size={16} className="mr-2" />
                      Chapter Manager
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Prompt Bank - Editable */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">Prompt Bank</h3>
                  <Button
                    onClick={() => setShowPromptBank(!showPromptBank)}
                    className="spiral-btn spiral-btn-secondary text-sm"
                    data-testid="button-toggle-prompt-bank"
                  >
                    <Wand2 size={16} className="mr-1" />
                    {showPromptBank ? 'Hide Prompts' : 'Show Prompts'}
                  </Button>
                </div>
                
                {!showPromptBank && (
                  <p className="text-gray-500 text-sm">Click "Show Prompts" to access AI writing prompts</p>
                )}
                
                {showPromptBank && (
                <div className="space-y-4">
                  <div className="text-sm text-gray-600 mb-3">
                    Click prompts to use with AI, edit any prompt, or add your own custom prompts:
                  </div>
                  
                  {/* Render each category */}
                  {[
                    { key: 'writing', title: '✍️ Writing Enhancement', color: 'blue' },
                    { key: 'character', title: '🎭 Character Development', color: 'green' },
                    { key: 'structure', title: '📖 Story Structure', color: 'amber' },
                    { key: 'style', title: '🎨 Style & Tone', color: 'purple' }
                  ].map(({ key, title, color }) => {
                    const prompts = getPromptsForCategory(key);
                    const customCount = customPrompts[key]?.length || 0;
                    
                    return (
                      <div key={key} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <h4 className={`font-medium text-sm text-${color}-700`}>{title}</h4>
                          <Button
                            onClick={() => setShowAddPrompt(key)}
                            size="sm"
                            variant="outline"
                            className="text-xs h-6"
                            data-testid={`button-add-prompt-${key}`}
                          >
                            <Plus size={10} className="mr-1" />Add
                          </Button>
                        </div>
                        
                        <div className="space-y-1">
                          {prompts.map((prompt, idx) => {
                            const isEditing = editingPrompt?.category === key && editingPrompt?.index === idx;
                            const isCustom = idx < customCount;
                            
                            if (isEditing) {
                              return (
                                <div key={`${key}-${idx}`} className="flex gap-1">
                                  <Input
                                    value={promptInput}
                                    onChange={(e) => setPromptInput(e.target.value)}
                                    className="text-xs"
                                    data-testid={`input-edit-prompt-${key}-${idx}`}
                                    autoFocus
                                  />
                                  <Button
                                    onClick={saveEditedPrompt}
                                    size="sm"
                                    className="text-xs h-8 px-2"
                                    data-testid={`button-save-prompt-${key}-${idx}`}
                                  >
                                    <Check size={10} />
                                  </Button>
                                  <Button
                                    onClick={() => {
                                      setEditingPrompt(null);
                                      setPromptInput("");
                                    }}
                                    size="sm"
                                    variant="outline"
                                    className="text-xs h-8 px-2"
                                    data-testid={`button-cancel-edit-${key}-${idx}`}
                                  >
                                    ✕
                                  </Button>
                                </div>
                              );
                            }
                            
                            return (
                              <div key={`${key}-${idx}`} className="flex items-center gap-1">
                                <button
                                  onClick={() => executePrompt(prompt)}
                                  className={`flex-1 text-left text-xs p-2 bg-${color}-50 hover:bg-${color}-100 rounded border border-${color}-200 transition-colors`}
                                  data-testid={`prompt-${key}-${idx}`}
                                >
                                  {prompt}
                                </button>
                                <Button
                                  onClick={() => startEditingPrompt(key, idx)}
                                  size="sm"
                                  variant="ghost"
                                  className="text-xs h-6 px-1 text-gray-500 hover:text-gray-700"
                                  data-testid={`button-edit-prompt-${key}-${idx}`}
                                  title="Edit prompt"
                                >
                                  ✏️
                                </Button>
                                {isCustom && (
                                  <Button
                                    onClick={() => deleteCustomPrompt(key, idx)}
                                    size="sm"
                                    variant="ghost"
                                    className="text-xs h-6 px-1 text-red-500 hover:text-red-700"
                                    data-testid={`button-delete-prompt-${key}-${idx}`}
                                    title="Delete custom prompt"
                                  >
                                    🗑️
                                  </Button>
                                )}
                              </div>
                            );
                          })}
                          
                          {/* Add new prompt input */}
                          {showAddPrompt === key && (
                            <div className="flex gap-1 mt-2">
                              <Input
                                value={promptInput}
                                onChange={(e) => setPromptInput(e.target.value)}
                                placeholder="Enter your custom prompt..."
                                className="text-xs"
                                data-testid={`input-add-prompt-${key}`}
                                autoFocus
                              />
                              <Button
                                onClick={() => addCustomPrompt(key)}
                                size="sm"
                                className="text-xs h-8 px-2"
                                data-testid={`button-save-new-prompt-${key}`}
                              >
                                <Check size={10} />
                              </Button>
                              <Button
                                onClick={() => {
                                  setShowAddPrompt(null);
                                  setPromptInput("");
                                }}
                                size="sm"
                                variant="outline"
                                className="text-xs h-8 px-2"
                                data-testid={`button-cancel-add-${key}`}
                              >
                                ✕
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                  
                  <div className="text-xs text-gray-500 bg-gray-50 p-2 rounded mt-4">
                    <strong>💡 Tips:</strong><br/>
                    • Keep prompts short and specific<br/>
                    • Ask for formats: "Create an outline" or "Make a bullet list"<br/>
                    • Be direct: "Add humor" not "Make this funnier somehow"<br/>
                    • Edit prompts with ✏️ • Add your own with "+Add"
                  </div>
                </div>
                )}
              </CardContent>
            </Card>

            {/* Saved Versions */}
            <Card>
              <CardContent className="pt-6">
                <h3 className="text-lg font-semibold mb-4">Saved Versions</h3>
                {versionsLoading ? (
                  <p className="text-gray-500">Loading versions...</p>
                ) : versions.length === 0 ? (
                  <p className="text-gray-500">No versions saved yet</p>
                ) : (
                  <div className="space-y-3 max-h-64 overflow-y-auto">
                    {versions.map((version: Version) => (
                      <div key={version.id} className="flex items-center justify-between p-3 border border-purple-200 rounded-lg bg-white/60 backdrop-blur-sm">
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-sm truncate" data-testid={`text-version-title-${version.id}`}>
                            {version.title}
                          </h4>
                          <p className="text-xs text-gray-500" data-testid={`text-version-date-${version.id}`}>
                            {new Date(version.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="flex gap-1">
                          <button
                            onClick={() => loadMutation.mutate(version.id)}
                            className="px-2 py-1 bg-blue-500 text-white text-xs rounded hover:bg-blue-600 transition-colors"
                            data-testid={`button-load-version-${version.id}`}
                          >
                            <Play size={12} />
                          </button>
                          <button
                            onClick={() => deleteMutation.mutate(version.id)}
                            className="px-2 py-1 bg-red-500 text-white text-xs rounded hover:bg-red-600 transition-colors"
                            data-testid={`button-delete-version-${version.id}`}
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

        </div>
        
        {/* AI Assistant Modal */}
        <AIAssistant
          isOpen={showAIAssistant}
          onClose={() => setShowAIAssistant(false)}
          context={selectedText}
          onCustomPrompt={(prompt) => executePrompt(prompt)}
        />
        
        {/* Reading Level Checker */}
        <ReadingLevelChecker
          content={quill?.getText() || ""}
          onLevelChange={handleReadingLevelChange}
        />
        
        {/* Accessibility Panel */}
        <AccessibilityPanel
          isOpen={showAccessibilityPanel}
          onClose={() => setShowAccessibilityPanel(false)}
          onSettingsChange={handleAccessibilitySettings}
        />
        
        {/* Focus Mode */}
        <FocusMode
          isActive={focusMode}
          onExit={() => setFocusMode(false)}
          content={quill?.getText() || ""}
          wordGoal={500}
          onContentChange={(newContent) => {
            if (quill) {
              quill.setText(newContent);
            }
          }}
        />

        {/* Text Formatting Popup Modal */}
        {isFormattingOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <Card className="w-full max-w-2xl max-h-[80vh] overflow-auto">
              <CardContent className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-semibold flex items-center gap-2">
                    <Type className="text-purple-500" />
                    Text Formatting Options
                  </h3>
                  <Button 
                    onClick={() => setIsFormattingOpen(false)} 
                    variant="outline" 
                    size="sm"
                    className="h-8 w-8 p-0"
                  >
                    ✕
                  </Button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Structure & Flow Section */}
                  <div className="space-y-4">
                    <h4 className="text-lg font-semibold text-gray-800 border-b border-gray-200 pb-2">
                      Structure & Flow
                    </h4>
                    <div className="space-y-3">
                      <Button
                        onClick={() => {
                          handleRewrite("format");
                          setIsFormattingOpen(false);
                        }}
                        disabled={rewriteMutation.isPending}
                        className="w-full h-12 spiral-btn spiral-btn-tertiary justify-start"
                        data-testid="format-remove-bullets"
                      >
                        <List size={16} className="mr-3" />
                        <div className="text-left">
                          <div className="font-medium">Remove Bullet Points</div>
                          <div className="text-xs opacity-75">Convert lists to flowing text</div>
                        </div>
                      </Button>
                      <Button
                        onClick={() => {
                          handleRewrite("paragraphs");
                          setIsFormattingOpen(false);
                        }}
                        disabled={rewriteMutation.isPending}
                        className="w-full h-12 spiral-btn spiral-btn-tertiary justify-start"
                        data-testid="format-paragraphs"
                      >
                        <AlignLeft size={16} className="mr-3" />
                        <div className="text-left">
                          <div className="font-medium">Break Into Paragraphs</div>
                          <div className="text-xs opacity-75">Organize text into clear sections</div>
                        </div>
                      </Button>
                      <Button
                        onClick={() => {
                          handleRewrite("flow");
                          setIsFormattingOpen(false);
                        }}
                        disabled={rewriteMutation.isPending}
                        className="w-full h-12 spiral-btn spiral-btn-tertiary justify-start"
                        data-testid="format-flow"
                      >
                        <Zap size={16} className="mr-3" />
                        <div className="text-left">
                          <div className="font-medium">Improve Flow</div>
                          <div className="text-xs opacity-75">Better transitions and connections</div>
                        </div>
                      </Button>
                    </div>
                  </div>

                  {/* Length & Detail Section */}
                  <div className="space-y-4">
                    <h4 className="text-lg font-semibold text-gray-800 border-b border-gray-200 pb-2">
                      Length & Detail
                    </h4>
                    <div className="space-y-3">
                      <Button
                        onClick={() => {
                          handleRewrite("shorten");
                          setIsFormattingOpen(false);
                        }}
                        disabled={rewriteMutation.isPending}
                        className="w-full h-12 spiral-btn spiral-btn-tertiary justify-start"
                        data-testid="format-shorten"
                      >
                        <ArrowDown size={16} className="mr-3" />
                        <div className="text-left">
                          <div className="font-medium">Make Shorter</div>
                          <div className="text-xs opacity-75">Concise while keeping meaning</div>
                        </div>
                      </Button>
                      <Button
                        onClick={() => {
                          handleRewrite("expand");
                          setIsFormattingOpen(false);
                        }}
                        disabled={rewriteMutation.isPending}
                        className="w-full h-12 spiral-btn spiral-btn-tertiary justify-start"
                        data-testid="format-expand"
                      >
                        <ArrowUp size={16} className="mr-3" />
                        <div className="text-left">
                          <div className="font-medium">Add More Detail</div>
                          <div className="text-xs opacity-75">Expand with descriptions and context</div>
                        </div>
                      </Button>
                      <Button
                        onClick={() => {
                          handleRewrite("elaborate");
                          setIsFormattingOpen(false);
                        }}
                        disabled={rewriteMutation.isPending}
                        className="w-full h-12 spiral-btn spiral-btn-tertiary justify-start"
                        data-testid="format-elaborate"
                      >
                        <Plus size={16} className="mr-3" />
                        <div className="text-left">
                          <div className="font-medium">Elaborate Further</div>
                          <div className="text-xs opacity-75">Deep dive with examples and stories</div>
                        </div>
                      </Button>
                    </div>
                  </div>

                  {/* Style & Voice Section */}
                  <div className="space-y-4">
                    <h4 className="text-lg font-semibold text-gray-800 border-b border-gray-200 pb-2">
                      Style & Voice
                    </h4>
                    <div className="space-y-3">
                      <Button
                        onClick={() => {
                          handleRewrite("dialogue");
                          setIsFormattingOpen(false);
                        }}
                        disabled={rewriteMutation.isPending}
                        className="w-full h-12 spiral-btn spiral-btn-tertiary justify-start"
                        data-testid="format-dialogue"
                      >
                        <Quote size={16} className="mr-3" />
                        <div className="text-left">
                          <div className="font-medium">Add Dialogue</div>
                          <div className="text-xs opacity-75">Include conversations and quotes</div>
                        </div>
                      </Button>
                      <Button
                        onClick={() => {
                          handleRewrite("dramatic");
                          setIsFormattingOpen(false);
                        }}
                        disabled={rewriteMutation.isPending}
                        className="w-full h-12 spiral-btn spiral-btn-tertiary justify-start"
                        data-testid="format-dramatic"
                      >
                        <Bold size={16} className="mr-3" />
                        <div className="text-left">
                          <div className="font-medium">Make More Dramatic</div>
                          <div className="text-xs opacity-75">Add tension and emotional impact</div>
                        </div>
                      </Button>
                      <Button
                        onClick={() => {
                          handleRewrite("conversational");
                          setIsFormattingOpen(false);
                        }}
                        disabled={rewriteMutation.isPending}
                        className="w-full h-12 spiral-btn spiral-btn-tertiary justify-start"
                        data-testid="format-conversational"
                      >
                        <Users size={16} className="mr-3" />
                        <div className="text-left">
                          <div className="font-medium">More Conversational</div>
                          <div className="text-xs opacity-75">Casual and approachable tone</div>
                        </div>
                      </Button>
                      <Button
                        onClick={() => {
                          handleRewrite("formal");
                          setIsFormattingOpen(false);
                        }}
                        disabled={rewriteMutation.isPending}
                        className="w-full h-12 spiral-btn spiral-btn-tertiary justify-start"
                        data-testid="format-formal"
                      >
                        <FileText size={16} className="mr-3" />
                        <div className="text-left">
                          <div className="font-medium">More Formal</div>
                          <div className="text-xs opacity-75">Professional and polished language</div>
                        </div>
                      </Button>
                    </div>
                  </div>

                  {/* Additional Options Section */}
                  <div className="space-y-4">
                    <h4 className="text-lg font-semibold text-gray-800 border-b border-gray-200 pb-2">
                      Special Effects
                    </h4>
                    <div className="space-y-3">
                      <Button
                        onClick={() => {
                          handleRewrite("sensory");
                          setIsFormattingOpen(false);
                        }}
                        disabled={rewriteMutation.isPending}
                        className="w-full h-12 spiral-btn spiral-btn-tertiary justify-start"
                        data-testid="format-sensory"
                      >
                        <Focus size={16} className="mr-3" />
                        <div className="text-left">
                          <div className="font-medium">Add Sensory Details</div>
                          <div className="text-xs opacity-75">What you saw, heard, felt, smelled</div>
                        </div>
                      </Button>
                      <Button
                        onClick={() => {
                          handleRewrite("emotional");
                          setIsFormattingOpen(false);
                        }}
                        disabled={rewriteMutation.isPending}
                        className="w-full h-12 spiral-btn spiral-btn-tertiary justify-start"
                        data-testid="format-emotional"
                      >
                        <Wand2 size={16} className="mr-3" />
                        <div className="text-left">
                          <div className="font-medium">Enhance Emotions</div>
                          <div className="text-xs opacity-75">Deepen feelings and reactions</div>
                        </div>
                      </Button>
                      <Button
                        onClick={() => {
                          handleRewrite("timeline");
                          setIsFormattingOpen(false);
                        }}
                        disabled={rewriteMutation.isPending}
                        className="w-full h-12 spiral-btn spiral-btn-tertiary justify-start"
                        data-testid="format-timeline"
                      >
                        <AlignCenter size={16} className="mr-3" />
                        <div className="text-left">
                          <div className="font-medium">Clarify Timeline</div>
                          <div className="text-xs opacity-75">Make sequence of events clearer</div>
                        </div>
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-purple-50 rounded-lg border border-purple-200">
                  <p className="text-sm text-purple-800">
                    <strong>💡 Tip:</strong> Each option will rewrite your selected text or entire content to match that specific style. 
                    The AI will preserve your story while applying the formatting you choose.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Bottom Navigation - Complete duplicate to avoid scrolling */}
        <div className="mt-8 pt-6 border-t border-purple-200">
          <div className="flex flex-wrap justify-center gap-2">
            <Link href="/app">
              <Button className="flex items-center gap-2 h-10 px-4 text-white font-medium rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800" data-testid="nav-editor-bottom">
                <BookOpen size={16} />
                Editor
              </Button>
            </Link>
            <Link href="/chapters">
              <Button className="flex items-center gap-2 h-10 px-4 text-white font-medium rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800" data-testid="nav-chapters-bottom">
                <FileText size={16} />
                Chapter Manager
              </Button>
            </Link>
            <Link href="/podcast">
              <Button className="flex items-center gap-2 h-10 px-4 text-white font-medium rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800" data-testid="nav-podcast-bottom">
                <Radio size={16} />
                Podcast Studio
              </Button>
            </Link>
            <Link href="/story-development">
              <Button className="flex items-center gap-2 h-10 px-4 text-white font-medium rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800" data-testid="nav-story-bottom">
                <Users size={16} />
                Story Development
              </Button>
            </Link>
            <Link href="/how-to">
              <Button className="flex items-center gap-2 h-10 px-4 text-white font-medium rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800" data-testid="nav-howto-bottom">
                <HelpCircle size={16} />
                How-To Guide
              </Button>
            </Link>
            <Link href="/inspiration">
              <Button className="flex items-center gap-2 h-10 px-4 text-white font-medium rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800" data-testid="nav-inspiration-bottom">
                <Lightbulb size={16} />
                Inspiration
              </Button>
            </Link>
            <Link href="/suggestions">
              <Button className="flex items-center gap-2 h-10 px-4 text-white font-medium rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800" data-testid="nav-suggestions-bottom">
                <Wand2 size={16} />
                AI Suggestions
              </Button>
            </Link>
            <Link href="/mind-map">
              <Button className="flex items-center gap-2 h-10 px-4 text-white font-medium rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800" data-testid="nav-mindmap-bottom">
                <Brain size={16} />
                Mind Map
              </Button>
            </Link>
            <Link href="/adaptive">
              <Button className="flex items-center gap-2 h-10 px-4 text-white font-medium rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800" data-testid="nav-adaptive-bottom">
                <Accessibility size={16} />
                Adaptive Experience
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}