export async function generateEmailWithGemini(userUrl, targetUrl) {
  const API_KEY = process.env.REACT_APP_GEMINI_API_KEY;
  
  // Demo-Modus wenn kein gültiger API-Key vorhanden
  if (!API_KEY || API_KEY === 'demo_key_please_replace' || API_KEY === 'your_gemini_api_key_here') {
    return {
      title: "🎯 Kooperationsanfrage - Gemeinsam erfolgreich sein!",
      body: `Sehr geehrte Damen und Herren,

ich habe Ihre Website ${targetUrl} besucht und bin von Ihrem Angebot sehr beeindruckt. 

Gerne möchte ich Ihnen eine Kooperationsmöglichkeit mit meiner Website ${userUrl} vorschlagen. Ich denke, dass unsere Services sich perfekt ergänzen und wir gemeinsam einen Mehrwert für unsere Kunden schaffen können.

Wären Sie interessiert an einem Austausch über mögliche Kooperationsformen? Ich würde mich sehr über eine Antwort freuen.

Mit freundlichen Grüßen
Ihr Name

---
⚠️ DEMO-MODUS: Für echte AI-generierte E-Mails benötigen Sie einen Google Gemini API-Key.
Holen Sie sich einen kostenlosen Key auf: https://makersuite.google.com/app/apikey`
    };
  }

  const prompt = `
Die Zielseite ist: ${targetUrl}
Die Produktseite des Nutzers ist: ${userUrl}

Schreibe eine professionelle Werbe-E-Mail für eine Kooperationsanfrage. Gib das Ergebnis im folgenden Format zurück:
Titel: <E-Mail-Titel>
Body: <E-Mail-Text>
`;

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
        }),
      }
    );

    const data = await res.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || 'Keine Antwort erhalten.';

    // Titel und Body extrahieren
    const titleMatch = text.match(/Titel:\s*(.*)/i);
    const bodyMatch = text.match(/Body:\s*([\s\S]*)/i);
    return {
      title: titleMatch ? titleMatch[1].trim() : '',
      body: bodyMatch ? bodyMatch[1].trim() : text,
    };
  } catch (error) {
    return {
      title: "❌ Fehler bei der AI-Generierung",
      body: `Es gab einen Fehler bei der Verbindung zur Gemini API: ${error.message}
      
Bitte überprüfen Sie:
1. Haben Sie einen gültigen API-Key in der .env Datei?
2. Ist Ihr API-Key korrekt konfiguriert?
3. Haben Sie Internetverbindung?

Demo-E-Mail:
Sehr geehrte Damen und Herren,
ich möchte Ihnen eine Kooperationsmöglichkeit zwischen ${userUrl} und ${targetUrl} vorschlagen.
Mit freundlichen Grüßen`
    };
  }
}

export async function searchCompaniesAndGenerateEmails(jobTitle, location) {
  const API_KEY = process.env.REACT_APP_GEMINI_API_KEY;

  // Demo-Modus
  if (!API_KEY || API_KEY === 'demo_key_please_replace' || API_KEY === 'your_gemini_api_key_here') {
    return [
      {
        name: "TechStart GmbH",
        email: "bewerbung@techstart.de", 
        emailContent: `Betreff: Bewerbung als ${jobTitle} in ${location}

Sehr geehrte Damen und Herren,

mit großem Interesse habe ich von der Stelle als ${jobTitle} in Ihrem Unternehmen erfahren. Als innovatives Startup in ${location} entsprechen Sie genau meinen beruflichen Vorstellungen.

Gerne möchte ich mich bei Ihnen als ${jobTitle} bewerben und freue mich auf ein persönliches Gespräch.

Mit freundlichen Grüßen
[Ihr Name]

---
⚠️ DEMO: Für echte Suchergebnisse API-Key erforderlich`
      },
      {
        name: "Innovation Labs",
        email: "hr@innovation-labs.com",
        emailContent: `Betreff: Initiativbewerbung ${jobTitle} - ${location}

Hallo Team Innovation Labs,

ich bin auf der Suche nach einer spannenden Position als ${jobTitle} in ${location} und würde gerne Teil Ihres Teams werden.

Ihre Arbeit im Bereich Innovation begeistert mich sehr. Gerne stelle ich Ihnen meine Qualifikationen in einem persönlichen Gespräch vor.

Beste Grüße
[Ihr Name]`
      }
    ];
  }

  const prompt = `
Gib mir ein JSON-Array mit alle Startups oder kleinen Unternehmen in ${location}, die für die Position "${jobTitle}" relevant sind. 
Jedes Element soll folgendes enthalten: 
- name: Name des Unternehmens
- email: Bewerbungs-Email-Adresse (falls nicht bekannt, schätze eine typische Bewerbungsadresse)
- emailContent: Vorschlag für eine Bewerbungs-Email an dieses Unternehmen für die Position ${jobTitle} in ${location} (auf Deutsch)

Gib ausschließlich das JSON-Array zurück, ohne weitere Erklärungen oder Text.
`;

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
        }),
      }
    );

    const data = await res.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '[]';

    // Robustere JSON-Extraktion
    let companies = [];
    try {
      // Versuche, das JSON-Array mit Regex zu extrahieren
      const jsonMatch = text.match(/\[.*\]/s);
      if (jsonMatch) {
        companies = JSON.parse(jsonMatch[0]);
      } else {
        companies = JSON.parse(text); // fallback
      }
      return companies;
    } catch (e) {
      // Debug-Ausgabe
      console.error('Gemini API Antwort (Parsing-Fehler):', text);
      return [];
    }
  } catch (error) {
    console.error('API Fehler:', error);
    return [];
  }
}
