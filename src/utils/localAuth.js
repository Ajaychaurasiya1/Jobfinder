const USERS_KEY = "jobportal_users";
const SESSION_KEY = "jobportal_session";
const JOBS_KEY = "jobportal_jobs";

const readJSON = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const writeJSON = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

export const getSession = () => readJSON(SESSION_KEY, null);

export const setSession = (user) => {
  writeJSON(SESSION_KEY, {
    uid: user.id,
    email: user.email,
    displayName: user.name,
  });
};

export const clearSession = () => {
  localStorage.removeItem(SESSION_KEY);
};

const getUsers = () => readJSON(USERS_KEY, []);

const saveUsers = (users) => writeJSON(USERS_KEY, users);

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export const signUp = (name, email, password) => {
  const trimmedEmail = email.trim().toLowerCase();

  if (!name.trim()) {
    throw new Error("Please enter your full name.");
  }
  if (!isValidEmail(trimmedEmail)) {
    throw new Error("Please enter a valid email address.");
  }
  if (password.length < 6) {
    throw new Error("Password must be at least 6 characters.");
  }

  const users = getUsers();
  const exists = users.some((user) => user.email === trimmedEmail);

  if (exists) {
    throw new Error("This email is already registered. Try signing in instead.");
  }

  const newUser = {
    id: crypto.randomUUID(),
    name: name.trim(),
    email: trimmedEmail,
    password,
  };

  saveUsers([...users, newUser]);
  setSession(newUser);

  return {
    uid: newUser.id,
    email: newUser.email,
    displayName: newUser.name,
  };
};

export const signIn = (email, password) => {
  const trimmedEmail = email.trim().toLowerCase();

  if (!isValidEmail(trimmedEmail)) {
    throw new Error("Please enter a valid email address.");
  }

  const users = getUsers();
  const user = users.find(
    (entry) => entry.email === trimmedEmail && entry.password === password
  );

  if (!user) {
    throw new Error("Invalid email or password.");
  }

  setSession(user);

  return {
    uid: user.id,
    email: user.email,
    displayName: user.name,
  };
};

export const signOut = () => {
  clearSession();
};

export const getPostedJobs = () => readJSON(JOBS_KEY, []);

export const addPostedJob = (job) => {
  const jobs = getPostedJobs();
  const newJob = {
    id: crypto.randomUUID(),
    ...job,
    createdAt: new Date().toISOString(),
  };
  writeJSON(JOBS_KEY, [newJob, ...jobs]);
  return newJob;
};
