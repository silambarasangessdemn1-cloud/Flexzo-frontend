import type {
  CallbackSubmission,
  DProfSubmission,
  LeadCategory,
  SubmissionStatus,
} from '../types';

const CALLBACK_KEY = 'flexzo_callback_submissions_v1';
const DPROF_KEY = 'flexzo_dprof_submissions_v1';
const UPDATE_EVENT = 'flexzo-submissions-updated';

// ---------------------------------------------------------------------------
// Local fallback storage (used only when MONGODB_URI is not configured yet)
// ---------------------------------------------------------------------------

function safeRead<T>(key: string): T[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

function safeWrite<T>(key: string, items: T[]): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(items));
    window.dispatchEvent(new Event(UPDATE_EVENT));
  } catch {
    // Ignore storage quota errors in restricted environments
  }
}

function createId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export function loadCallbackSubmissions(): CallbackSubmission[] {
  return safeRead<CallbackSubmission>(CALLBACK_KEY);
}

export function saveCallbackSubmissionLocal(input: {
  category: LeadCategory;
  name: string;
  email: string;
  phone: string;
  context?: string;
}): CallbackSubmission {
  const entry: CallbackSubmission = {
    id: createId('cb'),
    category: input.category,
    name: input.name.trim(),
    email: input.email.trim(),
    phone: input.phone.trim(),
    context: input.context?.trim() || undefined,
    status: 'New',
    submittedAt: new Date().toISOString(),
  };
  const next = [entry, ...loadCallbackSubmissions()];
  safeWrite(CALLBACK_KEY, next);
  return entry;
}

export function updateCallbackStatusLocal(
  id: string,
  status: SubmissionStatus
): CallbackSubmission[] {
  const next = loadCallbackSubmissions().map((item) =>
    item.id === id ? { ...item, status } : item
  );
  safeWrite(CALLBACK_KEY, next);
  return next;
}

export function deleteCallbackSubmissionLocal(id: string): CallbackSubmission[] {
  const next = loadCallbackSubmissions().filter((item) => item.id !== id);
  safeWrite(CALLBACK_KEY, next);
  return next;
}

export function loadDProfSubmissions(): DProfSubmission[] {
  return safeRead<DProfSubmission>(DPROF_KEY);
}

export function saveDProfSubmissionLocal(input: {
  referenceId: string;
  fullName: string;
  email: string;
  phone: string;
  age?: string;
  experience: string;
  currentRole: string;
  organization?: string;
  selectedArea: string;
  achievement: string;
  profileUrl?: string;
  checkedDocs: boolean[];
  uploadedFiles: string[];
}): DProfSubmission {
  const current = loadDProfSubmissions();
  const entry: DProfSubmission = {
    id: createId('dpf'),
    referenceId: input.referenceId,
    fullName: input.fullName.trim(),
    email: input.email.trim(),
    phone: input.phone.trim(),
    age: input.age?.trim() || undefined,
    experience: input.experience,
    currentRole: input.currentRole.trim(),
    organization: input.organization?.trim() || undefined,
    selectedArea: input.selectedArea,
    achievement: input.achievement.trim(),
    profileUrl: input.profileUrl?.trim() || undefined,
    checkedDocs: [...input.checkedDocs],
    uploadedFiles: [...input.uploadedFiles],
    status: 'New',
    submittedAt: new Date().toISOString(),
  };
  safeWrite(DPROF_KEY, [entry, ...current]);
  return entry;
}

export function updateDProfStatusLocal(
  id: string,
  status: SubmissionStatus
): DProfSubmission[] {
  const next = loadDProfSubmissions().map((item) =>
    item.id === id ? { ...item, status } : item
  );
  safeWrite(DPROF_KEY, next);
  return next;
}

export function deleteDProfSubmissionLocal(id: string): DProfSubmission[] {
  const next = loadDProfSubmissions().filter((item) => item.id !== id);
  safeWrite(DPROF_KEY, next);
  return next;
}

export function subscribeSubmissions(onChange: () => void): () => void {
  const handleStorage = (e: StorageEvent) => {
    if (e.key === CALLBACK_KEY || e.key === DPROF_KEY || e.key === null) {
      onChange();
    }
  };
  window.addEventListener(UPDATE_EVENT, onChange);
  window.addEventListener('storage', handleStorage);
  return () => {
    window.removeEventListener(UPDATE_EVENT, onChange);
    window.removeEventListener('storage', handleStorage);
  };
}

// ---------------------------------------------------------------------------
// Backend API Clients (MongoDB Atlas + Protected Admin Auth)
// ---------------------------------------------------------------------------

export interface AdminAuthStatus {
  envConfigured: boolean;
  needsSetup: boolean;
  authenticated: boolean;
  username: string | null;
  dbConfigured: boolean;
  dbConnected: boolean;
  dbError: string | null;
}

export interface AdminSubmissionsResponse {
  callbacks: CallbackSubmission[];
  nominations: DProfSubmission[];
  dbConfigured: boolean;
  dbConnected: boolean;
  dbError: string | null;
}

const API_BASE = (
  (import.meta.env.VITE_API_URL as string | undefined) ||
  'https://kms-backend-dmgq.onrender.com'
).replace(/\/+$/, '');

function apiUrl(path: string): string {
  return `${API_BASE}${path}`;
}

function authHeaders(token: string): Record<string, string> {
  return token
    ? {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      }
    : { 'Content-Type': 'application/json' };
}

export async function submitCallbackForm(input: {
  category: LeadCategory;
  name: string;
  email: string;
  phone: string;
  context?: string;
}): Promise<{ source: 'mongodb' | 'local'; item: CallbackSubmission }> {
  try {
    const res = await fetch(apiUrl('/api/submissions/callbacks'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });

    if (res.ok) {
      const data = (await res.json()) as { item: CallbackSubmission };
      return { source: 'mongodb', item: data.item };
    }

    const errData = (await res.json().catch(() => ({}))) as {
      error?: string;
      code?: string;
    };

    if (res.status === 503 && errData.code === 'DB_UNAVAILABLE') {
      const item = saveCallbackSubmissionLocal(input);
      return { source: 'local', item };
    }

    throw new Error(errData.error || 'Could not submit your request.');
  } catch (err) {
    if (err instanceof TypeError) {
      const item = saveCallbackSubmissionLocal(input);
      return { source: 'local', item };
    }
    throw err;
  }
}

export async function submitDProfForm(input: {
  referenceId: string;
  fullName: string;
  email: string;
  phone: string;
  age?: string;
  experience: string;
  currentRole: string;
  organization?: string;
  selectedArea: string;
  achievement: string;
  profileUrl?: string;
  checkedDocs: boolean[];
  uploadedFiles: string[];
}): Promise<{ source: 'mongodb' | 'local'; item: DProfSubmission }> {
  try {
    const res = await fetch(apiUrl('/api/submissions/dprof'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });

    if (res.ok) {
      const data = (await res.json()) as { item: DProfSubmission };
      return { source: 'mongodb', item: data.item };
    }

    const errData = (await res.json().catch(() => ({}))) as {
      error?: string;
      code?: string;
    };

    if (res.status === 503 && errData.code === 'DB_UNAVAILABLE') {
      const item = saveDProfSubmissionLocal(input);
      return { source: 'local', item };
    }

    throw new Error(errData.error || 'Could not submit your nomination.');
  } catch (err) {
    if (err instanceof TypeError) {
      const item = saveDProfSubmissionLocal(input);
      return { source: 'local', item };
    }
    throw err;
  }
}

export async function fetchAdminAuthStatus(token: string): Promise<AdminAuthStatus> {
  const res = await fetch(apiUrl('/api/admin/auth-status'), {
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
  });
  if (!res.ok) {
    throw new Error('Could not check admin authentication status.');
  }
  return (await res.json()) as AdminAuthStatus;
}

export async function setupAdminAccount(
  username: string,
  password: string
): Promise<{ token: string; username: string }> {
  const res = await fetch(apiUrl('/api/admin/setup'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  const data = (await res.json().catch(() => ({}))) as {
    token?: string;
    username?: string;
    error?: string;
  };
  if (!res.ok || !data.token || !data.username) {
    throw new Error(data.error || 'Could not complete admin setup.');
  }
  return { token: data.token, username: data.username };
}

export async function loginAdmin(
  username: string,
  password: string
): Promise<{ token: string; username: string }> {
  const res = await fetch(apiUrl('/api/admin/login'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  const data = (await res.json().catch(() => ({}))) as {
    token?: string;
    username?: string;
    error?: string;
  };
  if (!res.ok || !data.token || !data.username) {
    throw new Error(data.error || 'Invalid username or password.');
  }
  return { token: data.token, username: data.username };
}

export async function fetchAdminSubmissions(
  token: string
): Promise<AdminSubmissionsResponse> {
  const res = await fetch(apiUrl('/api/admin/submissions'), {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (res.status === 401) {
    throw new Error('UNAUTHORIZED');
  }
  if (!res.ok) {
    const errData = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(errData.error || 'Failed to fetch submissions.');
  }
  return (await res.json()) as AdminSubmissionsResponse;
}

export async function updateCallbackStatusApi(
  token: string,
  id: string,
  status: SubmissionStatus
): Promise<void> {
  const res = await fetch(apiUrl(`/api/admin/callbacks/${encodeURIComponent(id)}`), {
    method: 'PATCH',
    headers: authHeaders(token),
    body: JSON.stringify({ status }),
  });
  if (res.status === 401) throw new Error('UNAUTHORIZED');
  if (!res.ok) {
    const errData = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(errData.error || 'Failed to update status.');
  }
}

export async function deleteCallbackApi(token: string, id: string): Promise<void> {
  const res = await fetch(apiUrl(`/api/admin/callbacks/${encodeURIComponent(id)}`), {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
  if (res.status === 401) throw new Error('UNAUTHORIZED');
  if (!res.ok) {
    const errData = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(errData.error || 'Failed to delete submission.');
  }
}

export async function updateDProfStatusApi(
  token: string,
  id: string,
  status: SubmissionStatus
): Promise<void> {
  const res = await fetch(apiUrl(`/api/admin/dprof/${encodeURIComponent(id)}`), {
    method: 'PATCH',
    headers: authHeaders(token),
    body: JSON.stringify({ status }),
  });
  if (res.status === 401) throw new Error('UNAUTHORIZED');
  if (!res.ok) {
    const errData = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(errData.error || 'Failed to update status.');
  }
}

export async function deleteDProfApi(token: string, id: string): Promise<void> {
  const res = await fetch(apiUrl(`/api/admin/dprof/${encodeURIComponent(id)}`), {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
  if (res.status === 401) throw new Error('UNAUTHORIZED');
  if (!res.ok) {
    const errData = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(errData.error || 'Failed to delete nomination.');
  }
}
