import styles from "./TextInputs.module.css";

type TextInputProps = {
  label: string;
  name: string;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  required: boolean;
};

const TextInputs = ({
  label,
  name,
  value,
  onChange,
  required,
}: TextInputProps) => {


  return (
    <div className={styles.mb4}>
      <label htmlFor={name} className={styles.label}>
        {label}:
        <input
          type="text"
          id="title"
          name={name}
          className={styles.inputField}
          value={value}
          onChange={onChange}
          required={required}
        />
      </label>
    </div>
  );
};

export default TextInputs;
