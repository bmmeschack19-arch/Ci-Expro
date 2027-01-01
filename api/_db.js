export async function lire(chemin) {
  const r = await fetch(`${process.env.SUPABASE_URL}/rest/v1/${chemin}`, {
    headers: { apikey: process.env.SUPABASE_ANON_KEY }
  });
  if (!r.ok) throw new Error(`Base de données : ${r.status}`);
  return r.json();
}
