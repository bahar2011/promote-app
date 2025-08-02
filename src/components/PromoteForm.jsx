import { useState } from 'react';
import styles from '../PromoteForm.module.css';
import UrlInput from './UrlInput';
import SubmitButton from './SubmitButton';
import { generateEmailWithGemini } from '../services/openaiService';

export default function PromoteForm() {
  const [userUrl, setUserUrl] = useState('');
  const [targetUrl, setTargetUrl] = useState('');
  const [emailTitle, setEmailTitle] = useState('');
  const [emailBody, setEmailBody] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setEmailTitle('');
    setEmailBody('');

    try {
      const result = await generateEmailWithGemini(userUrl, targetUrl);
      setEmailTitle(result.title);
      setEmailBody(result.body);
    } catch (err) {
      setEmailTitle('');
      setEmailBody('Fehler bei der Generierung. Bitte später erneut versuchen.');
    }

    setLoading(false);
  };

  return (
    <form id="services" onSubmit={handleSubmit} className={styles.form}>
      <h2 className={styles.title}>Ihr Produkt bewerben</h2>
      <UrlInput
        label="Ihre Website-URL:"
        value={userUrl}
        onChange={(e) => setUserUrl(e.target.value)}
      />
      <UrlInput
        label="Zielseiten-URL:"
        value={targetUrl}
        onChange={(e) => setTargetUrl(e.target.value)}
      />
      <SubmitButton loading={loading} />
      <label className={styles.label}>
        E-Mail Titel:
        <input
          type="text"
          value={emailTitle}
          onChange={(e) => setEmailTitle(e.target.value)}
          className={styles.input}
        />
      </label>
      <label className={styles.label}>
        E-Mail Inhalt:
        <textarea
          value={emailBody}
          onChange={(e) => setEmailBody(e.target.value)}
          className={styles.textarea}
          rows={8}
        />
      </label>
    </form>
  );
}
