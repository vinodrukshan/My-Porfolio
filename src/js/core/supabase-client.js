/**
 * Lightweight Zero-Dependency Supabase REST, Auth & Storage Client.
 * Enables true multi-device cloud persistence, authenticated admin access,
 * and permanent HTTPS asset hosting when Supabase credentials are configured.
 */

const CONFIG_STORAGE_KEY = 'vr_portfolio_cloud_config_v1';
const SESSION_STORAGE_KEY = 'vr_portfolio_cloud_session_v1';

export function getCloudConfig() {
  try {
    const raw = localStorage.getItem(CONFIG_STORAGE_KEY);
    if (!raw) return { url: '', anonKey: '', bucket: 'portfolio-media' };
    const parsed = JSON.parse(raw);
    return {
      url: (parsed.url || '').replace(/\/+$/, ''),
      anonKey: parsed.anonKey || '',
      bucket: parsed.bucket || 'portfolio-media',
    };
  } catch {
    return { url: '', anonKey: '', bucket: 'portfolio-media' };
  }
}

export function saveCloudConfig({ url, anonKey, bucket = 'portfolio-media' }) {
  const clean = {
    url: (url || '').trim().replace(/\/+$/, ''),
    anonKey: (anonKey || '').trim(),
    bucket: (bucket || 'portfolio-media').trim() || 'portfolio-media',
  };
  localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(clean));
  return clean;
}

export function isCloudConfigured() {
  const cfg = getCloudConfig();
  return Boolean(cfg.url && cfg.anonKey);
}

export function getCloudSession() {
  try {
    const raw = localStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;
    const session = JSON.parse(raw);
    if (!session?.access_token) return null;
    return session;
  } catch {
    return null;
  }
}

export function clearCloudSession() {
  localStorage.removeItem(SESSION_STORAGE_KEY);
}

function buildHeaders(extra = {}, useAuth = false) {
  const cfg = getCloudConfig();
  const session = getCloudSession();
  const token = useAuth && session?.access_token ? session.access_token : cfg.anonKey;
  return {
    apikey: cfg.anonKey,
    Authorization: `Bearer ${token}`,
    ...extra,
  };
}

export async function signInWithPassword(email, password) {
  const cfg = getCloudConfig();
  if (!cfg.url || !cfg.anonKey) {
    throw new Error('Configure Supabase Project URL and Anon Key first.');
  }

  const res = await fetch(`${cfg.url}/auth/v1/token?grant_type=password`, {
    method: 'POST',
    headers: {
      apikey: cfg.anonKey,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, password }),
  });

  const payload = await res.json();
  if (!res.ok) {
    throw new Error(payload.error_description || payload.msg || 'Authentication failed');
  }

  localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(payload));
  return payload;
}

export async function signOutCloud() {
  const cfg = getCloudConfig();
  const session = getCloudSession();
  if (cfg.url && cfg.anonKey && session?.access_token) {
    try {
      await fetch(`${cfg.url}/auth/v1/logout`, {
        method: 'POST',
        headers: buildHeaders({}, true),
      });
    } catch {
      // Ignore network errors during logout
    }
  }
  clearCloudSession();
}

export async function fetchPortfolioStateFromCloud() {
  const cfg = getCloudConfig();
  if (!cfg.url || !cfg.anonKey) return null;

  const res = await fetch(
    `${cfg.url}/rest/v1/portfolio_state?id=eq.main&select=data,updated_at`,
    {
      headers: buildHeaders({ Accept: 'application/json' }, false),
    },
  );
  if (!res.ok) {
    throw new Error(`Cloud fetch failed (${res.status})`);
  }
  const rows = await res.json();
  return rows?.[0]?.data || null;
}

export async function pushPortfolioStateToCloud(data) {
  const cfg = getCloudConfig();
  const session = getCloudSession();
  if (!cfg.url || !cfg.anonKey) {
    throw new Error('Supabase is not configured.');
  }
  if (!session?.access_token) {
    throw new Error('Please sign in to Supabase Admin before publishing to cloud.');
  }

  const res = await fetch(`${cfg.url}/rest/v1/portfolio_state?on_conflict=id`, {
    method: 'POST',
    headers: buildHeaders(
      {
        'Content-Type': 'application/json',
        Prefer: 'resolution=merge-duplicates,return=representation',
      },
      true,
    ),
    body: JSON.stringify({
      id: 'main',
      data,
      updated_at: new Date().toISOString(),
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Cloud save failed (${res.status}): ${errText}`);
  }
  return res.json();
}

export async function uploadFileToCloudStorage(file, folder = 'uploads') {
  const cfg = getCloudConfig();
  const session = getCloudSession();
  if (!cfg.url || !cfg.anonKey || !session?.access_token) {
    throw new Error('Authenticated Supabase session required for cloud storage uploads.');
  }

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const objectPath = `${folder}/${Date.now()}_${safeName}`;
  const res = await fetch(`${cfg.url}/storage/v1/object/${cfg.bucket}/${objectPath}`, {
    method: 'POST',
    headers: buildHeaders(
      {
        'Content-Type': file.type || 'application/octet-stream',
        'x-upsert': 'true',
      },
      true,
    ),
    body: file,
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Storage upload failed (${res.status}): ${errText}`);
  }

  return `${cfg.url}/storage/v1/object/public/${cfg.bucket}/${objectPath}`;
}

export async function submitContactMessageToCloud({ name, email, subject, message }) {
  const cfg = getCloudConfig();
  if (!cfg.url || !cfg.anonKey) return false;

  const res = await fetch(`${cfg.url}/rest/v1/contact_messages`, {
    method: 'POST',
    headers: buildHeaders({ 'Content-Type': 'application/json' }, false),
    body: JSON.stringify({ name, email, subject, message }),
  });
  return res.ok;
}
