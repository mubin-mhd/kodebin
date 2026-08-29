import "@blocknote/core/fonts/inter.css";
import "@blocknote/mantine/style.css";

import { useEffect } from "react";
import type { Block, PartialBlock } from "@blocknote/core";
import { BlockNoteView } from "@blocknote/mantine";
import { useCreateBlockNote } from "@blocknote/react";

type BlockNoteEditorProps = {
  /** Blocks to seed the editor with (e.g. a section's stored contentJson). */
  initialContent?: PartialBlock[];
  editable?: boolean;
  /** Fires with the full document on every edit — lift this into parent state. */
  onChange?: (document: Block[]) => void;
  className?: string;
};

/**
 * Thin wrapper around BlockNote. Heavy — only import from admin/interactive
 * surfaces, never from the public reader (which renders server HTML instead).
 */
export function BlockNoteEditor({
  initialContent,
  editable = true,
  onChange,
  className,
}: BlockNoteEditorProps) {
  const editor = useCreateBlockNote({
    // useCreateBlockNote rejects an empty array, so pass undefined instead.
    initialContent:
      initialContent && initialContent.length > 0 ? initialContent : undefined,
  });

  // Emit the initial document once so parents have a payload even before edits.
  useEffect(() => {
    onChange?.(editor.document);
    // Run only when the editor instance changes.
  }, [editor, onChange]);

  return (
    <BlockNoteView
      editor={editor}
      editable={editable}
      theme="dark"
      onChange={() => onChange?.(editor.document)}
      className={className}
    />
  );
}
