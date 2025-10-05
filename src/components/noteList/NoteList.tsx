import type { Note } from "../noteForm/NoteForm";
import styles from './NoteList.module.css'

type NoteListProps = {
  notes: Note[]
  deleteNote: (id: Note["id"]) => void,
}

const NoteList = ({ notes, deleteNote }: NoteListProps) => {
  if (notes.length === 0) {
    return <p className={styles.textMuted}>No Notes Yet.</p>;
  }
  return (
    <div className={styles.noteContainer}>
      {notes.map((note) => (
        <div
          key={note.id}
          className={styles.noteCard}
          style={{
            borderLeftColor:
              note.priority === "High"
                ? "red"
                : note.priority === "Medium"
                ? "orange"
                : "green",
          }}
        >
          <h3 className={styles.noteTitle}>{note.title}</h3>
          <p className={styles.noteDetail}>
            <strong>Category:</strong> {note.category}
          </p>
          <p className={styles.noteDetail}>
            <strong>Priority:</strong> {note.priority}
          </p>
          <p className={styles.noteDescription}>{note.description}</p>

          <button
            onClick={() => deleteNote(note.id)}
            className={styles.deleteButton}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};

export default NoteList;