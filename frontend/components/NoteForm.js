import { useState } from "react";

export default function NoteForm({ addNote }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  return (
    <>
      <input onChange={(e) => setTitle(e.target.value)} />
      <textarea onChange={(e) => setContent(e.target.value)} />
      <button onClick={() => addNote(title, content)}>Add</button>
    </>
  );
}