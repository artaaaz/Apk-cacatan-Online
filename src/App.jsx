import { useState, useEffect, useTransition } from "react";

/*use state bikin dan simpen state trus ada useEffect yang jalanin efek samping misalnya kita simpen ke localstorage
abis tuha da useTransition buat nandain prosesnya ke submit supaya kaga bikin inputnya jadi berat */


export default function App() {
  //  useLocalStorage hook
  function useLocalStorage(key, initialValue) {
    const [value, setValue] = useState(() => {
      try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : initialValue;
      } catch {
        return initialValue;
      }
    });

    useEffect(() => {
      localStorage.setItem(key, JSON.stringify(value));
    }, [key, value]);

    return [value, setValue];
  }

  /*setiap kali nilainya berubah dia langsung ke simpen lagi di local storage
  semisal ada const [login, setLogin] = useLocalStorage(){
  };
  nah code itu itu tuh bakal kesimpen setiap kali nilainya berubah dengan key nya itu login */


  //  useFetch hook
  function useFetch(url, options = {}) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    async function fetchData(body = null) {
      setLoading(true);
      try {
        const res = await fetch(url, {
          ...options,
          body: body ? JSON.stringify(body) : null,
          headers: {
            "Content-Type": "application/json",
            ...(options.headers || {}),
          },
        });
        const json = await res.json();
        setData(json);
        setError(null);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    }

    return { data, loading, error, fetchData };
  }

  /* nah di code ini ada name variable yaitu ada data loading eror sama fetchData
  kalo ada loading brrti dia lagi lagi ngirim data cumn outputnya itu true
  abis tuh ada data yang hasil responsenya itu dari server
  eror kalo ada eror
  fetchData dipanggil buat ngirim data
  */


  //  NoteForm component
  function NoteForm({ onSubmit, editingNote }) {
    const [text, setText] = useState(editingNote ? editingNote.text : "");
    const [isPending, startTransition] = useTransition();

    const handleSubmit = (e) => {
      e.preventDefault();
      if (!text.trim()) return;

      startTransition(() => {   //bikin tombol berubah jadi"..."" pas submit
        onSubmit(text);
        setText("...");
      });
    };

    useEffect(() => {
      setText(editingNote ? editingNote.text : "");
    }, [editingNote]);

    return (
      <form onSubmit={handleSubmit} className="flex gap-2 mt-4">
        <input
          className="border rounded px-3 py-2 flex-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Tulis catatan..."
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
          disabled={isPending}
        >
          {isPending ? "Loading..." : editingNote ? "Update" : "Tambah"}
        </button>
      </form>
    );
  }

  //  NoteList component
  function NoteList({ notes, onEdit, onDelete }) {
    return (
      <ul className="mt-4 space-y-2">
        {notes.map((note) => (
          <li
            key={note.id}
            className="flex justify-between items-center bg-gray-100 p-3 rounded-lg shadow-sm"
          >
            <span>{note.text}</span>
            <div className="flex gap-2">
              <button
                onClick={() => onEdit(note)}
                className="text-yellow-600 hover:underline"
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(note.id)}
                className="text-red-600 hover:underline"
              >
                Hapus
              </button>
            </div>
          </li>
        ))}
      </ul>
    );
  }

  //  Main App logic
  const [notes, setNotes] = useLocalStorage("notes", []);
  const [editingNote, setEditingNote] = useState(null);
  const { fetchData, loading } = useFetch(
    "https://jsonplaceholder.typicode.com/posts"
  );

  const addNote = async (text) => {
    if (editingNote) {
      // Edit mode
      const updatedNotes = notes.map((n) =>
        n.id === editingNote.id ? { ...n, text } : n
      );
      setNotes(updatedNotes);
      setEditingNote(null);
    } else {
      // Tambah mode
      const newNote = { id: Date.now(), text };
      setNotes([...notes, newNote]);
    }
    // Sync ke API
    await fetchData({ text });
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };
   return (
  <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center">
    <div className="w-full max-w-md mx-auto p-6 bg-white rounded-2xl shadow-xl border border-gray-100">
      <h1 className="text-3xl font-extrabold text-center text-purple-700 mb-4 drop-shadow">
        📒 Aplikasi Catatan
      </h1>

      <NoteForm onSubmit={addNote} editingNote={editingNote} />

      {loading && (
        <p className="text-sm text-blue-600 mt-2 animate-pulse text-center">
          ⏳ Syncing ke server...
        </p>
      )}

      <NoteList
        notes={notes}
        onEdit={(note) => setEditingNote(note)}
        onDelete={deleteNote}
      />
    </div>
  </div>
  );
}
