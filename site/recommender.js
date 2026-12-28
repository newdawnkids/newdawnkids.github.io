// WonderNest Smart Recommender (per-user profiles via localStorage)
function getProfileKey(uid) {
  const id = uid || (typeof getCurrentUserId === "function" ? getCurrentUserId() : "guest");
  return "wn_profile_" + id;
}

function emptyProfile() {
  return { likes: {}, dislikes: {}, completed: {}, views: {}, catScores: {}, tagScores: {} };
}

function loadProfile(uid) {
  try {
    const raw = localStorage.getItem(getProfileKey(uid));
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return emptyProfile();
}

function saveProfile(profile, uid) {
  try {
    localStorage.setItem(getProfileKey(uid), JSON.stringify(profile));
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
  const user = typeof getCurrentUser === "function" ? getCurrentUser() : { favouriteSubjects: [] };
  const favs = user.favouriteSubjects || [];

  const scored = allItems.map(item => {
    const id = item.id;
    let score = 0;
    const cat = item.subject || item.cat || "General";
    const tag = item.sub || item.difficulty || "General";
    if (favs.includes(cat)) score += 3;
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

function resetProfile(uid) {
  try {
    localStorage.removeItem(getProfileKey(uid));
  } catch (e) {}
}

if (typeof module !== "undefined") {
  module.exports = { loadProfile, trackView, toggleLike, toggleDislike, toggleCompleted, getRecommendations, resetProfile };
}
