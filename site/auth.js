// WonderNest Easy User Accounts & Per-User Profiles (localStorage)
// Note: Static host demo storage. Swap with Supabase/Firebase Auth later for cross-device sync.
const ACCOUNTS_KEY = "wn_accounts_v1";
const SESSION_KEY = "wn_current_user_v1";
const GUEST_ID = "guest";

function loadAccounts() {
  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return {};
}

function saveAccounts(accounts) {
  try {
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
  } catch (e) {}
}

function getCurrentUserId() {
  try {
    return localStorage.getItem(SESSION_KEY) || GUEST_ID;
  } catch (e) {
    return GUEST_ID;
  }
}

function getCurrentUser() {
  const uid = getCurrentUserId();
  if (uid === GUEST_ID) {
    return { id: GUEST_ID, name: "Guest Explorer", ageGroup: "All Ages", favouriteSubjects: [], email: "", createdAt: null, isGuest: true };
  }
  const accounts = loadAccounts();
  return accounts[uid] || { id: GUEST_ID, name: "Guest Explorer", ageGroup: "All Ages", favouriteSubjects: [], email: "", createdAt: null, isGuest: true };
}

function setCurrentUser(uid) {
  try {
    localStorage.setItem(SESSION_KEY, uid);
  } catch (e) {}
}

function createAccount({ name, email, pin, ageGroup, favouriteSubjects }) {
  const cleanName = (name || "").trim();
  if (!cleanName) return { ok: false, error: "Please enter a name." };
  const accounts = loadAccounts();
  const id = "u_" + cleanName.toLowerCase().replace(/[^a-z0-9]+/g, "_") + "_" + Math.floor(Math.random() * 9000 + 1000);
  const user = {
    id,
    name: cleanName,
    email: (email || "").trim().toLowerCase(),
    pin: (pin || "").trim(),
    ageGroup: ageGroup || "Ages 5–8",
    favouriteSubjects: Array.isArray(favouriteSubjects) ? favouriteSubjects : [],
    createdAt: new Date().toISOString()
  };
  accounts[id] = user;
  saveAccounts(accounts);
  setCurrentUser(id);
  return { ok: true, user };
}

function loginAccount(identifier, pin) {
  const idClean = (identifier || "").trim().toLowerCase();
  const pinClean = (pin || "").trim();
  const accounts = loadAccounts();
  const match = Object.values(accounts).find(u =>
    (u.email && u.email === idClean) || u.name.toLowerCase() === idClean
  );
  if (!match) return { ok: false, error: "Account not found. Try signing up!" };
  if (match.pin && match.pin !== pinClean) return { ok: false, error: "Incorrect PIN / password." };
  setCurrentUser(match.id);
  return { ok: true, user: match };
}

function logoutAccount() {
  setCurrentUser(GUEST_ID);
}

function deleteAccount(uid) {
  const accounts = loadAccounts();
  if (accounts[uid]) {
    delete accounts[uid];
    saveAccounts(accounts);
    try { localStorage.removeItem("wn_profile_" + uid); } catch (e) {}
    if (getCurrentUserId() === uid) setCurrentUser(GUEST_ID);
  }
}

if (typeof module !== "undefined") {
  module.exports = { loadAccounts, getCurrentUser, createAccount, loginAccount, logoutAccount, deleteAccount };
}
