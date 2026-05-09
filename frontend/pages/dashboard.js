import { useEffect, useState } from "react";
import NoteForm from "../components/NoteForm";

export default function Dashboard() {
  const [notes, setNotes] = useState([]);
  const [token, setToken] = useState(null);

  const fetchNotes = async (currentToken) => {
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/notes`,
        {
          headers: {
            Authorization: `Bearer ${currentToken}`,
          },
        }
      );

      const data = await res.json();
      setNotes(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedToken = localStorage.getItem("token");

      if (!storedToken) {
        window.location.href = "/login";
      } else {
        setToken(storedToken);
        fetchNotes(storedToken);
      }
    }
  }, []);

  const addNote = async (title, content) => {
    await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/notes`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ title, content }),
    });

    fetchNotes(token);
  };

  const deleteNote = async (id) => {
    await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/notes/${id}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    fetchNotes(token);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Dashboard</h1>

      <button onClick={handleLogout}>Logout</button>

      <NoteForm addNote={addNote} />

      {notes.map((note) => (
        <div
          key={note.id}
          style={{
            border: "1px solid gray",
            padding: "10px",
            marginTop: "10px",
          }}
        >
          <h3>{note.title}</h3>
          <p>{note.content}</p>

          <button onClick={() => deleteNote(note.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}