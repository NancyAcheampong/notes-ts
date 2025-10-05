import { useState } from "react";
import NoteForm from "./components/noteForm/NoteForm";
import NoteList from "./components/noteList/NoteList";
import type { Note } from "./components/noteForm/NoteForm";
import styles from "./App.module.css";

const App = () => {

  const [notes, setNotes] = useState<Note[]>(() => {
    const notes = JSON.parse(localStorage.getItem("notes") || "[]");
    return notes || [];
  });

  // useEffect(() => {
  //   localStorage.setItem("notes", JSON.stringify(notes));
    
 
  //  }, [notes]);

  const deleteNote = (id: Note["id"]) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this note?");
  
    if (confirmDelete) {
      const updatedNotes = notes.filter((note) => note.id !== id);
      setNotes(updatedNotes);
      // delete note from local storage
      localStorage.setItem("notes", JSON.stringify(updatedNotes));
    }
  }

  

  return ( 
    <div className={styles.appContainer}>
      <h2 className={styles.appTitle}>Notes App</h2>
      <NoteForm notes={notes} setNotes={setNotes} />
      <NoteList notes={notes} deleteNote={deleteNote} />
    </div>
   );
}
 
export default App;