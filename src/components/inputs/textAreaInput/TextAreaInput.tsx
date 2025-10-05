import styles from './TextAreaInput.module.css'

type TextAreaProps = {
  label: string,
  name: string,
  value: string,
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void,
  required: boolean
}


const TextAreaInput = ({label, name, value, onChange, required}: TextAreaProps) => {
    return (  <div className={styles.mb4}>
          <label htmlFor={name} className={styles.label}>
            {label}:
            <textarea
              id={name}
              name={name}
              className={styles.inputField}
              value={value}
              onChange= {onChange}
                required={required}
            ></textarea>
          </label>
        </div> );
}
 
export default TextAreaInput ;