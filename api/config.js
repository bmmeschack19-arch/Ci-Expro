// Valeurs publiques uniquement (la sécurité est assurée par les règles de la base)
export default function handler(req, res) {
  res.status(200).json({ url: process.env.SUPABASE_URL, cle: process.env.SUPABASE_ANON_KEY });
}
