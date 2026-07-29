"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import MathExtension from "@aarkue/tiptap-math-extension";
import "katex/dist/katex.min.css";
import { Toggle } from "@/components/ui/toggle";
import { Bold, Italic, Strikethrough, Image as ImageIcon, Calculator } from "lucide-react";
import { useCallback, useRef } from "react";
import { createClient } from "@/lib/supabase/client";

interface RichTextEditorProps {
  content: string;
  onChange: (content: string) => void;
  placeholder?: string;
}

const MenuBar = ({ editor }: { editor: any }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const addImage = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      alert("Image size should be less than 2MB");
      return;
    }

    const supabase = createClient();
    const fileExt = file.name.split('.').pop();
    const fileName = `${Math.random()}.${fileExt}`;
    const filePath = `cards/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('card-images')
      .upload(filePath, file);

    if (uploadError) {
      alert("Error uploading image");
      return;
    }

    const { data } = supabase.storage
      .from('card-images')
      .getPublicUrl(filePath);

    if (data?.publicUrl) {
      editor.chain().focus().setImage({ src: data.publicUrl }).run();
    }
  }, [editor]);

  if (!editor) {
    return null;
  }

  return (
    <div className="border-b border-border/80 p-2 flex flex-wrap gap-1 bg-popover">
      <Toggle
        size="sm"
        pressed={editor.isActive("bold")}
        onPressedChange={() => editor.chain().focus().toggleBold().run()}
      >
        <Bold className="h-4 w-4" />
      </Toggle>
      <Toggle
        size="sm"
        pressed={editor.isActive("italic")}
        onPressedChange={() => editor.chain().focus().toggleItalic().run()}
      >
        <Italic className="h-4 w-4" />
      </Toggle>
      <Toggle
        size="sm"
        pressed={editor.isActive("strike")}
        onPressedChange={() => editor.chain().focus().toggleStrike().run()}
      >
        <Strikethrough className="h-4 w-4" />
      </Toggle>
      
      <div className="w-px h-6 bg-border mx-1 self-center" />
      
      <input 
        type="file" 
        accept="image/*" 
        className="hidden" 
        ref={fileInputRef}
        onChange={addImage}
      />
      <Toggle
        size="sm"
        pressed={false}
        onPressedChange={() => fileInputRef.current?.click()}
      >
        <ImageIcon className="h-4 w-4" />
      </Toggle>
      
      <Toggle
        size="sm"
        pressed={editor.isActive("math")}
        onPressedChange={() => editor.chain().focus().insertContent('$$$$').run()}
        title="Insert Math Formula"
      >
        <Calculator className="h-4 w-4" />
      </Toggle>
    </div>
  );
};

export function RichTextEditor({ content, onChange, placeholder }: RichTextEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Image,
      MathExtension.configure({
        evaluation: false,
      }),
    ],
    content,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class: "prose prose-sm dark:prose-invert max-w-none focus:outline-none min-h-[120px] p-4",
        placeholder: placeholder || "Type here...",
      },
    },
  });

  return (
    <div className="border border-border/80 rounded-lg overflow-hidden bg-popover">
      <MenuBar editor={editor} />
      <EditorContent editor={editor} />
    </div>
  );
}
