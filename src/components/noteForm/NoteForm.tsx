import { useState } from "react";
import TextInputs from "../inputs/textInputs/TextInputs";
import SelectInputs from "../inputs/selectInputs/SelectInputs";
import TextAreaInput from "../inputs/textAreaInput/TextAreaInput";
import styles from "./NoteForm.module.css";

export type Note = {
  id: number;
  title: string;
  priority: "High" | "Medium" | "Low";
  category: "Work" | "Personal" | "Others";
  description: string;
};

type NoteFormProps = {
  notes: Note[];
  setNotes: React.Dispatch<React.SetStateAction<Note[]>>;
};

const NoteForm = ({ notes, setNotes }: NoteFormProps) => {
  const [formData, setFormData] = useState<Omit<Note, "id">>({
    title: "",
    priority: "Medium",
    category: "Personal",
    description: "",
  });

  const [isFormVisible, setIsFormVisible] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title || !formData.description) {
      alert("Please fill in all fields");
      return;
    }

    const newNote: Note = {
      id: Date.now(),
      ...formData,
    };

    const storedNotes = JSON.parse(
      localStorage.getItem("notes") || "[]"
    ) as Note[];
    const updatedStoredNotes = [newNote, ...storedNotes];
    localStorage.setItem("notes", JSON.stringify(updatedStoredNotes));

    setNotes([newNote, ...notes]);
    setFormData({
      title: "",
      priority: "Medium",
      category: "Work",
      description: "",
    });
  };

  return (
    <>
      <button
        onClick={() => setIsFormVisible(!isFormVisible)}
        className={styles.btn}
      >
        {isFormVisible ? "Hide Form" : "Add New Note"}
      </button>

      {isFormVisible && (
        <form onSubmit={handleSubmit}>
          <TextInputs
            label="Title"
            name="title"
            value={formData.title}
            onChange={(event) => handleChange(event)}
            required
          />
          <SelectInputs
            label="Priority"
            name="priority"
            value={formData.priority}
            onChange={(event) => handleChange(event)}
            options={[
              { value: "High", label: "High" },
              { value: "Medium", label: "Medium" },
              { value: "Low", label: "Low" },
            ]}
          />
          <SelectInputs
            label="Category"
            name="category"
            value={formData.category}
            onChange={(event) => handleChange(event)}
            options={[
              { value: "Work", label: "Work" },
              { value: "Personal", label: "Personal" },
              { value: "Others", label: "Others" },
            ]}
          />
          <TextAreaInput
            label="Description"
            name="description"
            value={formData.description}
            onChange={(event) => handleChange(event)}
            required
          />

          <button
            type="submit"
            className={styles.submitBtn}
          >
            Add Note
          </button>
        </form>
      )}
    </>
  );
};

export default NoteForm;
