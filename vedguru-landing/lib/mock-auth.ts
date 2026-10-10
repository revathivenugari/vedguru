// ---------------------------------------------------------------------------
// Mock Auth — replaces Supabase for local UI testing
// Stores session in localStorage. No network calls needed.
// ---------------------------------------------------------------------------

export type UserRole = "guru" | "shishya";

export type MockUser = {
  id: string;
  email: string;
  role: UserRole;
  full_name: string;
};

const STORAGE_KEY = "vedguru_mock_session";

// Pre-seeded test accounts
const MOCK_ACCOUNTS: MockUser[] = [
  {
    id: "guru-001",
    email: "guru@vedguru.test",
    role: "guru",
    full_name: "Pandit Venkatesh Rao",
  },
  {
    id: "shishya-001",
    email: "shishya@vedguru.test",
    role: "shishya",
    full_name: "Arjun Sharma",
  },
];

const MOCK_PASSWORDS: Record<string, string> = {
  "guru@vedguru.test":    "Guru@1234",
  "shishya@vedguru.test": "Shishya@1234",
};

// ── Session helpers ──────────────────────────────────────────────────────────

export function getMockSession(): MockUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as MockUser) : null;
  } catch {
    return null;
  }
}

function setMockSession(user: MockUser) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
}

function clearMockSession() {
  localStorage.removeItem(STORAGE_KEY);
}

// ── Auth actions ─────────────────────────────────────────────────────────────

export function mockSignIn(
  email: string,
  password: string
): { user: MockUser | null; error: string | null } {
  const account = MOCK_ACCOUNTS.find(
    (a) => a.email.toLowerCase() === email.toLowerCase()
  );
  if (!account) {
    return { user: null, error: "No account found with this email." };
  }
  if (MOCK_PASSWORDS[account.email] !== password) {
    return { user: null, error: "Incorrect email or password. Please try again." };
  }
  setMockSession(account);
  return { user: account, error: null };
}

export function mockSignUp(
  email: string,
  _password: string,
  role: UserRole,
  fullName: string
): { user: MockUser | null; error: string | null } {
  // Check if already registered
  const existing = MOCK_ACCOUNTS.find(
    (a) => a.email.toLowerCase() === email.toLowerCase()
  );
  if (existing) {
    return { user: null, error: "An account with this email already exists." };
  }
  // Create a new mock user (in-memory only — resets on page reload)
  const newUser: MockUser = {
    id: `user-${Date.now()}`,
    email,
    role,
    full_name: fullName,
  };
  MOCK_ACCOUNTS.push(newUser);
  MOCK_PASSWORDS[email] = _password;
  setMockSession(newUser);
  return { user: newUser, error: null };
}

export function mockSignOut() {
  clearMockSession();
}

export function mockSendPasswordReset(
  _email: string
): { error: string | null } {
  // Always succeed in mock mode
  return { error: null };
}

export function mockUpdatePassword(
  _newPassword: string
): { error: string | null } {
  return { error: null };
}
