import styles from '../PromoteForm.module.css';

export default function UrlInput({ label, value, onChange }) {
  return (
    <label className={styles.label}>
      {label}
      <input
        className={styles.input}
        type="url"
        value={value}
        onChange={onChange}
        required
      />
    </label>
  );
}
