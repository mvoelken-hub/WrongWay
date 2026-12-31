/* ==========================================================================
   TEAM-DATEN – die einzige Stelle für alle Angaben zum Team.
   Teamseite (team.html) und Team-Vorschau (index.html) lesen beide von hier.

   So geht's:
   - Leere Angaben ('') erscheinen nicht auf der Seite.
   - foto.gross ist Pflicht. foto.klein ist eine kleinere Fassung für Handys
     und kann entfallen.
   - foto.breite und foto.hoehe sind die Pixelmaße von foto.gross.
   - Dateinamen exakt so schreiben, wie sie in Git stehen (Groß/klein zählt!).
   ========================================================================== */
const TEAM = [
  {
    id: 'michael',
    name: 'Michael',
    startnummer: '116',
    bike: 'Kawasaki ZX10R, Aprilia RSV4',
    pitbike: 'MRF 140 SM',
    lieblingsstrecke: 'Circuit Zolder, Assen, Oschersleben',
    erfahrung: 'seit 2003',
    funFact: 'Liegt öfter quer als gerade',
    foto: {
      gross: 'images/web/team/michael-1200.webp',
      klein: 'images/web/team/michael-600.webp',
      breite: 1200,
      hoehe: 1201,
      alt: 'Michael mit Mütze und schwarzem Wrong-Way-Hoodie',
    },
  },
  {
    id: 'marc',
    name: 'Marc',
    startnummer: '31',
    bike: 'BMW S1000 RR, Kawasaki ZX6R',
    pitbike: 'MRF 140 SM',
    lieblingsstrecke: 'Oschersleben',
    erfahrung: 'seit 2012',
    funFact: '100% Glück, 0% Können',
    foto: {
      gross: 'images/web/team/marc-1200.webp',
      klein: 'images/web/team/marc-600.webp',
      breite: 1200,
      hoehe: 1200,
      alt: 'Marc mit Mütze und schwarzem Wrong-Way-Hoodie',
    },
  },
  {
    id: 'pascal',
    name: 'Pascal',
    startnummer: '117',
    bike: 'Kawasaki ZX10R',
    pitbike: 'MRF 140 SM',
    lieblingsstrecke: 'Straße',
    erfahrung: 'seit 2025',
    funFact: 'Knie sind weicher als Asphalt',
    foto: {
      gross: 'images/web/team/pascal-1200.webp',
      klein: 'images/web/team/pascal-600.webp',
      breite: 1200,
      hoehe: 1200,
      alt: 'Pascal mit Mütze und schwarzem Wrong-Way-Hoodie',
    },
  },
  {
    id: 'vivien',
    name: 'Vivien',
    startnummer: '26',
    bike: 'Kawasaki Z 750S',
    pitbike: 'MRF 140 SM',
    lieblingsstrecke: 'Straße',
    erfahrung: 'seit 2024',
    funFact: 'In Kurven gilt – links Hui, rechts Pfui',
    foto: {
      gross: 'images/web/team/vivien-1200.webp',
      klein: 'images/web/team/vivien-600.webp',
      breite: 1200,
      hoehe: 1201,
      alt: 'Vivien mit Mütze und schwarzem Wrong-Way-Hoodie',
    },
  },

  /* ------------------------------------------------------------------------
     LOLA – hier ergänzen, sobald Foto und Angaben da sind.
     Angaben einfach zwischen die Anführungszeichen schreiben. Ab der ersten
     Angabe bekommt Lola automatisch ein Profil wie alle anderen.
     Foto: Datei z. B. als images/team/team_lola.jpg ablegen (am besten
     quadratisch, 1200 × 1200), bei "gross" eintragen, Zeile "klein" löschen,
     Maße und Bildbeschreibung (alt) anpassen.
     ------------------------------------------------------------------------ */
  {
    id: 'lola',
    name: 'Lola',
    neu: true,             // zeigt "Neu", solange keine Startnummer eingetragen ist
    startnummer: '',
    bike: '',
    pitbike: '',
    lieblingsstrecke: '',
    erfahrung: '',
    funFact: '',
    willkommen: 'Jetzt sind wir zu fünft. Willkommen im Team, Lola!',
    foto: {
      gross: 'images/web/team/lola-1536.webp',
      klein: 'images/web/team/lola-800.webp',
      breite: 1536,
      hoehe: 1024,
      alt: 'Motorradhelm mit gesprühtem Schriftzug „wrongway“ auf dem Visier, dahinter Pitbikes bei Nacht',
    },
  },
];
