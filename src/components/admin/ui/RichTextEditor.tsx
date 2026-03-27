"use client";

import { useEffect } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import {
  Bold,
  Heading1,
  Heading2,
  Italic,
  List,
  ListOrdered,
  Quote,
  Undo2,
  Redo2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  minHeight?: number;
}

export function RichTextEditor({
  value,
  onChange,
  placeholder = "Write something useful...",
  minHeight = 280,
}: RichTextEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({
        placeholder,
      }),
    ],
    content: value || "",
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class: "prose prose-invert max-w-none text-sm focus:outline-none",
      },
    },
    onUpdate: ({ editor: nextEditor }) => {
      onChange(nextEditor.getHTML());
    },
  });

  useEffect(() => {
    if (!editor) return;
    if (editor.getHTML() !== (value || "")) {
      editor.commands.setContent(value || "", { emitUpdate: false });
    }
  }, [editor, value]);

  if (!editor) {
    return null;
  }

  const toolbarButtons = [
    {
      icon: Bold,
      active: editor.isActive("bold"),
      onClick: () => editor.chain().focus().toggleBold().run(),
      label: "Bold",
    },
    {
      icon: Italic,
      active: editor.isActive("italic"),
      onClick: () => editor.chain().focus().toggleItalic().run(),
      label: "Italic",
    },
    {
      icon: Heading1,
      active: editor.isActive("heading", { level: 1 }),
      onClick: () => editor.chain().focus().toggleHeading({ level: 1 }).run(),
      label: "Heading 1",
    },
    {
      icon: Heading2,
      active: editor.isActive("heading", { level: 2 }),
      onClick: () => editor.chain().focus().toggleHeading({ level: 2 }).run(),
      label: "Heading 2",
    },
    {
      icon: List,
      active: editor.isActive("bulletList"),
      onClick: () => editor.chain().focus().toggleBulletList().run(),
      label: "Bulleted list",
    },
    {
      icon: ListOrdered,
      active: editor.isActive("orderedList"),
      onClick: () => editor.chain().focus().toggleOrderedList().run(),
      label: "Ordered list",
    },
    {
      icon: Quote,
      active: editor.isActive("blockquote"),
      onClick: () => editor.chain().focus().toggleBlockquote().run(),
      label: "Quote",
    },
  ];

  return (
    <div className="admin-richtext overflow-hidden rounded-[24px] border border-[var(--admin-border-subtle)] bg-[var(--admin-bg)]">
      <div className="flex flex-wrap items-center gap-1 border-b border-[var(--admin-border-subtle)] px-3 py-2">
        {toolbarButtons.map((button) => (
          <Button
            key={button.label}
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={button.onClick}
            className={cn(
              "text-[var(--admin-text-secondary)] hover:bg-white/5 hover:text-white",
              button.active && "bg-white/10 text-white",
            )}
          >
            <button.icon className="h-4 w-4" />
          </Button>
        ))}
        <div className="mx-1 h-5 w-px bg-[var(--admin-border)]" />
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          onClick={() => editor.chain().focus().undo().run()}
          className="text-[var(--admin-text-secondary)] hover:bg-white/5 hover:text-white"
        >
          <Undo2 className="h-4 w-4" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          onClick={() => editor.chain().focus().redo().run()}
          className="text-[var(--admin-text-secondary)] hover:bg-white/5 hover:text-white"
        >
          <Redo2 className="h-4 w-4" />
        </Button>
      </div>
      <div className="px-4 py-4" style={{ minHeight }}>
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}
