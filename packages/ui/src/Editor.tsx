import React, { useRef, useEffect, useState } from "react";

interface EditorProps {
  content?: string;
  placeholder?: string;
  onChange?: (content: string) => void;
  onTextChange?: (text: string) => void;
}

export function Editor({ content = "", placeholder = "Start writing...", onChange, onTextChange }: EditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const [quill, setQuill] = useState<any>(null);

  useEffect(() => {
    const initQuill = async () => {
      if (editorRef.current && !quill) {
        // Dynamically import Quill
        const QuillModule = await import("quill");
        const Quill = QuillModule.default;
        
        const quillInstance = new Quill(editorRef.current, {
          theme: "snow",
          placeholder,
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
          const htmlContent = quillInstance.root.innerHTML;
          const textContent = quillInstance.getText();
          
          onChange?.(htmlContent);
          onTextChange?.(textContent);
        });

        // Set initial content if provided
        if (content) {
          quillInstance.root.innerHTML = content;
        }

        setQuill(quillInstance);
      }
    };

    initQuill();
  }, [quill]);

  // Update content when prop changes
  useEffect(() => {
    if (quill && content !== quill.root.innerHTML) {
      quill.root.innerHTML = content;
    }
  }, [content, quill]);

  return (
    <div className="h-full">
      <div ref={editorRef} className="h-full" />
    </div>
  );
}