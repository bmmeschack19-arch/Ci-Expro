import { lire } from './_db.js';

export default async function handler(req, res) {
  try {
    const [membres, activites] = await Promise.all([
      lire('membres?select=*&order=nom'),
      lire('activites?select=*&order=date_activite.desc')
    ]);
    res.status(200).json({ membres, activites });
  } catch (e) {
    console.error(e);
    res.status(500).json({ erreur: 'Données indisponibles.' });
  }
}
