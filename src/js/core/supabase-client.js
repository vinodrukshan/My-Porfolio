/**
 * Lightweight Zero-Dependency Supabase REST, Auth & Storage Client.
 * Supports Vite env vars (VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY, VITE_SUPABASE_BUCKET)
 * and runtime configuration, plus server-verified Admin Auth + RLS enforcement.
 */

const CONFIG_STORAGE_KEY = 'vr_portfolio_cloud_config_v1';
const SESSION_STORAGE_KEY = 'vr_portfolio_cloud_session_v1';

function getEnvConfig() {
  const env = typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env : {};
  return {
    url: (env.VITE_SUPABASE_URL || '').trim().replace(/\/+$/, ''),
    anonKey: (env.VITE_SUPABASE_ANON_KEY || '').trim(),
    bucket: (env.VITE_SUPABASE_BUCKET || '').trim(),
  };
}

export function getCloudConfig() {
  const envCfg = getEnvConfig();
  try {
    const raw = localStorage.getItem(CONFIG_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return {
      url: (envCfg.url || parsed.url || '').replace(/\/+$/, ''),
      anonKey: envCfg.anonKey || parsed.anonKey || '',
      bucket: envCfg.bucket || parsed.bucket || 'portfolio-media',
      fromEnv: Boolean(envCfg.url && envCfg.anonKey),
    };
  } catch {
    return {
      url: envCfg.url,
      anonKey: envCfg.anonKey,
      bucket: envCfg.bucket || 'portfolio-media',
      fromEnv: Boolean(envCfg.url && envCfg.anonKey),
    };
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
  const headers = {
    apikey: cfg.anonKey,
    ...extra,
  };
  if (useAuth && session?.access_token) {
    headers.Authorization = `Bearer ${session.access_token}`;
  } else if (cfg.anonKey && !cfg.anonKey.startsWith('sb_publishable_')) {
    headers.Authorization = `Bearer ${cfg.anonKey}`;
  }
  return headers;
}

async function fetchAuthUser(cfg, accessToken) {
  const res = await fetch(`${cfg.url}/auth/v1/user`, {
    headers: {
      apikey: cfg.anonKey,
      Authorization: `Bearer ${accessToken}`,
    },
  });
  if (!res.ok) return null;
  return res.json();
}

async function refreshSessionToken(cfg, refreshToken) {
  if (!refreshToken) return null;
  const res = await fetch(`${cfg.url}/auth/v1/token?grant_type=refresh_token`, {
    method: 'POST',
    headers: {
      apikey: cfg.anonKey,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ refresh_token: refreshToken }),
  });
  if (!res.ok) return null;
  const nextSession = await res.json();
  if (!nextSession?.access_token) return null;
  localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(nextSession));
  return nextSession;
}

async function readErrorMessage(res) {
  try {
    const body = await res.json();
    return body?.message || body?.error_description || body?.msg || body?.hint || res.statusText;
  } catch {
    return res.statusText || `HTTP ${res.status}`;
  }
}

async function checkAdminMembership(cfg, accessToken, userId) {
  if (!accessToken || !userId) {
    throw new Error('Missing access token or user ID for admin verification.');
  }

  // Primary check: call SECURITY DEFINER public.is_admin() via PostgREST RPC (uses auth.uid())
  const rpcRes = await fetch(`${cfg.url}/rest/v1/rpc/is_admin`, {
    method: 'POST',
    headers: {
      apikey: cfg.anonKey,
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: '{}',
  });

  if (rpcRes.ok) {
    const result = await rpcRes.json();
    return result === true;
  }

  // Fallback check: query public.admin_users directly under authenticated RLS
  const tableRes = await fetch(
    `${cfg.url}/rest/v1/admin_users?user_id=eq.${encodeURIComponent(userId)}&select=user_id`,
    {
      headers: {
        apikey: cfg.anonKey,
        Authorization: `Bearer ${accessToken}`,
        Accept: 'application/json',
      },
    },
  );

  if (tableRes.ok) {
    const rows = await tableRes.json();
    return Array.isArray(rows) && rows.length > 0;
  }

  const rpcErr = await readErrorMessage(rpcRes);
  const tableErr = await readErrorMessage(tableRes);
  throw new Error(
    `Admin verification failed (RPC ${rpcRes.status}: ${rpcErr}; table ${tableRes.status}: ${tableErr})`,
  );
}

/**
 * Verifies the current Supabase session against the server and checks
 * `public.is_admin()` / `public.admin_users` membership. Never trusts client-side state alone.
 */
export async function verifyAdminSession() {
  const cfg = getCloudConfig();
  if (!cfg.url || !cfg.anonKey) {
    return { authorized: false, reason: 'not_configured' };
  }

  let session = getCloudSession();
  if (!session?.access_token) {
    return { authorized: false, reason: 'no_session' };
  }

  try {
    let user = await fetchAuthUser(cfg, session.access_token);
    if (!user && session.refresh_token) {
      session = await refreshSessionToken(cfg, session.refresh_token);
      if (session?.access_token) {
        user = await fetchAuthUser(cfg, session.access_token);
      }
    }

    if (!user?.id) {
      clearCloudSession();
      return { authorized: false, reason: 'invalid_session' };
    }

    const isAdmin = await checkAdminMembership(cfg, session.access_token, user.id);
    if (!isAdmin) {
      await signOutCloud();
      return { authorized: false, reason: 'not_admin' };
    }

    return { authorized: true, user, session };
  } catch (err) {
    return { authorized: false, reason: 'verification_error', error: err.message };
  }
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

  const accessToken = payload?.access_token || payload?.session?.access_token;
  if (!accessToken) {
    throw new Error('Supabase authentication did not return an access token.');
  }

  const normalizedSession = payload?.access_token ? payload : { ...payload.session, user: payload.user };
  localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(normalizedSession));

  // Verify the signed-in user is registered in public.admin_users
  const userId =
    normalizedSession?.user?.id || (await fetchAuthUser(cfg, accessToken))?.id;

  let isAdmin = false;
  try {
    isAdmin = await checkAdminMembership(cfg, accessToken, userId);
  } catch (err) {
    await signOutCloud();
    throw err;
  }

  if (!isAdmin) {
    await signOutCloud();
    throw new Error(
      'Access denied: your account is not listed in public.admin_users.',
    );
  }

  return normalizedSession;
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
      updated_by: session.user?.id || null,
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
