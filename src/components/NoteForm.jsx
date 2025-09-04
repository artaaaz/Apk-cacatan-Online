import { useState, useTransition } from "react";

export default function NoteForm({ onSubmit, editingNote }) {
  const [text, setText] = useState(editingNote ? editingNote.text : "");
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    startTransition(() => {
      onSubmit(text);
      setText("");
    });
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mt-4">
  <input
  className="border rounded-xl px-3 py-2 flex-1 shadow-sm focus:outline-none 
             focus:ring-2 focus:ring-purple-400 bg-purple-50 text-gray-800"
  value={text}
  onChange={(e) => setText(e.target.value)}
  placeholder="✍️ Tulis catatan..."
/>
<button
  type="submit"
  className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-5 py-2 rounded-xl 
             shadow hover:opacity-90 transition disabled:opacity-60"
  disabled={isPending}
>
  {isPending ? "⏳ Loading..." : editingNote ? "🔄 Update" : "➕ Tambah"}
</button>
</form>
  );
}
