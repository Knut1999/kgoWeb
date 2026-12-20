import './Documents.css'
import { LETTER_CONTENT } from './Letter'
import { SKILLS } from './Skills'
import { useState } from 'react'

function Documents({ onClose, isTrash = false }) {
  const [selectedDocument, setSelectedDocument] = useState(null)

  const discardedTexts = [
    {
      id: 'third-person',
      name: 'om-meg-i-tredjeperson.txt',
      title: 'Om meg, skrevet av en fortellerstemme',
      paragraphs: [
        'Knut satte seg ned for å skrive litt om seg selv.',
        'Han stirret på dokumentet. Dokumentet stirret tilbake.',
        'Etter 47 minutter skrev han: "liker å lage ting" og lagret filen i papirkurven.'
      ]
    },
    {
      id: 'short',
      name: 'om-meg-kort.txt',
      title: 'Om meg (kort versjon)',
      paragraphs: [
        'Hei, jeg heter Knut.',
        'Jeg lager nettsider.',
        'Takk for meg.'
      ]
    },
    {
      id: 'hero',
      name: 'om-meg-helt-ærlig.txt',
      title: 'Om meg, helt ærlig',
      paragraphs: [
        'Jeg er en person som liker å lage ting på internett.',
        'Jeg har også brukt overraskende mye tid på å finne en bedre måte å skrive denne setningen på.',
        'Konklusjon: fortsatt under utvikling.'
      ]
    },
    {
      id: 'professional',
      name: 'om-meg-profesjonell.txt',
      title: 'Om meg (profesjonell versjon)',
      paragraphs: [
        'Jeg er en lidenskapelig problemløser med en sterk interesse for teknologi.',
        'Jeg trives i dynamiske miljøer og leverer alltid innen rimelig tid, med mindre jeg begynner å pirke på detaljer.',
        'Denne teksten ble forkastet fordi den hørtes ut som en LinkedIn-post.'
      ]
    },
  ]

  const documentTitle = isTrash ? 'Papirkurv' : 'Mine dokumenter'
  const documentPath = isTrash ? 'C:\\Papirkurv' : 'C:\\Mine dokumenter'

  return (
    <div className="documents-window">
      <div className="documents-titlebar">
        <span>{documentTitle}</span>
        <button type="button" onClick={onClose}>×</button>
      </div>

      <div className="documents-content">
        <aside className="documents-list">
          <div className="documents-path">{documentPath}</div>

          {isTrash ? discardedTexts.map((document) => (
            <button
              className={selectedDocument === document.id ? 'document-file selected' : 'document-file'}
              type="button"
              key={document.id}
              onClick={() => setSelectedDocument(document.id)}
            >
              <span className="document-file-icon">📄</span>
              <span>{document.name}</span>
            </button>
          )) : (
            <>
              <button
                className={selectedDocument === 'skills' ? 'document-file selected' : 'document-file'}
                type="button"
                onClick={() => setSelectedDocument('skills')}
              >
                <span className="document-file-icon">📄</span>
                <span>mine-skills.txt</span>
              </button>

              <button
                className={selectedDocument === 'letter' ? 'document-file selected' : 'document-file'}
                type="button"
                onClick={() => setSelectedDocument('letter')}
              >
                <span className="document-file-icon">✉️</span>
                <span>om-meg.txt</span>
              </button>

              <button
                className={selectedDocument === 'busbidder' ? 'document-file selected' : 'document-file'}
                type="button"
                onClick={() => setSelectedDocument('busbidder')}
              >
                <span className="document-file-icon">🚌</span>
                <span>Busbidder.url</span>
              </button>

              <button
                className={selectedDocument === 'knips' ? 'document-file selected' : 'document-file'}
                type="button"
                onClick={() => setSelectedDocument('knips')}
              >
                <span className="document-file-icon">📷</span>
                <span>Knips.url</span>
              </button>
            </>
          )}
        </aside>

        <article className="document-preview">
          {selectedDocument === null && (
            <div className="document-empty">
              <div className="document-empty-icon">📁</div>
              <p>Velg et dokument for å åpne det.</p>
            </div>
          )}

          {selectedDocument === 'skills' && (
            <div className="document-page skills-page">
              <h2>Mine skills</h2>
              <p>Ferdigheter og teknologier jeg jobber med.</p>
              <div className="skills-grid">
                {SKILLS.map((skill) => (
                  <span className="skill-box" key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          )}

          {selectedDocument === 'letter' && (
            <div className="document-page letter-page">
              <h2>{LETTER_CONTENT.title}</h2>
              {LETTER_CONTENT.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p className="document-signature">
                Hilsen<br />{LETTER_CONTENT.signature}
              </p>
            </div>
          )}

          {selectedDocument === 'busbidder' && (
            <div className="document-page busbidder-page">
              <div className="busbidder-heading">
                <span className="busbidder-icon" aria-hidden="true">🚌</span>
                <h2>Busbidder</h2>
              </div>
              <p>
                BusBidder Spain er et objektorientert eksamensprosjekt fra OsloMet.
                Applikasjonen sammenligner bussreiser til reisemål i Spania og rangerer tilbudene
                etter pris, tid og brukerens prioriteter.
              </p>
              <div className="busbidder-links">
                <a
                  className="busbidder-link"
                  href="https://busbidder.knutonsoyen.no/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Åpne Busbidder
                </a>
                <a
                  className="busbidder-link"
                  href="https://github.com/Knut1999/ACIT4420EXAM-2"
                  target="_blank"
                  rel="noreferrer"
                >
                  Se på GitHub
                </a>
              </div>
            </div>
          )}

          {selectedDocument === 'knips' && (
            <div className="document-page knips-page">
              <div className="busbidder-heading">
                <span className="busbidder-icon" aria-hidden="true">📷</span>
                <h2>Knips</h2>
              </div>
              <p>
                Knips er en privat billedatabase der du kan lage grupper og samle bilder
                på ett sted. Tjenesten lagrer bildene på Knuts Raspberry Pi.
              </p>
              <p>
                Ikke last opp bilder som skal være private eller anonyme.
              </p>
              <div className="busbidder-links">
                <a
                  className="busbidder-link"
                  href="https://knips.knutonsoyen.no/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Åpne Knips
                </a>
              </div>
            </div>
          )}

          {isTrash && discardedTexts.map((document) => selectedDocument === document.id && (
            <div className="document-page letter-page" key={document.id}>
              <h2>{document.title}</h2>
              {document.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p className="document-signature">Status: forkastet</p>
            </div>
          ))}
        </article>
      </div>
    </div>
  )
}

export default Documents
