// WonderNest Smart Recommender (privacy-friendly, browser-only via localStorage)
const RECOMMENDER_KEY = "wn_user_profile_v1";

function loadProfile() {
  try {
    const raw = localStorage.getItem(RECOMMENDER_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return {
    likes: {},       // itemId -> true
    dislikes: {},    // itemId -> true
    completed: {},   // itemId -> true
    views: {},       // itemId -> count
    catScores: {},   // category/subject -> score
    tagScores: {}    // topic/sub -> score
  };
}

function saveProfile(profile) {
  try {
    localStorage.setItem(RECOMMENDER_KEY, JSON.stringify(profile));
  } catch (e) {}
}

function adjustWeights(profile, item, delta) {
  if (!item) return;
  const cat = item.subject || item.cat || "General";
  const tag = item.sub || item.difficulty || "General";
  profile.catScores[cat] = (profile.catScores[cat] || 0) + delta;
  profile.tagScores[tag] = (profile.tagScores[tag] || 0) + delta;
}

function trackView(itemId, item) {
  const p = loadProfile();
  p.views[itemId] = (p.views[itemId] || 0) + 1;
  adjustWeights(p, item, 1);
  saveProfile(p);
  return p;
}

function toggleLike(itemId, item) {
  const p = loadProfile();
  if (p.likes[itemId]) {
    delete p.likes[itemId];
    adjustWeights(p, item, -3);
  } else {
    p.likes[itemId] = true;
    adjustWeights(p, item, 3);
    if (p.dislikes[itemId]) {
      delete p.dislikes[itemId];
      adjustWeights(p, item, 2);
    }
  }
  saveProfile(p);
  return p;
}

function toggleDislike(itemId, item) {
  const p = loadProfile();
  if (p.dislikes[itemId]) {
    delete p.dislikes[itemId];
    adjustWeights(p, item, 2);
  } else {
    p.dislikes[itemId] = true;
    adjustWeights(p, item, -2);
    if (p.likes[itemId]) {
      delete p.likes[itemId];
      adjustWeights(p, item, -3);
    }
  }
  saveProfile(p);
  return p;
}

function toggleCompleted(itemId, item) {
  const p = loadProfile();
  if (p.completed[itemId]) {
    delete p.completed[itemId];
    adjustWeights(p, item, -2);
  } else {
    p.completed[itemId] = true;
    adjustWeights(p, item, 2);
  }
  saveProfile(p);
  return p;
}

function getRecommendations(allItems, count = 4) {
  const p = loadProfile();
  const scored = allItems.map(item => {
    const id = item.id;
    let score = 0;
    const cat = item.subject || item.cat || "General";
    const tag = item.sub || item.difficulty || "General";
    score += (p.catScores[cat] || 0) * 1.5;
    score += (p.tagScores[tag] || 0) * 1.0;
    if (p.likes[id]) score -= 1;
    if (p.completed[id]) score -= 4;
    if (p.dislikes[id]) score -= 10;
    return { item, score };
  });
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, count).map(s => s.item);
}

function resetProfile() {
  localStorage.removeItem(RECOMMENDER_KEY);
}

if (typeof module !== "undefined") {
  module.exports = { loadProfile, trackView, toggleLike, toggleDislike, toggleCompleted, getRecommendations };
}
