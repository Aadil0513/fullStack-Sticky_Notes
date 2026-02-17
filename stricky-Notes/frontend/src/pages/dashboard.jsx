import React, { useEffect, useState } from "react";
import axios from "axios";
import "./dashboard.css";

const Dashboard = () => {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");
  const [editId, setEditId] = useState(null);

  const token = localStorage.getItem("token");

  const fetchNotes = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/note/all-notes",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setNotes(res.data.notes || []);
    } catch (err) {
      console.error(err);
    }
  };

  const createOrEditNote = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await axios.put(
          `http://localhost:5000/api/note/edit-note/${editId}`,
          { title, note },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setEditId(null);
      } else {
        await axios.post(
          "http://localhost:5000/api/note/create-note",
          { title, note },
          { headers: { Authorization: `Bearer ${token}` } }
        );
      }
      setTitle("");
      setNote("");
      fetchNotes();
    } catch (err) {
      console.error(err);
    }
  };

  const deleteNote = async (id) => {
    await axios.delete(
      `http://localhost:5000/api/note/delete-note/${id}`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    fetchNotes();
  };

  const deleteAllNotes = async () => {
    await axios.delete(
      "http://localhost:5000/api/note/delete-all",
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    fetchNotes();
  };

  const startEdit = (n) => {
    setEditId(n._id);
    setTitle(n.title);
    setNote(n.note);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>📝 My Notes</h1>
        <button className="danger-btn" onClick={deleteAllNotes}>
          Delete All
        </button>
      </header>

      <form className="note-form" onSubmit={createOrEditNote}>
        <input
          type="text"
          placeholder="Note Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="Write your note..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
          required
        />

        <button className="primary-btn" type="submit">
          {editId ? "Update Note" : "Add Note"}
        </button>
      </form>

      <div className="notes-grid">
        {notes.map((n) => (
          <div className="note-card" key={n._id}>
            <h3>{n.title}</h3>
            <p>{n.note}</p>

            <div className="card-actions">
              <button className="edit-btn" onClick={() => startEdit(n)}>
                Edit
              </button>
              <button
                className="danger-btn"
                onClick={() => deleteNote(n._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
