'use client';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Image from '@tiptap/extension-image';
import Link from '@tiptap/extension-link';
import Placeholder from '@tiptap/extension-placeholder';
import Youtube from '@tiptap/extension-youtube';
import { useEffect } from 'react';

type Props = {
  initialHtml: string;
  onChange: (html: string, json: unknown, text: string) => void;
  dir?: 'ltr' | 'rtl';
  onPickImage?: () => Promise<{ url: string; alt: string } | null>;
};

export function RichTextEditor({ initialHtml, onChange, dir = 'ltr', onPickImage }: Props) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({ heading: { levels: [2, 3, 4] }, link: false }),
      Link.configure({ openOnClick: false, autolink: true, defaultProtocol: 'https', HTMLAttributes: { rel: 'noopener' } }),
      Image.configure({ inline: false, allowBase64: false }),
      Youtube.configure({ nocookie: true, width: 640, height: 360 }),
      Placeholder.configure({ placeholder: 'Write the story. Use headings every 250–400 words; link sources inline.' }),
    ],
    content: initialHtml,
    editorProps: { attributes: { class: 'editor-content prose min-h-[28rem] focus:outline-none', dir } },
    onUpdate: ({ editor }) => onChange(editor.getHTML(), editor.getJSON(), editor.getText()),
  });

  useEffect(() => {
    if (!editor) return;
    editor.setOptions({ editorProps: { attributes: { class: 'editor-content prose min-h-[28rem] focus:outline-none', dir } } });
  }, [dir, editor]);

  if (!editor) return <div className="min-h-[28rem] border border-rule" />;

  const b = (active: boolean) => `px-2 py-1 text-xs font-semibold ${active ? 'bg-ink text-paper' : 'hover:bg-paper-deep'}`;
  const setLink = () => {
    const prev = editor.getAttributes('link').href as string | undefined;
    const url = window.prompt('Link URL', prev ?? 'https://');
    if (url === null) return;
    if (url === '') editor.chain().focus().extendMarkRange('link').unsetLink().run();
    else editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
  };
  const addImage = async () => {
    if (!onPickImage) return;
    const picked = await onPickImage();
    if (picked) editor.chain().focus().setImage({ src: picked.url, alt: picked.alt }).run();
  };
  const addVideo = () => {
    const url = window.prompt('YouTube URL');
    if (url) editor.commands.setYoutubeVideo({ src: url });
  };

  return (
    <div className="border border-rule">
      <div className="flex flex-wrap gap-1 border-b border-rule bg-surface p-1" role="toolbar" aria-label="Formatting">
        <button type="button" className={b(editor.isActive('heading', { level: 2 }))} onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}>H2</button>
        <button type="button" className={b(editor.isActive('heading', { level: 3 }))} onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}>H3</button>
        <button type="button" className={b(editor.isActive('bold'))} onClick={() => editor.chain().focus().toggleBold().run()}><strong>B</strong></button>
        <button type="button" className={b(editor.isActive('italic'))} onClick={() => editor.chain().focus().toggleItalic().run()}><em>I</em></button>
        <button type="button" className={b(editor.isActive('blockquote'))} onClick={() => editor.chain().focus().toggleBlockquote().run()}>Quote</button>
        <button type="button" className={b(editor.isActive('bulletList'))} onClick={() => editor.chain().focus().toggleBulletList().run()}>• List</button>
        <button type="button" className={b(editor.isActive('orderedList'))} onClick={() => editor.chain().focus().toggleOrderedList().run()}>1. List</button>
        <button type="button" className={b(editor.isActive('link'))} onClick={setLink}>Link</button>
        <button type="button" className={b(false)} onClick={() => editor.chain().focus().setHorizontalRule().run()}>Rule</button>
        {onPickImage ? <button type="button" className={b(false)} onClick={addImage}>Image</button> : null}
        <button type="button" className={b(false)} onClick={addVideo}>Video</button>
        <span className="ms-auto self-center pe-2 text-meta text-muted">{editor.storage.characterCount ? '' : `${editor.getText().split(/\s+/).filter(Boolean).length} words`}</span>
      </div>
      <div className="p-4">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}
