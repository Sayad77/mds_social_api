const express = require('express');
const app = express();
const PORT = 3000; // Assure-toi que le port est 3000

app.get('/', (req, res) => {
  res.send('Bienvenue sur l\'API workshop_music_api !');
});

app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});

