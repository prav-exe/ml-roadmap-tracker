import { useState, useEffect } from 'react';
import { StickyNote } from 'lucide-react';

export default function NoteBox({ id, getNote, saveNote }) {
  const [text, setText] = useState('');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setText(getNote(id));
  }, [id, getNote]);

  const handleSave = () => {
    saveNote(id, text);
  };

  return (
    <div className="mt-2">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1 text-xs text-gray-400 hover:text-indigo-500 transition-colors"
      >
        <StickyNote size={12} />
        {open ? 'Hide Notes' : 'Notes'}
      </button>
      {open && (
        <div className="mt-2">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            onBlur={handleSave}
            placeholder="Add your notes here..."
            className="w-full h-20 text-sm p-2 border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400"
          />
        </div>
      )}
    </div>
  );
}
