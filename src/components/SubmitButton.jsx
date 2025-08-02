import styles from '../PromoteForm.module.css';

export default function SubmitButton({ loading }) {
  return (
    <button className={styles.button} type="submit" disabled={loading}>
      {loading ? 'Generating...' : 'Generate Ad Email'}
    </button>
  );
}
