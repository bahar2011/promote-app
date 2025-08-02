import React, { useState } from 'react';
import { searchCompaniesAndGenerateEmails } from '../services/openaiService';

const BewerbenForm = () => {
  const [jobTitle, setJobTitle] = useState('');
  const [location, setLocation] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResults([]);
    try {
      const companies = await searchCompaniesAndGenerateEmails(jobTitle, location);
      setResults(companies);
      if (!companies || companies.length === 0) {
        setError('Keine Unternehmen gefunden oder Antwort unverständlich.');
      }
    } catch (err) {
      setError('Fehler bei der Suche. Bitte versuche es erneut.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 500, margin: '2rem auto', padding: '2rem', background: '#f7fafd', borderRadius: 8 }}>
      <h2>Bewerben – Startup/Unternehmen finden</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <label>
          Jobtitel:
          <input type="text" value={jobTitle} onChange={e => setJobTitle(e.target.value)} required style={{ width: '100%', padding: 8, marginTop: 4 }} />
        </label>
        <label>
          Ort:
          <input type="text" value={location} onChange={e => setLocation(e.target.value)} required style={{ width: '100%', padding: 8, marginTop: 4 }} />
        </label>
        <button type="submit" disabled={loading} style={{ padding: 10, background: '#357ab8', color: 'white', border: 'none', borderRadius: 4, fontWeight: 600 }}>
          {loading ? 'Suche...' : 'Search'}
        </button>
      </form>
      {error && <div style={{ color: 'red', marginTop: 16 }}>{error}</div>}
      {results.length > 0 && (
        <div style={{ marginTop: 32 }}>
          <h3>Gefundene Unternehmen:</h3>
          {results.map((r, idx) => (
            <div key={idx} style={{ background: '#fff', borderRadius: 6, boxShadow: '0 1px 4px #0001', padding: 16, marginBottom: 18 }}>
              <div><b>Name:</b> {r.name}</div>
              <div><b>Email:</b> {r.email}</div>
              <div style={{ marginTop: 8 }}><b>Vorschlag für Bewerbungs-Email:</b>
                <pre
                  style={{
                    background: '#f0f4fa',
                    padding: 10,
                    borderRadius: 4,
                    marginTop: 4,
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-word',
                    maxHeight: 300,
                    overflow: 'auto'
                  }}
                >
                  {r.emailContent}
                </pre>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BewerbenForm;
