// ═══════════════════════════════════════════
// ATLAS · config.js · Configuration globale
// ═══════════════════════════════════════════

const ATLAS_CONFIG = {
  app: {
    name: 'ATLAS',
    tagline: 'Intelligence Football',
    version: '1.0.0'
  },

  plans: {
    basic: {
      id: 'basic',
      name: 'BASIC',
      price: 0,
      label: 'Gratuit',
      color: '#5B9BFF',
      features: ['Générateur de prompts ChatGPT', 'Analyse tactique basique', '10 questions/jour']
    },
    pro: {
      id: 'pro',
      name: 'PRO',
      price: 27,
      label: '27€/mois',
      color: '#D4AF6E',
      features: ['IA réponses directes', 'Plans personnalisés', 'Illimité', 'Tactique avancée']
    },
    elite: {
      id: 'elite',
      name: 'ELITE',
      price: 97,
      label: '97€/mois',
      color: '#00FF87',
      features: ['API Claude avancée', 'Analyse vidéo', 'Nutrition + Mental', 'Support 24/7', 'Tout illimité']
    }
  },

  stripe: {
    basic: '',
    pro: '',
    elite: ''
  },

  routes: {
    home: 'index.html',
    auth: 'auth.html',
    app: 'app.html'
  },

  api: {
    endpoint: '/.netlify/functions/claude',
    timeout: 28000
  },

  // MODE TEST — mettre true pour accès sans Stripe ni API
  testMode: false,
  testCredentials: {
    email: 'test@atlas.com',
    password: 'atlas2024',
    plan: 'elite'
  }
};

// ── HELPERS AUTH ──

function getStoredUser() {
  try {
    const raw = localStorage.getItem('atlas_user');
    if (!raw) return null;
    const user = JSON.parse(raw);
    // Validation minimale
    if (!user || typeof user !== 'object' || !user.email || !user.plan) return null;
    // Vérifier plan valide
    if (!['basic', 'pro', 'elite', 'admin'].includes(user.plan)) {
      clearUser();
      return null;
    }
    return user;
  } catch { return null; }
}

function storeUser(user) {
  try {
    // Validation avant stockage
    if (!user || !user.email || !user.plan) return;
    if (!['basic', 'pro', 'elite', 'admin'].includes(user.plan)) return;
    localStorage.setItem('atlas_user', JSON.stringify(user));
  } catch {}
}

function clearUser() {
  try { localStorage.removeItem('atlas_user'); } catch {}
}

function getStripeLinks() {
  const links = {};
  ['basic', 'pro', 'elite'].forEach(p => {
    try {
      links[p] = localStorage.getItem('atlas_stripe_' + p) || ATLAS_CONFIG.stripe[p] || '';
    } catch { links[p] = ''; }
  });
  return links;
}

function setStripeLink(plan, url) {
  if (!['pro', 'elite'].includes(plan)) return;
  try { localStorage.setItem('atlas_stripe_' + plan, url); } catch {}
}

function requireAuth(redirectIfNot = true) {
  const user = getStoredUser();
  if (!user && redirectIfNot) {
    window.location.href = ATLAS_CONFIG.routes.auth;
    return null;
  }
  return user;
}

function requirePlan(minPlan = 'basic', user = null) {
  const u = user || getStoredUser();
  if (!u) { window.location.href = ATLAS_CONFIG.routes.auth; return false; }
  const order = ['basic', 'pro', 'elite'];
  const userLevel = order.indexOf((u.plan || 'basic').toLowerCase());
  const reqLevel = order.indexOf(minPlan.toLowerCase());
  return userLevel >= reqLevel;
}

function logout() {
  clearUser();
  window.location.href = ATLAS_CONFIG.routes.home;
}

// ── EXPORT GLOBAL ──
window.ATLAS = ATLAS_CONFIG;
window.ATLASAuth = { getStoredUser, storeUser, clearUser, requireAuth, requirePlan, logout };
window.ATLASStripe = { getStripeLinks, setStripeLink };
