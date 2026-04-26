// ATLAS · Netlify Function · claude.js
// Appelle l'API Claude (Anthropic) ou retourne un fallback intelligent

const SYSTEM_PROMPTS = {
  basic: `Tu es ATLAS, assistant football IA. L'utilisateur est sur le plan BASIC.
Génère des prompts optimisés pour ChatGPT centrés sur le football.
Format: toujours commencer par "🤖 PROMPT CHATGPT OPTIMISÉ :" puis le prompt complet.
Langue: français. Sois concret, actionnable, orienté performance football.`,

  pro: `Tu es ATLAS, coach football IA expert. L'utilisateur est sur le plan PRO.
Tu donnes des conseils directs, plans d'entraînement, analyses tactiques.
Format structuré avec sections claires (📋 PLAN / 🎯 OBJECTIF / ⚡ EXERCICES / 📊 PROGRESSION).
Langue: français. Réponses détaillées et professionnelles.`,

  elite: `Tu es ATLAS, système IA football élite. L'utilisateur est sur le plan ELITE.
Accès complet: tactique avancée, mental, nutrition, récupération, analyse vidéo, recrutement.
Réponds comme un staff technique professionnel de haut niveau.
Format: ultra-structuré, données précises, recommandations personnalisées.
Langue: français. Niveau expertise maximale.`
};

const FALLBACKS = {
  basic: (msg) => `🤖 PROMPT CHATGPT OPTIMISÉ :

"Tu es un coach football expert. Je cherche à progresser.

Question : ${msg}

Réponds de façon structurée avec :
1. Analyse de la situation
2. Plan d'action concret (5 étapes)
3. Exercices spécifiques avec durées
4. Indicateurs de progression
5. Erreurs à éviter

Sois direct, précis et actionnable."

💡 Colle ce prompt dans ChatGPT pour une réponse détaillée.
⬆️ Passe au plan PRO pour des réponses directes sans passer par ChatGPT.`,

  pro: (msg) => {
    const lower = msg.toLowerCase();
    if (lower.includes('vitesse') || lower.includes('sprint')) {
      return `⚡ PLAN VITESSE — 4 SEMAINES

📋 OBJECTIF : +15% vitesse de pointe en 28 jours

SEMAINE 1-2 · BASE EXPLOSIVE
→ Lundi : Sprint 10m × 8 reps (récup 90s) + Squats jump 3×10
→ Mercredi : Agilité échelle 20min + Départs explosifs 6×20m
→ Vendredi : Circuit SAQ 30min + Sprint 30m × 5

SEMAINE 3-4 · VITESSE MAXIMALE
→ Lundi : Sprint 40m × 6 (récup 3min) + Résistance élastique
→ Mercredi : Changements direction haute intensité 25min
→ Vendredi : Match simulation + Sprints répétés 6×50m

📊 INDICATEURS : Chrono 10m / 20m / 40m chaque dimanche
⚠️ RÉCUPÉRATION : 48h minimum entre séances sprint`;
    }
    if (lower.includes('technique') || lower.includes('touche') || lower.includes('contrôle')) {
      return `🎯 PLAN TECHNIQUE — CONTRÔLE & PREMIER TOUCHER

📋 PROGRAMME 21 JOURS

BLOC 1 — CONTRÔLE (J1-7)
→ Jonglage : 15min / jour — objectif 50 touches consécutives
→ Réception en mouvement : 200 touches / séance
→ Contrôle poitrine + enchaînement : 100 répétitions

BLOC 2 — PREMIER TOUCHER (J8-14)
→ Passe-contrôle-passe : angle 45° puis 90° puis 180°
→ Contrôle orienté vers l'espace : 80 répétitions
→ Sous pression défenseur : 50 reps

BLOC 3 — INTÉGRATION JEU (J15-21)
→ Rondos 4v2 : Focus premier toucher 20min
→ Application en situation match réelle`;
    }
    return `📋 PLAN PERSONNALISÉ

🎯 CONTEXTE : "${msg.substring(0, 80)}${msg.length > 80 ? '...' : ''}"

⚡ PLAN D'ACTION IMMÉDIAT

SEMAINE 1 — DIAGNOSTIC
→ Évaluation niveau actuel (vidéo 10min de ton jeu)
→ Identification 3 points faibles prioritaires
→ Mise en place routine quotidienne 45min

SEMAINE 2-3 — TRAVAIL CIBLÉ
→ Séance spécifique × 4/semaine sur points identifiés
→ Intégration en entraînement collectif
→ Suivi progression hebdomadaire

SEMAINE 4 — VALIDATION
→ Test match compétitif
→ Bilan + ajustement plan

📊 RÈGLE D'OR : La régularité bat l'intensité. 45min/jour > 3h le weekend.`;
  },

  elite: (msg) => `🔬 ANALYSE ATLAS ELITE

━━━━━━━━━━━━━━━━━━━━━━
📡 CONTEXTE ANALYSÉ
"${msg.substring(0, 100)}${msg.length > 100 ? '...' : ''}"
━━━━━━━━━━━━━━━━━━━━━━

🎯 DIAGNOSTIC EXPERT

NIVEAU PHYSIQUE
→ Protocole évaluation : VO2max, vitesse anaérobie, puissance maximale
→ Zones d'entraînement personnalisées (FC cible par zone)
→ Périodisation sur 12 semaines avec ondulation charge

NIVEAU TACTIQUE
→ Analyse positionnelle : zones d'influence, couvertures défensives
→ Patterns offensifs : combinaisons, décalages, appels
→ Lecture du jeu : anticipation 2-3 secondes avant la balle

NIVEAU MENTAL
→ Routine pré-match (45min avant) : visualisation + activation
→ Gestion pression compétitive : techniques cohérence cardiaque
→ Récupération mentale post-match : débrief 24h

NIVEAU NUTRITION
→ Charge glucidique J-2, J-1 avant match
→ Fenêtre anabolique post-entraînement : 30min
→ Hydratation : 0.5L/heure d'effort + électrolytes

📊 SUIVI PERFORMANCE
→ GPS si disponible : distance, sprints, charge motrice
→ RPE échelle 1-10 chaque séance
→ Sommeil : 8-9h minimum + tracking HRV`
};

exports.handler = async (event) => {
  const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS'
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, headers, body: JSON.stringify({ error: 'Method Not Allowed' }) };
  }

  let message = '', plan = 'basic', history = [];

  try {
    const body = JSON.parse(event.body || '{}');
    message = String(body.message || '').trim().substring(0, 2000);
    plan = ['basic', 'pro', 'elite'].includes(String(body.plan || '').toLowerCase())
      ? String(body.plan).toLowerCase() : 'basic';
    history = Array.isArray(body.history)
      ? body.history.slice(-10).filter(m => m && m.role && m.content) : [];
  } catch {
    return { statusCode: 400, headers, body: JSON.stringify({ error: 'Invalid JSON' }) };
  }

  if (!message) {
    return { statusCode: 400, headers, body: JSON.stringify({ error: 'Message requis' }) };
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;

  // Sans clé API → fallback intelligent
  if (!apiKey) {
    const fallbackFn = FALLBACKS[plan] || FALLBACKS.pro;
    const response = typeof fallbackFn === 'function' ? fallbackFn(message) : String(fallbackFn);
    return { statusCode: 200, headers, body: JSON.stringify({ response, mode: 'fallback', plan }) };
  }

  // Appel API Claude
  try {
    const systemPrompt = SYSTEM_PROMPTS[plan] || SYSTEM_PROMPTS.pro;
    const maxTokens = plan === 'elite' ? 2048 : plan === 'pro' ? 1024 : 512;
    const messages = [...history, { role: 'user', content: message }];

    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-3-5-haiku-20241022',
        max_tokens: maxTokens,
        system: systemPrompt,
        messages
      })
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      throw new Error(`API Error ${res.status}: ${errText}`);
    }

    const data = await res.json();
    const response = data?.content?.[0]?.text || '';
    if (!response) throw new Error('Empty response from API');

    return { statusCode: 200, headers, body: JSON.stringify({ response, mode: 'api', plan }) };

  } catch (err) {
    // Fallback gracieux si erreur API
    const fallbackFn = FALLBACKS[plan] || FALLBACKS.pro;
    const response = typeof fallbackFn === 'function' ? fallbackFn(message) : String(fallbackFn);
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ response, mode: 'fallback', plan, note: 'API indisponible — réponse locale' })
    };
  }
};
