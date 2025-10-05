import styles from './SelectInputs.module.css'


type Option = {
  label: string
  value: string
}

type InputProps = {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: Option[]
};

const SelectInputs = ({
  label,
  name,
  value,
  onChange,
  options,
}: InputProps) => {
  return (
    <div className={styles.label}>
      <label htmlFor={name} className={styles.labels}>
        {label}:
        <select
          id={name}
          name={name}
          className={styles.inputField}
          value={value}
          onChange={onChange}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
};

export default SelectInputs;
