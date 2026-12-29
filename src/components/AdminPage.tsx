import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Database,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  Inbox,
  Lock,
  LogOut,
  Mail,
  MessageCircle,
  Phone,
  PhoneCall,
  RefreshCw,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import {
  deleteCallbackApi,
  deleteCallbackSubmissionLocal,
  deleteDProfApi,
  deleteDProfSubmissionLocal,
  fetchAdminAuthStatus,
  fetchAdminSubmissions,
  loadCallbackSubmissions,
  loadDProfSubmissions,
  loginAdmin,
  setupAdminAccount,
  updateCallbackStatusApi,
  updateCallbackStatusLocal,
  updateDProfStatusApi,
  updateDProfStatusLocal,
} from '../lib/submissionsStore';
import type { AdminAuthStatus } from '../lib/submissionsStore';
import type {
  CallbackSubmission,
  DProfSubmission,
  LeadCategory,
  ModalState,
  SubmissionStatus,
} from '../types';

interface AdminPageProps {
  onBackHome: () => void;
  onOpenDProfPage: () => void;
  onOpenModal: (modal: ModalState) => void;
}

type AdminTab = 'all' | 'callbacks' | 'dprof';

const STATUS_OPTIONS: SubmissionStatus[] = [
  'New',
  'Contacted',
  'In Review',
  'Approved',
  'Archived',
];

const STATUS_STYLES: Record<SubmissionStatus, string> = {
  New: 'bg-[#fef3c7] text-[#92400e] border-[#fde68a]',
  Contacted: 'bg-[#e0f2fe] text-[#075985] border-[#bae6fd]',
  'In Review': 'bg-[#ede9fe] text-[#5b21b6] border-[#ddd6fe]',
  Approved: 'bg-[#dcfce7] text-[#166534] border-[#bbf7d0]',
  Archived: 'bg-[#f1f5f9] text-[#475569] border-[#cbd5e1]',
};

const CATEGORY_LABELS: Record<LeadCategory, string> = {
  callback: 'Callback Request',
  syllabus: 'Syllabus Download',
  masterclass: 'Masterclass Reg.',
  lead: 'Sign Up / Inquiry',
};

const CHECKLIST_LABELS = [
  'Completed nomination form, current CV, passport copy and recent photograph',
  'Relevant qualifications, experience letters or business licence, where applicable',
  'Evidence of impact, such as awards, project results, publications or media coverage',
  'Optional references, LinkedIn profile or professional website',
];

function formatDateTime(iso: string): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function toWaNumber(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.startsWith('971')) return digits;
  if (digits.length === 9 && digits.startsWith('5')) return `971${digits}`;
  return digits;
}

function csvCell(val: string | number | undefined | null): string {
  const s = String(val ?? '');
  if (/[",\n\r]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

const ADMIN_TOKEN_KEY = 'flexzo_admin_token_v1';

function readStoredToken(): string {
  try {
    return window.sessionStorage.getItem(ADMIN_TOKEN_KEY) || '';
  } catch {
    return '';
  }
}

function writeStoredToken(token: string): void {
  try {
    if (token) {
      window.sessionStorage.setItem(ADMIN_TOKEN_KEY, token);
    } else {
      window.sessionStorage.removeItem(ADMIN_TOKEN_KEY);
    }
  } catch {
    // Ignore storage errors in restricted environments
  }
}

export function AdminPage({
  onBackHome,
  onOpenDProfPage,
  onOpenModal,
}: AdminPageProps) {
  const [token, setToken] = useState<string>(() => readStoredToken());
  const [adminUsername, setAdminUsername] = useState<string>('');
  const [authStatus, setAuthStatus] = useState<AdminAuthStatus | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  const updateSessionToken = useCallback((nextToken: string) => {
    writeStoredToken(nextToken);
    setToken(nextToken);
  }, []);

  // Login / First-time setup form state
  const [formUsername, setFormUsername] = useState('');
  const [formPassword, setFormPassword] = useState('');
  const [formConfirmPassword, setFormConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');
  const [authSubmitting, setAuthSubmitting] = useState(false);

  // Dashboard data state
  const [callbacks, setCallbacks] = useState<CallbackSubmission[]>([]);
  const [nominations, setNominations] = useState<DProfSubmission[]>([]);
  const [dbConnected, setDbConnected] = useState(false);
  const [dbError, setDbError] = useState<string | null>(null);
  const [loadingData, setLoadingData] = useState(false);
  const [actionError, setActionError] = useState('');

  // UI filters
  const [activeTab, setActiveTab] = useState<AdminTab>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | SubmissionStatus>('All');
  const [selectedNomination, setSelectedNomination] = useState<DProfSubmission | null>(
    null
  );
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const loadAuthStatus = useCallback(async (currentToken: string) => {
    setCheckingAuth(true);
    try {
      const status = await fetchAdminAuthStatus(currentToken);
      setAuthStatus(status);
      setDbConnected(status.dbConnected);
      setDbError(status.dbError);
      if (status.authenticated && status.username) {
        setAdminUsername(status.username);
      } else if (currentToken) {
        updateSessionToken('');
        setAdminUsername('');
      }
    } catch {
      setAuthStatus({
        envConfigured: false,
        needsSetup: false,
        authenticated: false,
        username: null,
        dbConfigured: false,
        dbConnected: false,
        dbError: 'Could not reach the backend server.',
      });
    } finally {
      setCheckingAuth(false);
    }
  }, [updateSessionToken]);

  useEffect(() => {
    void loadAuthStatus(readStoredToken());
  }, [loadAuthStatus]);

  const loadSubmissions = useCallback(async (activeToken: string) => {
    if (!activeToken) return;
    setLoadingData(true);
    setActionError('');
    try {
      const data = await fetchAdminSubmissions(activeToken);
      setDbConnected(data.dbConnected);
      setDbError(data.dbError);
      if (data.dbConnected) {
        setCallbacks(data.callbacks);
        setNominations(data.nominations);
      } else {
        setCallbacks(loadCallbackSubmissions());
        setNominations(loadDProfSubmissions());
      }
    } catch (err) {
      if (err instanceof Error && err.message === 'UNAUTHORIZED') {
        updateSessionToken('');
        setAdminUsername('');
        setAuthError('Your session expired. Please sign in again.');
      } else {
        setActionError(err instanceof Error ? err.message : 'Could not load submissions.');
      }
    } finally {
      setLoadingData(false);
    }
  }, [updateSessionToken]);

  useEffect(() => {
    if (token) {
      void loadSubmissions(token);
    }
  }, [token, loadSubmissions]);

  useEffect(() => {
    if (!selectedNomination) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedNomination(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedNomination]);

  const handleAuthSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (authSubmitting) return;
    setAuthError('');

    const trimmedUser = formUsername.trim();
    if (trimmedUser.length < 3) {
      setAuthError('Please enter your username (at least 3 characters).');
      return;
    }
    if (formPassword.length < 6) {
      setAuthError('Password must be at least 6 characters.');
      return;
    }

    setAuthSubmitting(true);
    try {
      if (authStatus?.needsSetup) {
        if (formPassword !== formConfirmPassword) {
          setAuthError('Passwords do not match.');
          setAuthSubmitting(false);
          return;
        }
        const session = await setupAdminAccount(trimmedUser, formPassword);
        updateSessionToken(session.token);
        setAdminUsername(session.username);
        setAuthStatus((prev) =>
          prev
            ? { ...prev, needsSetup: false, authenticated: true, username: session.username }
            : prev
        );
      } else {
        const session = await loginAdmin(trimmedUser, formPassword);
        updateSessionToken(session.token);
        setAdminUsername(session.username);
      }
      setFormPassword('');
      setFormConfirmPassword('');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Sign in failed.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleLogout = () => {
    updateSessionToken('');
    setAdminUsername('');
    setCallbacks([]);
    setNominations([]);
    setSelectedNomination(null);
    setConfirmDeleteId(null);
    setAuthError('');
    void loadAuthStatus('');
  };

  const handleUpdateCallbackStatus = async (id: string, status: SubmissionStatus) => {
    setActionError('');
    if (!dbConnected) {
      setCallbacks(updateCallbackStatusLocal(id, status));
      return;
    }
    try {
      await updateCallbackStatusApi(token, id, status);
      setCallbacks((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status } : item))
      );
    } catch (err) {
      if (err instanceof Error && err.message === 'UNAUTHORIZED') {
        handleLogout();
      } else {
        setActionError(err instanceof Error ? err.message : 'Failed to update status.');
      }
    }
  };

  const handleDeleteCallback = async (id: string) => {
    setActionError('');
    if (!dbConnected) {
      setCallbacks(deleteCallbackSubmissionLocal(id));
      setConfirmDeleteId(null);
      return;
    }
    try {
      await deleteCallbackApi(token, id);
      setCallbacks((prev) => prev.filter((item) => item.id !== id));
      setConfirmDeleteId(null);
    } catch (err) {
      if (err instanceof Error && err.message === 'UNAUTHORIZED') {
        handleLogout();
      } else {
        setActionError(err instanceof Error ? err.message : 'Failed to delete submission.');
      }
    }
  };

  const handleUpdateDProfStatus = async (id: string, status: SubmissionStatus) => {
    setActionError('');
    if (!dbConnected) {
      setNominations(updateDProfStatusLocal(id, status));
      if (selectedNomination?.id === id) {
        setSelectedNomination({ ...selectedNomination, status });
      }
      return;
    }
    try {
      await updateDProfStatusApi(token, id, status);
      setNominations((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status } : item))
      );
      if (selectedNomination?.id === id) {
        setSelectedNomination({ ...selectedNomination, status });
      }
    } catch (err) {
      if (err instanceof Error && err.message === 'UNAUTHORIZED') {
        handleLogout();
      } else {
        setActionError(err instanceof Error ? err.message : 'Failed to update status.');
      }
    }
  };

  const handleDeleteNomination = async (id: string) => {
    setActionError('');
    if (!dbConnected) {
      setNominations(deleteDProfSubmissionLocal(id));
      if (selectedNomination?.id === id) setSelectedNomination(null);
      setConfirmDeleteId(null);
      return;
    }
    try {
      await deleteDProfApi(token, id);
      setNominations((prev) => prev.filter((item) => item.id !== id));
      if (selectedNomination?.id === id) setSelectedNomination(null);
      setConfirmDeleteId(null);
    } catch (err) {
      if (err instanceof Error && err.message === 'UNAUTHORIZED') {
        handleLogout();
      } else {
        setActionError(err instanceof Error ? err.message : 'Failed to delete nomination.');
      }
    }
  };

  const query = searchQuery.trim().toLowerCase();

  const filteredCallbacks = useMemo(() => {
    return callbacks.filter((item) => {
      if (statusFilter !== 'All' && item.status !== statusFilter) return false;
      if (!query) return true;
      return `${item.name} ${item.email} ${item.phone} ${item.context || ''} ${CATEGORY_LABELS[item.category]}`
        .toLowerCase()
        .includes(query);
    });
  }, [callbacks, query, statusFilter]);

  const filteredNominations = useMemo(() => {
    return nominations.filter((item) => {
      if (statusFilter !== 'All' && item.status !== statusFilter) return false;
      if (!query) return true;
      return `${item.referenceId} ${item.fullName} ${item.email} ${item.phone} ${item.currentRole} ${item.organization || ''} ${item.selectedArea} ${item.achievement}`
        .toLowerCase()
        .includes(query);
    });
  }, [nominations, query, statusFilter]);

  const totalCount = callbacks.length + nominations.length;
  const newCount =
    callbacks.filter((c) => c.status === 'New').length +
    nominations.filter((n) => n.status === 'New').length;

  const handleExportCsv = () => {
    const rows: string[] = [];

    if (activeTab === 'all' || activeTab === 'callbacks') {
      rows.push(
        ['Type', 'Name', 'Email', 'Phone', 'Request Category', 'Topic / Context', 'Status', 'Submitted At']
          .map(csvCell)
          .join(',')
      );
      filteredCallbacks.forEach((c) => {
        rows.push(
          [
            'Callback / Lead',
            c.name,
            c.email,
            c.phone,
            CATEGORY_LABELS[c.category],
            c.context || '',
            c.status,
            formatDateTime(c.submittedAt),
          ]
            .map(csvCell)
            .join(',')
        );
      });
    }

    if (activeTab === 'all' && filteredCallbacks.length > 0 && filteredNominations.length > 0) {
      rows.push('');
    }

    if (activeTab === 'all' || activeTab === 'dprof') {
      rows.push(
        [
          'Type',
          'Reference ID',
          'Full Name',
          'Email',
          'Phone',
          'Age',
          'Experience',
          'Role',
          'Organization',
          'Area of Recognition',
          'Achievement',
          'Profile URL',
          'Checklist Ready',
          'Attached Files',
          'Status',
          'Submitted At',
        ]
          .map(csvCell)
          .join(',')
      );
      filteredNominations.forEach((n) => {
        rows.push(
          [
            'D.Prof. Nomination',
            n.referenceId,
            n.fullName,
            n.email,
            n.phone,
            n.age || '',
            n.experience,
            n.currentRole,
            n.organization || '',
            n.selectedArea,
            n.achievement,
            n.profileUrl || '',
            `${n.checkedDocs.filter(Boolean).length}/4`,
            n.uploadedFiles.join('; '),
            n.status,
            formatDateTime(n.submittedAt),
          ]
            .map(csvCell)
            .join(',')
        );
      });
    }

    const blob = new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `flexzo-submissions-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // -------------------------------------------------------------------------
  // Unauthenticated View: Sign In or One-Time First-Run Setup
  // -------------------------------------------------------------------------
  if (!token) {
    const isSetup = Boolean(authStatus?.needsSetup);

    return (
      <div className="min-h-screen bg-[#faf9f5] text-[#1f2b24] pt-[100px] pb-16 px-4 flex flex-col items-center justify-center">
        <div className="w-full max-w-[440px]">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#02361c] hover:text-[#b88024] transition-colors cursor-pointer mb-5"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to FLEXZO Home
          </button>

          <div className="bg-white rounded-3xl border border-[#e2e8e4] shadow-[0_20px_50px_rgba(2,54,28,0.1)] overflow-hidden">
            <div className="bg-gradient-to-br from-[#02361c] via-[#062b18] to-[#081b3d] px-7 py-7 text-white text-center">
              <div className="w-12 h-12 rounded-2xl bg-white/10 border border-[#e3b864]/45 flex items-center justify-center mx-auto mb-3">
                <Lock className="w-6 h-6 text-[#e3b864]" />
              </div>
              <h1 className="font-serif-hero font-bold text-[24px]">
                {isSetup ? 'Set Up Admin Access' : 'FLEXZO Admin Sign In'}
              </h1>
              <p className="text-[13px] text-white/75 mt-1">
                {isSetup
                  ? 'Create your admin username and password for this preview.'
                  : 'Enter your admin credentials to view form submissions.'}
              </p>
            </div>

            <div className="p-7">
              {checkingAuth ? (
                <div className="py-8 text-center text-[14px] text-[#526158]">
                  Checking server configuration...
                </div>
              ) : (
                <form onSubmit={handleAuthSubmit} className="space-y-4" noValidate>
                  {isSetup && (
                    <div className="rounded-xl bg-[#f7f1e3] border border-[#e6d5a9] px-3.5 py-2.5 text-[12px] text-[#7a5416] leading-snug">
                      No server admin credentials are set yet. Claim your one-time admin login now, or set <strong>ADMIN_USERNAME</strong> and <strong>ADMIN_PASSWORD</strong> in Settings &rarr; Secrets before deploying.
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="admin-username"
                      className="block text-[12px] font-bold text-[#081b3d] mb-1.5"
                    >
                      Username
                    </label>
                    <input
                      id="admin-username"
                      type="text"
                      autoComplete="username"
                      value={formUsername}
                      onChange={(e) => setFormUsername(e.target.value)}
                      placeholder="Enter admin username"
                      className="w-full h-11 px-3.5 rounded-xl border border-[#cfd8d2] text-[14px] focus:outline-none focus:border-[#02361c] focus:ring-2 focus:ring-[#02361c]/15"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="admin-password"
                      className="block text-[12px] font-bold text-[#081b3d] mb-1.5"
                    >
                      Password
                    </label>
                    <div className="relative">
                      <input
                        id="admin-password"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete={isSetup ? 'new-password' : 'current-password'}
                        value={formPassword}
                        onChange={(e) => setFormPassword(e.target.value)}
                        placeholder="Enter password"
                        className="w-full h-11 pl-3.5 pr-11 rounded-xl border border-[#cfd8d2] text-[14px] focus:outline-none focus:border-[#02361c] focus:ring-2 focus:ring-[#02361c]/15"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#526158] hover:text-[#02361c] cursor-pointer"
                      >
                        {showPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {isSetup && (
                    <div>
                      <label
                        htmlFor="admin-password-confirm"
                        className="block text-[12px] font-bold text-[#081b3d] mb-1.5"
                      >
                        Confirm Password
                      </label>
                      <input
                        id="admin-password-confirm"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="new-password"
                        value={formConfirmPassword}
                        onChange={(e) => setFormConfirmPassword(e.target.value)}
                        placeholder="Re-enter password"
                        className="w-full h-11 px-3.5 rounded-xl border border-[#cfd8d2] text-[14px] focus:outline-none focus:border-[#02361c] focus:ring-2 focus:ring-[#02361c]/15"
                      />
                    </div>
                  )}

                  {authError && (
                    <p className="text-[12.5px] font-semibold text-red-700 bg-red-50 border border-red-200 px-3.5 py-2.5 rounded-xl">
                      {authError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={authSubmitting}
                    className="w-full h-12 rounded-full bg-[#02361c] hover:bg-[#06522c] disabled:opacity-60 text-white text-[14px] font-bold shadow-[0_8px_24px_rgba(2,54,28,0.28)] transition-colors cursor-pointer disabled:cursor-not-allowed"
                  >
                    {authSubmitting
                      ? isSetup
                        ? 'Saving Admin Access...'
                        : 'Signing In...'
                      : isSetup
                      ? 'Save & Open Dashboard'
                      : 'Sign In to Admin'}
                  </button>

                  {authStatus && !authStatus.dbConnected && (
                    <p className="text-[11.5px] text-[#526158] text-center pt-1">
                      MongoDB is not connected yet ({authStatus.dbError || 'MONGODB_URI not set'}). Add your MongoDB connection string in Secrets to sync submissions to Atlas.
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // Authenticated Admin Dashboard
  // -------------------------------------------------------------------------
  const showCallbacks = activeTab === 'all' || activeTab === 'callbacks';
  const showNominations = activeTab === 'all' || activeTab === 'dprof';

  const hasVisibleResults =
    (showCallbacks && filteredCallbacks.length > 0) ||
    (showNominations && filteredNominations.length > 0);

  return (
    <div className="min-h-screen bg-[#faf9f5] text-[#1f2b24] pt-[88px] md:pt-[100px] pb-16">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6">
          <div>
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#02361c] hover:text-[#b88024] transition-colors cursor-pointer mb-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to FLEXZO Home
            </button>
            <h1 className="font-serif-hero font-bold text-[28px] sm:text-[34px] text-[#081b3d] leading-tight">
              Admin Submissions Dashboard
            </h1>
            <p className="text-[14px] text-[#526158] mt-1">
              Signed in as <strong className="text-[#081b3d]">{adminUsername}</strong> · Manage Callback inquiries and D.Prof. Dubai 2027 nominations.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => void loadSubmissions(token)}
              disabled={loadingData}
              className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full border border-[#cfd8d2] bg-white text-[13px] font-semibold text-[#1f2b24] hover:bg-[#f4f6f4] disabled:opacity-50 transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingData ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            <button
              type="button"
              onClick={handleExportCsv}
              disabled={totalCount === 0}
              className="inline-flex items-center gap-2 h-10 px-4 rounded-full border border-[#02361c]/25 bg-white text-[13px] font-semibold text-[#02361c] hover:bg-[#f0f5f2] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Export CSV
            </button>
            <button
              type="button"
              onClick={() => onOpenModal({ type: 'callback', defaultTopic: 'Advisor Callback' })}
              className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-[#02361c] hover:bg-[#06522c] text-white text-[13px] font-semibold transition-colors cursor-pointer"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              New Callback
            </button>
            <button
              type="button"
              onClick={onOpenDProfPage}
              className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-[#b88024] hover:bg-[#d4a246] text-white text-[13px] font-semibold transition-colors cursor-pointer"
            >
              <Award className="w-3.5 h-3.5" />
              D.Prof. Form
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full border border-[#e2e8e4] bg-white text-[13px] font-semibold text-[#526158] hover:text-red-700 hover:border-red-200 hover:bg-red-50 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          </div>
        </div>

        {/* Summary KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-2xl border border-[#e2e8e4] p-5 shadow-sm">
            <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#526158]">
              Total Submissions
            </p>
            <p className="font-serif-hero font-bold text-[32px] text-[#081b3d] mt-1 tabular-nums">
              {totalCount}
            </p>
            <p className="text-[12px] text-[#738077] mt-0.5">All captured entries</p>
          </div>
          <div className="bg-white rounded-2xl border border-[#e2e8e4] p-5 shadow-sm">
            <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#02361c]">
              Callback &amp; Leads
            </p>
            <p className="font-serif-hero font-bold text-[32px] text-[#02361c] mt-1 tabular-nums">
              {callbacks.length}
            </p>
            <p className="text-[12px] text-[#738077] mt-0.5">Callbacks, syllabus, sign ups</p>
          </div>
          <div className="bg-white rounded-2xl border border-[#e2e8e4] p-5 shadow-sm">
            <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#9a6b19]">
              D.Prof. Nominations
            </p>
            <p className="font-serif-hero font-bold text-[32px] text-[#b88024] mt-1 tabular-nums">
              {nominations.length}
            </p>
            <p className="text-[12px] text-[#738077] mt-0.5">Dubai 2027 applications</p>
          </div>
          <div className="bg-white rounded-2xl border border-[#e6d5a9] p-5 shadow-sm bg-gradient-to-br from-white to-[#f7f1e3]/60">
            <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#7a5416]">
              New / Unreviewed
            </p>
            <p className="font-serif-hero font-bold text-[32px] text-[#081b3d] mt-1 tabular-nums">
              {newCount}
            </p>
            <p className="text-[12px] text-[#7a5416]/80 mt-0.5">Awaiting follow-up</p>
          </div>
        </div>

        {/* MongoDB Status Notice */}
        <div
          className={`flex items-center gap-2.5 text-[12.5px] mb-5 rounded-xl px-4 py-2.5 border ${
            dbConnected
              ? 'bg-[#eef6f1] border-[#cce3d4] text-[#02361c]'
              : 'bg-[#f7f1e3] border-[#e6d5a9] text-[#7a5416]'
          }`}
        >
          <Database className="w-4 h-4 shrink-0" />
          {dbConnected ? (
            <span>
              <strong>MongoDB Atlas connected.</strong> All form submissions are synced securely with your database.
            </span>
          ) : (
            <span>
              <strong>Showing browser-local fallback.</strong> {dbError || 'Configure MONGODB_URI in Secrets/.env to connect MongoDB Atlas.'}
            </span>
          )}
        </div>

        {actionError && (
          <div className="text-[13px] font-semibold text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-2.5 mb-5">
            {actionError}
          </div>
        )}

        {/* Controls: Tabs + Search + Status */}
        <div className="bg-white rounded-2xl border border-[#e2e8e4] p-4 shadow-sm mb-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'all', label: `All (${totalCount})` },
                { id: 'callbacks', label: `Callback & Leads (${callbacks.length})` },
                { id: 'dprof', label: `D.Prof. Nominations (${nominations.length})` },
              ] as { id: AdminTab; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-full text-[13px] font-semibold transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-[#02361c] text-white'
                    : 'bg-[#f4f6f4] text-[#33423a] hover:bg-[#e7ede9]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <div className="relative flex-1 sm:w-[270px]">
              <Search className="w-4 h-4 text-[#738077] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search name, phone, area, ref..."
                className="w-full h-10 pl-9 pr-3.5 rounded-full border border-[#cfd8d2] text-[13px] focus:outline-none focus:border-[#02361c] focus:ring-2 focus:ring-[#02361c]/15"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'All' | SubmissionStatus)}
              aria-label="Filter by status"
              className="h-10 px-3.5 rounded-full border border-[#cfd8d2] bg-white text-[13px] font-medium text-[#1f2b24] focus:outline-none focus:border-[#02361c]"
            >
              <option value="All">All Statuses</option>
              {STATUS_OPTIONS.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Empty State */}
        {!loadingData && !hasVisibleResults && (
          <div className="bg-white rounded-3xl border border-[#e2e8e4] p-12 text-center shadow-sm">
            <div className="w-16 h-16 rounded-full bg-[#f7f1e3] flex items-center justify-center mx-auto mb-4">
              <Inbox className="w-8 h-8 text-[#b88024]" />
            </div>
            <h2 className="font-serif-hero font-bold text-[22px] text-[#081b3d]">
              {totalCount === 0 ? 'No submissions yet' : 'No matching submissions'}
            </h2>
            <p className="text-[14px] text-[#526158] mt-1.5 max-w-[440px] mx-auto">
              {totalCount === 0
                ? 'Submit a Request Callback form or a D.Prof. Nomination Application and it will appear here immediately.'
                : 'Try clearing your search query or switching the status filter.'}
            </p>
            {totalCount === 0 && (
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenModal({ type: 'callback', defaultTopic: 'Advisor Callback' })}
                  className="px-6 py-2.5 rounded-full bg-[#02361c] hover:bg-[#06522c] text-white text-[13px] font-semibold cursor-pointer"
                >
                  Open Request Callback Form
                </button>
                <button
                  type="button"
                  onClick={onOpenDProfPage}
                  className="px-6 py-2.5 rounded-full bg-[#b88024] hover:bg-[#d4a246] text-white text-[13px] font-semibold cursor-pointer"
                >
                  Open D.Prof. Nomination Form
                </button>
              </div>
            )}
          </div>
        )}

        <div className="space-y-8">
          {/* D.Prof. Nominations Table */}
          {showNominations && filteredNominations.length > 0 && (
            <section className="bg-white rounded-3xl border border-[#e2e8e4] shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-[#edf1ee] flex items-center justify-between gap-3 bg-[#fdfbf6]">
                <div className="flex items-center gap-2.5">
                  <Award className="w-5 h-5 text-[#b88024]" />
                  <h2 className="font-serif-hero font-bold text-[20px] text-[#081b3d]">
                    D.Prof. Nomination Submissions
                  </h2>
                </div>
                <span className="text-[12px] font-bold text-[#9a6b19] bg-[#f7f1e3] px-3 py-1 rounded-full">
                  {filteredNominations.length} record{filteredNominations.length === 1 ? '' : 's'}
                </span>
              </div>

              {/* Mobile Card View */}
              <div className="md:hidden divide-y divide-[#edf1ee]">
                {filteredNominations.map((item) => {
                  const readyCount = item.checkedDocs.filter(Boolean).length;
                  const isConfirming = confirmDeleteId === item.id;
                  return (
                    <div key={item.id} className="p-4 space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-[12px] font-bold text-[#081b3d] tabular-nums">
                            {item.referenceId}
                          </p>
                          <p className="text-[11px] text-[#738077]">
                            {formatDateTime(item.submittedAt)}
                          </p>
                        </div>
                        <select
                          value={item.status}
                          onChange={(e) =>
                            void handleUpdateDProfStatus(
                              item.id,
                              e.target.value as SubmissionStatus
                            )
                          }
                          aria-label={`Status for ${item.fullName}`}
                          className={`text-[11px] font-bold px-2.5 py-1 rounded-full border cursor-pointer focus:outline-none shrink-0 ${STATUS_STYLES[item.status]}`}
                        >
                          {STATUS_OPTIONS.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <p className="font-bold text-[15px] text-[#1f2b24]">{item.fullName}</p>
                        <p className="text-[12.5px] font-medium text-[#526158]">
                          {item.currentRole}
                          {item.organization ? ` · ${item.organization}` : ''} ({item.experience})
                        </p>
                        <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-[#404e45]">
                          <a href={`mailto:${item.email}`} className="hover:text-[#02361c] inline-flex items-center gap-1 break-all">
                            <Mail className="w-3.5 h-3.5 text-[#738077] shrink-0" />
                            {item.email}
                          </a>
                          <a href={`tel:${item.phone.replace(/\s+/g, '')}`} className="hover:text-[#02361c] inline-flex items-center gap-1">
                            <Phone className="w-3.5 h-3.5 text-[#738077] shrink-0" />
                            {item.phone}
                          </a>
                        </div>
                      </div>

                      <div className="rounded-xl bg-[#faf9f5] border border-[#edf1ee] p-3">
                        <p className="text-[12px] font-semibold text-[#02361c]">
                          {item.selectedArea}
                        </p>
                        <p className="text-[12px] text-[#526158] line-clamp-2 mt-0.5">
                          {item.achievement}
                        </p>
                        <div className="mt-2 flex items-center gap-2">
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#7a5416] bg-[#f7f1e3] px-2 py-0.5 rounded-full">
                            <ClipboardCheck className="w-3 h-3" />
                            {readyCount} / 4 Docs
                          </span>
                          {item.uploadedFiles.length > 0 && (
                            <span className="text-[11px] text-[#526158]">
                              {item.uploadedFiles.length} file{item.uploadedFiles.length === 1 ? '' : 's'}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => setSelectedNomination(item)}
                          className="flex-1 h-9 px-3 rounded-xl bg-[#02361c] hover:bg-[#06522c] text-white text-[12px] font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          View Details
                        </button>
                        <a
                          href={`https://wa.me/${toWaNumber(item.phone)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Chat on WhatsApp"
                          className="h-9 w-9 rounded-xl border border-[#d4dfd7] text-[#02361c] hover:bg-[#e8f3ed] inline-flex items-center justify-center shrink-0"
                        >
                          <MessageCircle className="w-4 h-4" />
                        </a>
                        {isConfirming ? (
                          <button
                            type="button"
                            onClick={() => void handleDeleteNomination(item.id)}
                            className="h-9 px-3 rounded-xl bg-red-600 text-white text-[11px] font-bold cursor-pointer shrink-0"
                          >
                            Confirm
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(item.id)}
                            title="Delete submission"
                            className="h-9 w-9 rounded-xl border border-[#e6e6e6] text-[#738077] hover:text-red-600 hover:border-red-200 hover:bg-red-50 inline-flex items-center justify-center cursor-pointer shrink-0"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Desktop Table View */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[920px]">
                  <thead>
                    <tr className="border-b border-[#edf1ee] text-[11px] font-bold uppercase tracking-wider text-[#526158] bg-[#fafbfa]">
                      <th className="py-3.5 px-5">Ref ID &amp; Date</th>
                      <th className="py-3.5 px-5">Nominee</th>
                      <th className="py-3.5 px-5">Role &amp; Organization</th>
                      <th className="py-3.5 px-5">Area of Recognition</th>
                      <th className="py-3.5 px-5">Checklist</th>
                      <th className="py-3.5 px-5">Status</th>
                      <th className="py-3.5 px-5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#edf1ee] text-[13.5px]">
                    {filteredNominations.map((item) => {
                      const readyCount = item.checkedDocs.filter(Boolean).length;
                      const isConfirming = confirmDeleteId === item.id;
                      return (
                        <tr key={item.id} className="hover:bg-[#faf9f5]/80 transition-colors">
                          <td className="py-4 px-5 align-top whitespace-nowrap">
                            <p className="font-bold text-[#081b3d] tabular-nums">
                              {item.referenceId}
                            </p>
                            <p className="text-[12px] text-[#738077] mt-0.5">
                              {formatDateTime(item.submittedAt)}
                            </p>
                          </td>
                          <td className="py-4 px-5 align-top">
                            <p className="font-bold text-[#1f2b24]">{item.fullName}</p>
                            <p className="text-[12px] text-[#526158] mt-0.5">{item.email}</p>
                            <p className="text-[12px] text-[#526158]">{item.phone}</p>
                          </td>
                          <td className="py-4 px-5 align-top">
                            <p className="font-semibold text-[#1f2b24]">{item.currentRole}</p>
                            <p className="text-[12px] text-[#526158]">
                              {item.organization || '—'} · {item.experience}
                            </p>
                          </td>
                          <td className="py-4 px-5 align-top max-w-[220px]">
                            <p className="font-medium text-[#02361c] leading-snug">
                              {item.selectedArea}
                            </p>
                            <p className="text-[12px] text-[#738077] line-clamp-1 mt-0.5">
                              {item.achievement}
                            </p>
                          </td>
                          <td className="py-4 px-5 align-top whitespace-nowrap">
                            <span className="inline-flex items-center gap-1 text-[12px] font-bold text-[#7a5416] bg-[#f7f1e3] px-2.5 py-1 rounded-full">
                              <ClipboardCheck className="w-3.5 h-3.5" />
                              {readyCount} / 4
                            </span>
                            {item.uploadedFiles.length > 0 && (
                              <p className="text-[11px] text-[#526158] mt-1">
                                {item.uploadedFiles.length} file{item.uploadedFiles.length === 1 ? '' : 's'}
                              </p>
                            )}
                          </td>
                          <td className="py-4 px-5 align-top">
                            <select
                              value={item.status}
                              onChange={(e) =>
                                void handleUpdateDProfStatus(
                                  item.id,
                                  e.target.value as SubmissionStatus
                                )
                              }
                              aria-label={`Status for ${item.fullName}`}
                              className={`text-[12px] font-bold px-2.5 py-1.5 rounded-full border cursor-pointer focus:outline-none ${STATUS_STYLES[item.status]}`}
                            >
                              {STATUS_OPTIONS.map((status) => (
                                <option key={status} value={status}>
                                  {status}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="py-4 px-5 align-top text-right whitespace-nowrap">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => setSelectedNomination(item)}
                                title="View full nomination"
                                className="h-8 px-3 rounded-lg bg-[#02361c] hover:bg-[#06522c] text-white text-[12px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                              >
                                <Eye className="w-3.5 h-3.5" />
                                View
                              </button>
                              <a
                                href={`https://wa.me/${toWaNumber(item.phone)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                title="Chat on WhatsApp"
                                className="w-8 h-8 rounded-lg border border-[#d4dfd7] text-[#02361c] hover:bg-[#e8f3ed] inline-flex items-center justify-center"
                              >
                                <MessageCircle className="w-3.5 h-3.5" />
                              </a>
                              {isConfirming ? (
                                <button
                                  type="button"
                                  onClick={() => void handleDeleteNomination(item.id)}
                                  className="h-8 px-2.5 rounded-lg bg-red-600 text-white text-[11px] font-bold cursor-pointer"
                                >
                                  Confirm
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(item.id)}
                                  title="Delete submission"
                                  className="w-8 h-8 rounded-lg border border-[#e6e6e6] text-[#738077] hover:text-red-600 hover:border-red-200 hover:bg-red-50 inline-flex items-center justify-center cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Callback & Lead Submissions Table */}
          {showCallbacks && filteredCallbacks.length > 0 && (
            <section className="bg-white rounded-3xl border border-[#e2e8e4] shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-[#edf1ee] flex items-center justify-between gap-3 bg-[#f7faf8]">
                <div className="flex items-center gap-2.5">
                  <PhoneCall className="w-5 h-5 text-[#02361c]" />
                  <h2 className="font-serif-hero font-bold text-[20px] text-[#081b3d]">
                    Request Callback &amp; Lead Submissions
                  </h2>
                </div>
                <span className="text-[12px] font-bold text-[#02361c] bg-[#e6f0ea] px-3 py-1 rounded-full">
                  {filteredCallbacks.length} record{filteredCallbacks.length === 1 ? '' : 's'}
                </span>
              </div>

              {/* Mobile Card View */}
              <div className="md:hidden divide-y divide-[#edf1ee]">
                {filteredCallbacks.map((item) => {
                  const isConfirming = confirmDeleteId === item.id;
                  return (
                    <div key={item.id} className="p-4 space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <span className="inline-block text-[11px] font-semibold bg-[#eef2ef] text-[#02361c] px-2.5 py-0.5 rounded-full">
                            {CATEGORY_LABELS[item.category]}
                          </span>
                          <p className="text-[11px] text-[#738077] mt-1">
                            {formatDateTime(item.submittedAt)}
                          </p>
                        </div>
                        <select
                          value={item.status}
                          onChange={(e) =>
                            void handleUpdateCallbackStatus(
                              item.id,
                              e.target.value as SubmissionStatus
                            )
                          }
                          aria-label={`Status for ${item.name}`}
                          className={`text-[11px] font-bold px-2.5 py-1 rounded-full border cursor-pointer focus:outline-none shrink-0 ${STATUS_STYLES[item.status]}`}
                        >
                          {STATUS_OPTIONS.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <p className="font-bold text-[15px] text-[#1f2b24]">{item.name}</p>
                        <p className="text-[12.5px] text-[#526158] mt-0.5">
                          {item.context || 'General Inquiry'}
                        </p>
                        <div className="mt-2 flex flex-col gap-1 text-[12.5px] text-[#404e45]">
                          <a
                            href={`mailto:${item.email}`}
                            className="hover:text-[#02361c] inline-flex items-center gap-1.5 break-all"
                          >
                            <Mail className="w-3.5 h-3.5 text-[#738077] shrink-0" />
                            {item.email}
                          </a>
                          <a
                            href={`tel:${item.phone.replace(/\s+/g, '')}`}
                            className="hover:text-[#02361c] inline-flex items-center gap-1.5"
                          >
                            <Phone className="w-3.5 h-3.5 text-[#738077] shrink-0" />
                            {item.phone}
                          </a>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 pt-1">
                        <a
                          href={`https://wa.me/${toWaNumber(item.phone)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 h-9 px-3 rounded-xl border border-[#d4dfd7] text-[#02361c] hover:bg-[#e8f3ed] text-[12px] font-semibold inline-flex items-center justify-center gap-1.5"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          WhatsApp
                        </a>
                        {isConfirming ? (
                          <button
                            type="button"
                            onClick={() => void handleDeleteCallback(item.id)}
                            className="h-9 px-3 rounded-xl bg-red-600 text-white text-[11px] font-bold cursor-pointer shrink-0"
                          >
                            Confirm
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(item.id)}
                            title="Delete submission"
                            className="h-9 w-9 rounded-xl border border-[#e6e6e6] text-[#738077] hover:text-red-600 hover:border-red-200 hover:bg-red-50 inline-flex items-center justify-center cursor-pointer shrink-0"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Desktop Table View */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[820px]">
                  <thead>
                    <tr className="border-b border-[#edf1ee] text-[11px] font-bold uppercase tracking-wider text-[#526158] bg-[#fafbfa]">
                      <th className="py-3.5 px-5">Date &amp; Time</th>
                      <th className="py-3.5 px-5">Full Name</th>
                      <th className="py-3.5 px-5">Contact</th>
                      <th className="py-3.5 px-5">Request Type</th>
                      <th className="py-3.5 px-5">Topic / Program</th>
                      <th className="py-3.5 px-5">Status</th>
                      <th className="py-3.5 px-5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#edf1ee] text-[13.5px]">
                    {filteredCallbacks.map((item) => {
                      const isConfirming = confirmDeleteId === item.id;
                      return (
                        <tr key={item.id} className="hover:bg-[#faf9f5]/80 transition-colors">
                          <td className="py-4 px-5 align-top whitespace-nowrap text-[12px] text-[#526158]">
                            {formatDateTime(item.submittedAt)}
                          </td>
                          <td className="py-4 px-5 align-top font-bold text-[#1f2b24]">
                            {item.name}
                          </td>
                          <td className="py-4 px-5 align-top">
                            <div className="flex flex-col gap-0.5 text-[12.5px] text-[#404e45]">
                              <a
                                href={`mailto:${item.email}`}
                                className="hover:text-[#02361c] inline-flex items-center gap-1.5"
                              >
                                <Mail className="w-3.5 h-3.5 text-[#738077]" />
                                {item.email}
                              </a>
                              <a
                                href={`tel:${item.phone.replace(/\s+/g, '')}`}
                                className="hover:text-[#02361c] inline-flex items-center gap-1.5"
                              >
                                <Phone className="w-3.5 h-3.5 text-[#738077]" />
                                {item.phone}
                              </a>
                            </div>
                          </td>
                          <td className="py-4 px-5 align-top whitespace-nowrap">
                            <span className="inline-block text-[12px] font-semibold bg-[#eef2ef] text-[#02361c] px-2.5 py-1 rounded-full">
                              {CATEGORY_LABELS[item.category]}
                            </span>
                          </td>
                          <td className="py-4 px-5 align-top max-w-[240px] text-[13px] text-[#404e45]">
                            {item.context || 'General Inquiry'}
                          </td>
                          <td className="py-4 px-5 align-top">
                            <select
                              value={item.status}
                              onChange={(e) =>
                                void handleUpdateCallbackStatus(
                                  item.id,
                                  e.target.value as SubmissionStatus
                                )
                              }
                              aria-label={`Status for ${item.name}`}
                              className={`text-[12px] font-bold px-2.5 py-1.5 rounded-full border cursor-pointer focus:outline-none ${STATUS_STYLES[item.status]}`}
                            >
                              {STATUS_OPTIONS.map((status) => (
                                <option key={status} value={status}>
                                  {status}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="py-4 px-5 align-top text-right whitespace-nowrap">
                            <div className="inline-flex items-center gap-1.5">
                              <a
                                href={`https://wa.me/${toWaNumber(item.phone)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                title="Chat on WhatsApp"
                                className="w-8 h-8 rounded-lg border border-[#d4dfd7] text-[#02361c] hover:bg-[#e8f3ed] inline-flex items-center justify-center"
                              >
                                <MessageCircle className="w-3.5 h-3.5" />
                              </a>
                              {isConfirming ? (
                                <button
                                  type="button"
                                  onClick={() => void handleDeleteCallback(item.id)}
                                  className="h-8 px-2.5 rounded-lg bg-red-600 text-white text-[11px] font-bold cursor-pointer"
                                >
                                  Confirm
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(item.id)}
                                  title="Delete submission"
                                  className="w-8 h-8 rounded-lg border border-[#e6e6e6] text-[#738077] hover:text-red-600 hover:border-red-200 hover:bg-red-50 inline-flex items-center justify-center cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          )}
        </div>
      </div>

      {/* D.Prof. Full Nomination Detail Modal */}
      {selectedNomination && (
        <div
          className="fixed inset-0 z-[110] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedNomination(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[680px] max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl border border-[#e2e8e4] animate-modal-in"
          >
            <div className="sticky top-0 bg-white/95 backdrop-blur-sm border-b border-[#edf1ee] px-6 py-4 flex items-start justify-between gap-4 z-10">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#9a6b19]">
                  {selectedNomination.referenceId} · {formatDateTime(selectedNomination.submittedAt)}
                </p>
                <h3 className="font-serif-hero font-bold text-[24px] text-[#081b3d] mt-0.5">
                  {selectedNomination.fullName}
                </h3>
                <p className="text-[13px] text-[#526158]">
                  {selectedNomination.currentRole}
                  {selectedNomination.organization ? ` · ${selectedNomination.organization}` : ''}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedNomination(null)}
                aria-label="Close detail modal"
                className="w-9 h-9 rounded-full border border-[#e2e8e4] flex items-center justify-center text-[#526158] hover:bg-[#f5f5f5] cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-5 text-[14px]">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 bg-[#faf9f5] rounded-2xl p-4 border border-[#e8ebe9]">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#738077]">
                    Area of Recognition
                  </p>
                  <p className="font-bold text-[#02361c] mt-0.5">
                    {selectedNomination.selectedArea}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#738077]">
                    Experience &amp; Age
                  </p>
                  <p className="font-semibold text-[#1f2b24] mt-0.5">
                    {selectedNomination.experience}
                    {selectedNomination.age ? ` · Age ${selectedNomination.age}` : ''}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#738077]">
                    Email
                  </p>
                  <a
                    href={`mailto:${selectedNomination.email}`}
                    className="font-medium text-[#081b3d] hover:underline mt-0.5 block break-all"
                  >
                    {selectedNomination.email}
                  </a>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#738077]">
                    WhatsApp / Mobile
                  </p>
                  <a
                    href={`tel:${selectedNomination.phone.replace(/\s+/g, '')}`}
                    className="font-medium text-[#081b3d] hover:underline mt-0.5 block"
                  >
                    {selectedNomination.phone}
                  </a>
                </div>
              </div>

              <div>
                <p className="text-[12px] font-bold uppercase tracking-wider text-[#081b3d] mb-1.5">
                  Key Achievement / Contribution
                </p>
                <div className="rounded-2xl bg-[#f8faf8] border border-[#e2e8e4] p-4 text-[#33423a] leading-relaxed whitespace-pre-wrap">
                  {selectedNomination.achievement}
                </div>
              </div>

              {selectedNomination.profileUrl && /^https?:\/\//i.test(
                selectedNomination.profileUrl.startsWith('http')
                  ? selectedNomination.profileUrl
                  : `https://${selectedNomination.profileUrl}`
              ) && (
                <div>
                  <p className="text-[12px] font-bold uppercase tracking-wider text-[#081b3d] mb-1">
                    LinkedIn / Website
                  </p>
                  <a
                    href={
                      selectedNomination.profileUrl.startsWith('http')
                        ? selectedNomination.profileUrl
                        : `https://${selectedNomination.profileUrl}`
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#02361c] font-semibold hover:underline break-all"
                  >
                    {selectedNomination.profileUrl}
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </div>
              )}

              <div>
                <p className="text-[12px] font-bold uppercase tracking-wider text-[#081b3d] mb-2">
                  Document Checklist ({selectedNomination.checkedDocs.filter(Boolean).length} / 4)
                </p>
                <ul className="space-y-1.5">
                  {CHECKLIST_LABELS.map((label, idx) => {
                    const ready = Boolean(selectedNomination.checkedDocs[idx]);
                    return (
                      <li
                        key={label}
                        className={`flex items-start gap-2 text-[13px] ${
                          ready ? 'text-[#166534] font-medium' : 'text-[#738077]'
                        }`}
                      >
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            ready ? 'text-[#16a34a]' : 'text-[#cbd5e1]'
                          }`}
                        />
                        <span>{label}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {selectedNomination.uploadedFiles.length > 0 && (
                <div>
                  <p className="text-[12px] font-bold uppercase tracking-wider text-[#081b3d] mb-2">
                    Attached Filenames
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedNomination.uploadedFiles.map((fn) => (
                      <span
                        key={fn}
                        className="inline-flex items-center gap-1.5 text-[12px] font-medium bg-[#eef2ef] text-[#02361c] px-3 py-1.5 rounded-lg"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        {fn}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-4 border-t border-[#edf1ee] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-[12px] font-bold text-[#526158]">Status:</span>
                  <select
                    value={selectedNomination.status}
                    onChange={(e) =>
                      void handleUpdateDProfStatus(
                        selectedNomination.id,
                        e.target.value as SubmissionStatus
                      )
                    }
                    className={`text-[12px] font-bold px-3 py-1.5 rounded-full border cursor-pointer focus:outline-none ${STATUS_STYLES[selectedNomination.status]}`}
                  >
                    {STATUS_OPTIONS.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center gap-2.5">
                  <a
                    href={`https://wa.me/${toWaNumber(selectedNomination.phone)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-10 px-5 rounded-full bg-[#02361c] hover:bg-[#06522c] text-white text-[13px] font-bold inline-flex items-center gap-1.5"
                  >
                    <MessageCircle className="w-4 h-4 text-[#e3b864]" />
                    WhatsApp Nominee
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedNomination(null)}
                    className="h-10 px-5 rounded-full border border-[#d4d4d4] text-[13px] font-semibold text-[#333333] hover:bg-[#f5f5f5] cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
