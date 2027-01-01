# Mise en ligne
1. Supabase : créez un projet, ouvrez "SQL Editor" et exécutez schema.sql.
2. Ajoutez membres et activités dans "Table Editor" (cochez "publie" après accord du membre).
3. Mettez ce dossier sur GitHub, puis importez-le dans Vercel.
4. Dans Vercel, variables d'environnement : SUPABASE_URL, SUPABASE_ANON_KEY (clé publique),
   ANTHROPIC_API_KEY (secrète, jamais dans le code). Redéployez.

L'API Claude est payante : fixez une limite de dépense dans la console Anthropic.
Avant une large diffusion, limitez aussi le nombre de questions par visiteur.
