// ═══════════════════════════════════════════
// ATLAS · ai-config.js · Logique IA par plan
// ═══════════════════════════════════════════

const AI_CONFIG = {

  limits: {
    basic: { daily: 10, maxTokens: 300, historyLength: 0 },
    pro:   { daily: -1, maxTokens: 800, historyLength: 6 },
    elite: { daily: -1, maxTokens: 2000, historyLength: 10 }
  },

  suggestions: {
    basic: [
      '⚽ Comment améliorer mon premier toucher ?',
      '🏃 Programme vitesse sur 4 semaines',
      '🎯 Comment travailler ma frappe ?',
      '🧠 Développer ma vision du jeu'
    ],
    pro: [
      '📋 Plan physique complet pour cette semaine',
      '🎯 Analyse de ma position : milieu défensif',
      '⚡ Protocole récupération post-match',
      '🧠 Routine mentale avant compétition',
      '📊 Comment progresser rapidement ?'
    ],
    elite: [
      '🔬 Analyse complète de mon profil joueur',
      '📈 Périodisation sur 12 semaines',
      '🎥 Comment analyser des vidéos de match ?',
      '🏆 Que regardent les recruteurs pro ?',
      '⚡ Nutrition optimale semaine de compétition',
      '🧠 Préparation mentale niveau pro'
    ]
  },

  systemContext: {
    basic: 'Mode BASIC · Générateur de prompts ChatGPT football',
    pro: 'Mode PRO · Conseils IA directs, plans personnalisés',
    elite: 'Mode ELITE · IA avancée, analyse complète niveau pro'
  },

  localFallback: {
    basic: function(message) {
      return `🤖 PROMPT CHATGPT OPTIMISÉ :

"Tu es un coach football professionnel avec 20 ans d'expérience.

Voici ma question : ${message}

Réponds en te basant sur des méthodes utilisées dans les académies professionnelles. Structure ta réponse avec :
1. 🎯 L'essentiel à retenir (3 points max)
2. ⚡ Plan d'action cette semaine (jours + exercices)
3. 📊 Comment mesurer ma progression
4. ❌ Les erreurs les plus communes à éviter

Sois précis, concret et directement applicable."

───────────────────────
💡 Copie ce prompt dans ChatGPT pour une réponse détaillée.
🔼 Passe en PRO pour des réponses directes sans intermédiaire.`;
    },

    pro: function(message) {
      const msg = message.toLowerCase();

      if (msg.includes('vitesse') || msg.includes('sprint') || msg.includes('explosif')) {
        return `⚡ DÉVELOPPEMENT VITESSE — PLAN 4 SEMAINES

🎯 OBJECTIF : +15-20% vitesse de pointe et explosivité

━━ SEMAINE 1 & 2 — FONDATIONS ━━
Lun → Sprint 10m × 8 (récup 90s) + Squats sautés 3×10
Mer → Agilité échelle 20min + Départs explosifs 6×20m
Ven → Circuit SAQ 30min + Sprint résistance élastique

━━ SEMAINE 3 & 4 — VITESSE MAX ━━
Lun → Sprint 30-40m × 6 (récup 3min complète) + Bounding
Mer → Changements de direction haute intensité 25min
Ven → Sprint répétés 6×50m + Plyométrie intensive

📊 SUIVI : Chrono 10m / 30m chaque dimanche matin (à froid)
⚠️ RÉCUP : 48h min entre séances sprint — sommeil 8h obligatoire
🥗 NUTRITION : Protéines 1.8g/kg + glucides avant séance

Besoin d'un exemple de séance complète détaillée ?`;
      }

      if (msg.includes('technique') || msg.includes('touche') || msg.includes('dribble') || msg.includes('conduite')) {
        return `🎯 MAÎTRISE TECHNIQUE — PROGRAMME 21 JOURS

━━ BLOC 1 (J1-7) — CONTRÔLE DE BALLE ━━
Quotidien 20min :
→ Jonglage : objectif progressif (+10 touches/jour)
→ Contrôle côté intérieur/extérieur : 200 touches
→ Réception en mouvement avec partenaire ou mur

━━ BLOC 2 (J8-14) — PREMIER TOUCHER ━━
Quotidien 25min :
→ Passe-contrôle-passe : angle 45° puis 90° puis 180°
→ Contrôle orienté vers l'espace : 80 répétitions
→ Sous légère pression : accélération décision

━━ BLOC 3 (J15-21) — INTÉGRATION JEU ━━
→ Rondos 4v2 / 5v2 : focus premier toucher (20min)
→ Situation de match : application automatique
→ Auto-analyse : 3 min après séance

📊 INDICATEUR CLÉ : Pertes de balle / séance (objectif -50%)
💡 RÈGLE D'OR : Qualité > quantité. 30min focused > 2h déconcentré`;
      }

      if (msg.includes('mental') || msg.includes('confiance') || msg.includes('pression') || msg.includes('stress')) {
        return `🧠 PRÉPARATION MENTALE — PROTOCOLE COMPLET

━━ ROUTINE PRÉ-MATCH ━━
J-1 soir :
→ Visualisation 10min : vois-toi réussir 3 actions clés
→ Pas d'écran après 21h — lecture ou musique
→ Sommeil cible : 8-9h (coucher ≤ 22h30)

Jour match (2h avant) :
→ Cohérence cardiaque : 5min (inspiration 5s / expiration 5s)
→ Affirmations personnalisées × 3
→ Échauffement mental : replay de tes meilleures actions

━━ GESTION ERREURS EN MATCH ━━
→ Protocole 3 secondes : erreur → respiration → focus suivante
→ Ne jamais regarder derrière toi mentalement en match
→ Phrase reset personnelle : choisir 1 mot déclencheur

━━ RÉCUPÉRATION POST-MATCH ━━
→ Débrief 24h après (pas dans l'instant émotionnel)
→ Journaliser 3 réussites + 1 point d'amélioration
→ Coupure complète 48h sans analyser le match

💡 VÉRITÉ : Les meilleurs joueurs gèrent leurs émotions, pas leur talent.`;
      }

      return `📋 PLAN PERSONNALISÉ — "${message.substring(0, 60)}${message.length > 60 ? '...' : ''}"

━━ ANALYSE ━━
Ta question touche un aspect clé du développement footballeur.

🎯 PRIORITÉ IMMÉDIATE (cette semaine)
→ Évalue ton niveau actuel sur une échelle 1-10
→ Identifie 1 seul point à améliorer (pas 5 — 1)
→ Alloue 20-30min / jour à ce point spécifique

⚡ PROTOCOLE 3 SEMAINES
Semaine 1 : Apprentissage + répétition basique (300 reps minimum)
Semaine 2 : Augmentation vitesse d'exécution + légère pression
Semaine 3 : Intégration en situation de jeu réelle

📊 COMMENT MESURER ?
→ Définis un indicateur chiffrable dès aujourd'hui
→ Mesure chaque semaine au même moment
→ Ajuste si aucun progrès après 14 jours

🔄 Précise ta position, ton niveau et ton objectif pour un plan encore plus personnalisé.`;
    },

    elite: function(message) {
      return `🔬 ATLAS ELITE — ANALYSE AVANCÉE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CONTEXTE : "${message.substring(0, 80)}${message.length > 80 ? '...' : ''}"
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📡 DIAGNOSTIC MULTI-DIMENSIONNEL

⚡ PHYSIQUE
→ Protocole évaluation : test Yo-Yo / 30-15IFT + sprint 10-30m
→ Zones d'intensité personnalisées (FC réserve × pourcentages)
→ Périodisation micro/méso/macro cycle selon calendrier compétition
→ Ratio charge:récupération optimal par semaine

🎯 TECHNIQUE & TACTIQUE
→ Cartographie positionnelle : zones d'influence, dézonage, pressing trigger
→ Patterns offensifs prioritaires selon ton profil
→ Lecture défensive : anticipation lignes de passe + fermeture espaces
→ Situations standards : corner, coup franc, contre-attaque

🧠 MENTAL & PSYCHOLOGIE SPORT
→ Profil mental appliqué au football
→ Routine activation optimale (chronotype-dépendante)
→ Gestion pression compétition nationale vs régionale
→ Cohérence cardiaque + biofeedback recommandé

🥗 NUTRITION PERFORMANCE
→ Périodisation nutritionnelle selon charge entraînement
→ Protocole match day : J-2 à J+2
→ Supplémentation evidence-based : créatine / bêta-alanine / oméga-3
→ Réhydratation et électrolytes spécifiques effort

📊 SUIVI & ANALYTICS
→ Métriques GPS : distance totale, HSR, sprints, charge ACWR
→ Wellness score quotidien (sommeil + humeur + fatigue)
→ HRV tracking pour pilotage charge fine
→ Vidéo analyse : logiciels recommandés selon budget

🏆 OBJECTIF RECRUTEMENT (si applicable)
→ Critères observés par les scouts professionnels 2025
→ Construction profil digital : video reel + statistiques
→ Approche clubs cibles et timing optimal

━━ NOTE ━━
Mode ELITE actif. Pour analyse entièrement personnalisée en temps réel, l'API Claude est configurée côté serveur.`;
    }
  }
};

// ── USAGE TRACKING ──
const AI_USAGE = {
  _getKey() {
    return 'atlas_usage_' + new Date().toISOString().slice(0, 10);
  },
  getToday() {
    try { return parseInt(localStorage.getItem(this._getKey()) || '0', 10); } catch { return 0; }
  },
  increment() {
    const count = this.getToday() + 1;
    try { localStorage.setItem(this._getKey(), String(count)); } catch {}
    return count;
  },
  canUse(plan) {
    const limit = AI_CONFIG.limits[plan]?.daily ?? 10;
    if (limit === -1) return true;
    return this.getToday() < limit;
  },
  remaining(plan) {
    const limit = AI_CONFIG.limits[plan]?.daily ?? 10;
    if (limit === -1) return '∞';
    return Math.max(0, limit - this.getToday());
  }
};

// ── MAIN AI CALL ──
async function atlasAsk(message, plan, history = []) {
  plan = (['basic', 'pro', 'elite'].includes(plan) ? plan : 'basic');

  if (!AI_USAGE.canUse(plan)) {
    return {
      response: `⚠️ Limite quotidienne atteinte (${AI_CONFIG.limits[plan].daily} questions/jour en plan BASIC).\n\nPassez en PRO ou ELITE pour un accès illimité → Retour à l'accueil`,
      mode: 'limit',
      limited: true
    };
  }

  AI_USAGE.increment();

  // BASIC : réponse locale (générateur prompts)
  if (plan === 'basic') {
    return {
      response: AI_CONFIG.localFallback.basic(message),
      mode: 'local',
      plan
    };
  }

  // PRO / ELITE : tentative appel API Netlify
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 26000);

    const res = await fetch('/.netlify/functions/claude', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, plan, history }),
      signal: controller.signal
    });

    clearTimeout(timeout);

    if (!res.ok) throw new Error('API ' + res.status);

    const data = await res.json();
    if (data && data.response) {
      return { response: data.response, mode: data.mode || 'api', plan };
    }
    throw new Error('Empty response');

  } catch (err) {
    // Fallback local si réseau indisponible
    const fallbackFn = AI_CONFIG.localFallback[plan] || AI_CONFIG.localFallback.pro;
    return {
      response: fallbackFn(message),
      mode: 'fallback',
      plan
    };
  }
}

window.AI_CONFIG = AI_CONFIG;
window.AI_USAGE = AI_USAGE;
window.atlasAsk = atlasAsk;
