export default function NoteList({ notes, onEdit, onDelete }) {
  return (
    <ul className="mt-4 space-y-2">
  {notes.map((note) => (
    <li
  key={note.id}
  className="flex justify-between items-center bg-gradient-to-r from-purple-100 via-pink-100 to-blue-100 
             p-3 rounded-lg shadow-sm hover:shadow-md transition-transform hover:-translate-y-1"
>
  <span className="font-medium text-gray-800">{note.text}</span>
  <div className="flex gap-3">
    <button
      onClick={() => onEdit(note)}
      className="text-yellow-600 font-semibold hover:scale-105 transition"
    >
      ✏️ Edit
    </button>
    <button
      onClick={() => onDelete(note.id)}
      className="text-red-600 font-semibold hover:scale-105 transition"
    >
      🗑️ Hapus
    </button>
  </div>
</li>
  ))}
</ul>
  );
}
