import { AccessControlConfig } from "../types";

const STORAGE_KEY = "tcf_access_control_config";
const UNLOCKED_SESSION_KEY = "tcf_unlocked_session_data";

export interface UnlockedSession {
  keyId: string;
  keyCode?: string;
  username?: string;
  role: "admin" | "candidate";
  label: string;
  isPremium?: boolean;
  unlockedAt: number;
}

export const DEFAULT_ACCESS_CONFIG: AccessControlConfig = {
  isEnabled: true,
  isLocked: true,
  masterPin: "1234",
  candidatePasscode: "TCF2026",
  allowGeneralPasscode: true,
  allowedTimeWindow: {
    enabled: false,
    startTime: "08:00",
    endTime: "20:00",
  },
  autoLockMinutes: 0,
  realExamPassCodes: [],
  candidateAccessKeys: [
    { id: "key-1", code: "7890", label: "Candidat Élève 1", active: true },
    { id: "key-2", code: "CANADA", label: "Session Examen 2026", active: true },
  ],
};

function mergeCandidateKeys(primaryKeys: any[] = [], secondaryKeys: any[] = []) {
  const map = new Map<string, any>();
  for (const k of primaryKeys) {
    if (k && (k.id || k.code)) {
      const keyId = k.id || `code-${k.code}`;
      map.set(keyId, { ...k });
    }
  }
  for (const k of secondaryKeys) {
    if (k && (k.id || k.code)) {
      const keyId = k.id || `code-${k.code}`;
      if (!map.has(keyId)) {
        map.set(keyId, { ...k });
      } else {
        const existing = map.get(keyId);
        map.set(keyId, {
          ...k,
          ...existing,
          boundDeviceId: existing.boundDeviceId || k.boundDeviceId,
          boundDeviceName: existing.boundDeviceName || k.boundDeviceName,
          boundAt: existing.boundAt || k.boundAt,
        });
      }
    }
  }
  return Array.from(map.values());
}

export function loadAccessConfig(): AccessControlConfig {
  if (typeof window === "undefined") return DEFAULT_ACCESS_CONFIG;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return DEFAULT_ACCESS_CONFIG;
    const parsed = JSON.parse(saved);
    const keys = Array.isArray(parsed.candidateAccessKeys)
      ? parsed.candidateAccessKeys
      : DEFAULT_ACCESS_CONFIG.candidateAccessKeys;
    const passCodes = Array.isArray(parsed.realExamPassCodes) ? parsed.realExamPassCodes : [];
    return {
      ...DEFAULT_ACCESS_CONFIG,
      ...parsed,
      candidateAccessKeys: keys,
      realExamPassCodes: passCodes,
    };
  } catch (err) {
    console.error("Failed to load access config:", err);
    return DEFAULT_ACCESS_CONFIG;
  }
}

export function saveAccessConfig(config: AccessControlConfig): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  } catch (err) {
    console.error("Failed to save access config:", err);
  }
}

let transientAdminPin = "";

export function setTransientAdminPin(pin: string): void {
  transientAdminPin = String(pin || "").trim();
}

export function getAdminHeaders(extra: Record<string, string> = {}): Record<string, string> {
  const session = getUnlockedSession();
  const pin =
    (session?.role === "admin" ? String(session.keyCode || "").trim() : "") ||
    transientAdminPin;
  return pin ? { ...extra, "X-Admin-Pin": pin } : { ...extra };
}

/**
 * Fetches the authoritative central access config from server and updates localStorage cache.
 */
export async function fetchAccessConfigServer(): Promise<AccessControlConfig> {
  const localCfg = loadAccessConfig();
  try {
    const res = await fetch("/api/access-control/config?_t=" + Date.now(), {
      cache: "no-store",
      headers: getAdminHeaders({ "Pragma": "no-cache" }),
    });
    if (res.ok) {
      const serverConfig = await res.json();
      const authoritative: AccessControlConfig = {
        ...DEFAULT_ACCESS_CONFIG,
        ...serverConfig,
        realExamPassCodes: Array.isArray(serverConfig.realExamPassCodes) ? serverConfig.realExamPassCodes : [],
        candidateAccessKeys: Array.isArray(serverConfig.candidateAccessKeys) ? serverConfig.candidateAccessKeys : [],
      };
      saveAccessConfig(authoritative);
      return authoritative;
    }
  } catch (err) {
    console.warn("Could not fetch server access config, falling back to local:", err);
  }
  return localCfg;
}

/**
 * Saves ONLY security settings (masterPin, isEnabled, isLocked, timeWindow, etc.) to central server
 * without touching candidateAccessKeys or realExamPassCodes.
 */
export async function saveAccessSettingsServer(
  config: AccessControlConfig
): Promise<{ success: boolean; config?: AccessControlConfig; error?: string }> {
  try {
    const res = await fetch("/api/access-control/settings", {
      method: "POST",
      headers: getAdminHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify({ settings: config }),
    });
    const data = await res.json().catch(() => null);
    if (res.ok && data?.config) {
      saveAccessConfig(data.config);
      return { success: true, config: data.config };
    }
    return { success: false, error: data?.error || "Impossible d'enregistrer les paramètres de sécurité." };
  } catch (err) {
    console.warn("Could not save access settings to server:", err);
    return { success: false, error: "Erreur réseau lors de l'enregistrement des paramètres." };
  }
}

/**
 * Legacy config save wrapper (defaults to settings-only on server to protect candidate & passcode lists).
 */
export async function saveAccessConfigServer(config: AccessControlConfig): Promise<AccessControlConfig> {
  const res = await saveAccessSettingsServer(config);
  if (res.success && res.config) {
    return res.config;
  }
  return config;
}

/**
 * Unbinds a candidate access key from its locked device on the server.
 */
export async function unbindDeviceServer(keyId: string): Promise<AccessControlConfig | null> {
  try {
    const res = await fetch("/api/access-control/unbind", {
      method: "POST",
      headers: getAdminHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify({ keyId }),
    });
    if (res.ok) {
      const data = await res.json();
      if (data.config) {
        saveAccessConfig(data.config);
        return data.config;
      }
    }
  } catch (err) {
    console.error("Could not unbind device on server:", err);
  }
  return null;
}

/**
 * Unbinds all candidate access keys from their locked devices on the server.
 */
export async function unbindAllDevicesServer(): Promise<AccessControlConfig | null> {
  try {
    const res = await fetch("/api/access-control/unbind-all", {
      method: "POST",
      headers: getAdminHeaders({ "Content-Type": "application/json" }),
    });
    if (res.ok) {
      const data = await res.json();
      if (data.config) {
        saveAccessConfig(data.config);
        return data.config;
      }
    }
  } catch (err) {
    console.error("Could not unbind all devices on server:", err);
  }
  return null;
}

/**
 * Validates credentials (login/password or code) against the central server.
 * Automatically binds user to device fingerprint on first use.
 */
export async function validatePasscodeServer(
  credentials: string | { username?: string; password?: string; inputCode?: string; passCode?: string },
  localConfig?: AccessControlConfig
): Promise<{
  valid: boolean;
  role: "admin" | "candidate" | "none";
  label?: string;
  keyId?: string;
  keyCode?: string;
  username?: string;
  isPremium?: boolean;
  usedPassCode?: boolean;
  isBlockedByOtherDevice?: boolean;
  isDeactivated?: boolean;
  boundDeviceName?: string;
  isNewlyBound?: boolean;
  errorReason?: string;
  updatedConfig?: AccessControlConfig;
  config?: AccessControlConfig;
}> {
  const device = getOrCreateDeviceId();
  const payload = typeof credentials === "string"
    ? { inputCode: credentials, deviceId: device.deviceId, deviceName: device.deviceName }
    : { ...credentials, deviceId: device.deviceId, deviceName: device.deviceName };

  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch("/api/access-control/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const contentType = res.headers.get("content-type") || "";
      if (contentType.includes("application/json")) {
        const data = await res.json().catch(() => null);
        if (data && typeof data.valid === "boolean") {
          if (data.config) {
            saveAccessConfig(data.config);
          }
          return data;
        }
      }
      if (attempt === 0 && (res.status >= 500 || !contentType.includes("application/json"))) {
        await new Promise((r) => setTimeout(r, 900));
        continue;
      }
    } catch (err) {
      if (attempt === 0) {
        await new Promise((r) => setTimeout(r, 900));
        continue;
      }
      console.warn("Server validation offline, falling back to local:", err);
    }
  }

  // If user entered a Pass Code and server couldn't be reached, do NOT silently fall back to local password check
  if (typeof credentials !== "string" && credentials.passCode) {
    return {
      valid: false,
      role: "none",
      errorReason: "Impossible de joindre le serveur pour vérifier le Code Pass. Veuillez réessayer dans un instant.",
    };
  }

  // Fallback to local validation for PIN/candidate passcode when offline
  const cfg = localConfig || loadAccessConfig();
  const code = typeof credentials === "string" ? credentials : credentials.inputCode || credentials.username || "";
  return validatePasscode(code, cfg);
}

/**
 * Registers a new candidate user account on the server.
 */
export async function registerUserServer(data: {
  username: string;
  password: string;
  fullName: string;
  passCode?: string;
}): Promise<{ success: boolean; user?: any; config?: AccessControlConfig; error?: string }> {
  const device = getOrCreateDeviceId();
  const rawUser = data.username.trim();
  const cleanUser = rawUser.replace(/\s+/g, "").toLowerCase();

  let lastStatus: number | null = null;

  const payload = {
    username: cleanUser,
    password: data.password.trim(),
    fullName: data.fullName.trim() || cleanUser,
    passCode: data.passCode?.trim() || undefined,
    deviceId: device.deviceId,
    deviceName: device.deviceName,
  };

  const tryRegisterEndpoints = async (signal: AbortSignal) => {
    const endpoints = [
      "/api/access-control/register",
      "/api/access-control/signup",
      "/api/access-control/register-candidate",
    ];
    for (const ep of endpoints) {
      const r = await fetch(ep, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(payload),
        signal,
      });
      if (r.status !== 404) return r;
    }
    return null;
  };

  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 15000);

      const res = await tryRegisterEndpoints(controller.signal);
      clearTimeout(timeoutId);

      // If all /register aliases returned 404 (older published snapshot), fallback to /candidate/create + optional passCode upgrade
      if (!res) {
        lastStatus = 404;
        try {
          const createRes = await fetch("/api/access-control/candidate/create", {
            method: "POST",
            headers: { "Content-Type": "application/json", "Accept": "application/json" },
            body: JSON.stringify({
              fullName: payload.fullName,
              username: payload.username,
              password: payload.password,
              isPremium: false,
            }),
          });
          const createJson = await createRes.json().catch(() => null);
          if (createRes.ok && createJson?.success && createJson?.candidate) {
            let finalUser = createJson.candidate;
            let finalCfg = createJson.config;
            if (payload.passCode) {
              const upg = await upgradeUserToPremiumServer({
                keyId: finalUser.id,
                username: finalUser.username || payload.username,
                promoCode: payload.passCode,
              });
              if (!upg.success) {
                return {
                  success: false,
                  error:
                    upg.error ||
                    "Compte créé, mais le Code Pass n'a pas pu être validé sur cette version du lien. Connectez-vous puis entrez le Code Pass.",
                };
              }
              if (upg.user) finalUser = { ...finalUser, ...upg.user, isPremium: true };
              if (upg.config) finalCfg = upg.config;
            }
            if (finalCfg) saveAccessConfig(finalCfg);
            return { success: true, user: finalUser, config: finalCfg };
          }
          if (createJson?.error && createRes.status >= 400 && createRes.status < 500 && createRes.status !== 404) {
            return { success: false, error: createJson.error };
          }
        } catch {
          // continue to friendly error
        }
        return {
          success: false,
          error:
            "Ce lien partagé utilise une version précédente du serveur. Veuillez actualiser le partage (Republier) ou ouvrir l'application principale.",
        };
      }

      lastStatus = res.status;

      const contentType = res.headers.get("content-type") || "";
      const json = contentType.includes("application/json") ? await res.json().catch(() => null) : null;

      if (res.ok && json && json.success) {
        if (json.config) saveAccessConfig(json.config);
        return { success: true, user: json.user, config: json.config };
      }
      // Definitive validation / business-logic error (e.g. duplicate username, invalid passCode) -> do not retry
      if (json && json.error && res.status >= 400 && res.status < 500) {
        const errText = String(json.error);
        return {
          success: false,
          error: errText.toLowerCase().includes("api introuvable")
            ? "Ce lien partagé utilise une version précédente du serveur. Veuillez actualiser le partage ou ouvrir l'application principale."
            : errText,
        };
      }
      // Transient 5xx or non-JSON proxy response during server wakeup -> retry
      if (attempt < 2) {
        await new Promise((r) => setTimeout(r, 900 * (attempt + 1)));
        continue;
      }
      if (json && json.error) {
        return { success: false, error: json.error };
      }
    } catch (err: any) {
      console.warn(`Erreur réseau lors de l'inscription (tentative ${attempt + 1}/3):`, err);
      if (attempt < 2) {
        await new Promise((r) => setTimeout(r, 900 * (attempt + 1)));
        continue;
      }
      return {
        success: false,
        error: "Connexion au serveur interrompue lors de la création du compte. Veuillez réessayer.",
      };
    }
  }

  return {
    success: false,
    error: lastStatus
      ? `Impossible de joindre le serveur d'inscription (code ${lastStatus}). Veuillez réessayer dans quelques secondes.`
      : "Impossible de joindre le serveur d'inscription. Veuillez réessayer dans quelques secondes.",
  };
}

/**
 * Real-time check to verify if the active session user is still active (not deactivated by admin).
 */
export async function verifySessionServer(session: UnlockedSession | null): Promise<{
  valid: boolean;
  active: boolean;
  isPremium?: boolean;
  isDeactivated?: boolean;
  configVersion?: number;
  errorReason?: string;
}> {
  if (!session) return { valid: false, active: false };
  if (session.role === "admin") return { valid: true, active: true, isPremium: true };

  try {
    const res = await fetch("/api/access-control/verify-session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        keyId: session.keyId,
        keyCode: session.keyCode,
        username: session.username,
        label: session.label,
        role: session.role,
        userData: session,
      }),
    });
    if (res.ok) {
      return await res.json();
    }
  } catch (e) {
    // Network offline, fallback to cached config
  }

  const config = loadAccessConfig();
  const valid = isSessionStillValid(session, config);
  return { valid, active: valid, isDeactivated: !valid };
}

/**
 * Upgrades a candidate account to Premium (paid real exam mode) for 1 month.
 */
export async function upgradeUserToPremiumServer(data: {
  keyId?: string;
  username?: string;
  promoCode?: string;
  paymentMethod?: string;
  paymentDetails?: any;
}): Promise<{
  success: boolean;
  isPremium?: boolean;
  validUntil?: string;
  validUntilLabel?: string;
  user?: any;
  config?: AccessControlConfig;
  error?: string;
  message?: string;
}> {
  const device = getOrCreateDeviceId();
  const payload = {
    ...data,
    deviceId: device.deviceId,
    deviceName: device.deviceName,
  };

  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 15000);

      const res = await fetch("/api/access-control/upgrade-premium", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      clearTimeout(timeoutId);

      const contentType = res.headers.get("content-type") || "";
      const json = contentType.includes("application/json") ? await res.json().catch(() => null) : null;

      if (res.ok && json && json.success) {
        if (json.config) {
          saveAccessConfig(json.config);
        }
        const current = getUnlockedSession();
        saveUnlockedSession({
          keyId: json.user?.id || current?.keyId || "user-" + Date.now(),
          keyCode: json.user?.code || current?.keyCode || "",
          username: json.user?.username || current?.username,
          role: current?.role || "candidate",
          label: json.user?.label || current?.label || "Candidat",
          isPremium: true,
          unlockedAt: current?.unlockedAt || Date.now(),
        });
        return {
          success: true,
          isPremium: true,
          validUntil: json.validUntil,
          validUntilLabel: json.validUntilLabel,
          user: json.user,
          config: json.config,
          message: json.message,
        };
      }

      if (res.status === 404 && data.promoCode) {
        // Fallback to /api/access-control/validate if an older gateway/revision doesn't expose /upgrade-premium
        try {
          const valRes = await fetch("/api/access-control/validate", {
            method: "POST",
            headers: { "Content-Type": "application/json", "Accept": "application/json" },
            body: JSON.stringify({
              username: data.username,
              passCode: data.promoCode,
              inputCode: data.promoCode,
              deviceId: device.deviceId,
              deviceName: device.deviceName,
            }),
          });
          const valJson = await valRes.json().catch(() => null);
          if (valRes.ok && valJson?.valid && valJson?.isPremium) {
            if (valJson.config) saveAccessConfig(valJson.config);
            const current = getUnlockedSession();
            saveUnlockedSession({
              keyId: valJson.keyId || current?.keyId || "user-" + Date.now(),
              keyCode: valJson.keyCode || current?.keyCode || data.promoCode,
              username: valJson.username || current?.username,
              role: current?.role || "candidate",
              label: valJson.label || current?.label || "Candidat",
              isPremium: true,
              unlockedAt: current?.unlockedAt || Date.now(),
            });
            return {
              success: true,
              isPremium: true,
              user: { id: valJson.keyId, code: valJson.keyCode, username: valJson.username, label: valJson.label, isPremium: true },
              config: valJson.config,
              message: "Code pass validé et accès Examen Réel activé !",
            };
          }
          if (valJson && (valJson.errorReason || valJson.error)) {
            return { success: false, error: valJson.errorReason || valJson.error };
          }
        } catch {
          // continue standard error handling
        }
      }

      if (json && json.error && res.status >= 400 && res.status < 500) {
        const errText = String(json.error);
        return {
          success: false,
          error:
            res.status === 404 || errText.toLowerCase().includes("api introuvable")
              ? "Service d'activation momentanément inaccessible sur ce lien. Rechargez la page ou réessayez depuis la connexion par Code Pass."
              : errText,
        };
      }

      if (attempt < 2 && (res.status >= 500 || !contentType.includes("application/json"))) {
        await new Promise((r) => setTimeout(r, 800 * (attempt + 1)));
        continue;
      }

      return { success: false, error: (json && json.error) || "Code pass invalide ou expiré." };
    } catch (e) {
      if (attempt < 2) {
        await new Promise((r) => setTimeout(r, 800 * (attempt + 1)));
        continue;
      }
      return { success: false, error: "Erreur de communication avec le serveur. Veuillez réessayer." };
    }
  }
  return { success: false, error: "Erreur de communication avec le serveur. Veuillez réessayer." };
}

export function saveUnlockedSession(session: UnlockedSession): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(UNLOCKED_SESSION_KEY, JSON.stringify(session));
  } catch (err) {
    console.error("Failed to save unlocked session:", err);
  }
}

export function getUnlockedSession(): UnlockedSession | null {
  if (typeof window === "undefined") return null;
  try {
    const saved = localStorage.getItem(UNLOCKED_SESSION_KEY);
    if (!saved) return null;
    return JSON.parse(saved) as UnlockedSession;
  } catch (err) {
    return null;
  }
}

export function clearUnlockedSession(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(UNLOCKED_SESSION_KEY);
  } catch (err) {
    console.error("Failed to clear unlocked session:", err);
  }
}

export interface DeviceInfo {
  deviceId: string;
  deviceName: string;
}

/**
 * Returns or generates a persistent unique device ID for this browser/device,
 * along with a user-friendly browser and OS label.
 */
export function getOrCreateDeviceId(): DeviceInfo {
  if (typeof window === "undefined") {
    return { deviceId: "server-device", deviceName: "Appareil Inconnu" };
  }

  let deviceId = localStorage.getItem("tcf_device_fingerprint_id");
  if (!deviceId) {
    deviceId = "dev-" + Math.random().toString(36).substring(2, 10) + "-" + Date.now().toString(36);
    localStorage.setItem("tcf_device_fingerprint_id", deviceId);
  }

  const ua = navigator.userAgent;
  let browser = "Navigateur";
  if (ua.includes("Firefox")) browser = "Firefox";
  else if (ua.includes("SamsungBrowser")) browser = "Samsung";
  else if (ua.includes("Opera") || ua.includes("OPR")) browser = "Opera";
  else if (ua.includes("Edge") || ua.includes("Edg")) browser = "Edge";
  else if (ua.includes("Chrome")) browser = "Chrome";
  else if (ua.includes("Safari")) browser = "Safari";

  let os = "Appareil";
  if (ua.includes("Win")) os = "Windows";
  else if (ua.includes("Mac")) os = "macOS";
  else if (ua.includes("Linux")) os = "Linux";
  else if (ua.includes("Android")) os = "Android";
  else if (ua.includes("iPhone") || ua.includes("iPad")) os = "iOS";

  const deviceName = `${browser} (${os})`;
  return { deviceId, deviceName };
}

/**
 * Checks if a previously unlocked session key is still valid in current access control rules.
 * If the key/user was deleted or deactivated, returns false.
 */
export function isSessionStillValid(
  session: UnlockedSession | null,
  config: AccessControlConfig
): boolean {
  if (!session) return false;

  // Admin match: reject immediately if server returned redacted public config (invalid PIN or unauthenticated)
  if (session.role === "admin") {
    if (config.isPublicRedacted) return false;
    return (
      (session.keyCode || "").trim() === config.masterPin.trim() &&
      (session.keyId === "master" || session.username === "admin")
    );
  }

  // Candidate check
  if (session.role === "candidate") {
    // If it was unlocked via general candidate passcode
    if (session.keyId === "general") {
      if (config.allowGeneralPasscode === false) return false;
      if (config.isPublicRedacted) return true;
      return (session.keyCode || "").trim().toUpperCase() === config.candidatePasscode.trim().toUpperCase();
    }

    // When public config is redacted, candidateAccessKeys is intentionally empty;
    // real-time deactivation is enforced via SSE candidate:updated & verifySessionServer.
    if (config.isPublicRedacted) {
      return true;
    }

    // If unlocked via specific candidate account
    const key = config.candidateAccessKeys?.find(
      (k) =>
        k.id === session.keyId ||
        (session.username && k.username && k.username.toLowerCase() === session.username.toLowerCase()) ||
        (session.keyCode && k.code !== undefined && String(k.code).trim().toUpperCase() === String(session.keyCode).trim().toUpperCase())
    );

    // Key must exist AND be strictly active (if deactivated, returns false)
    if (!key || key.active === false) {
      return false;
    }

    // Single-device verification: only if explicitly strictly enforced in config
    if ((config as any).enforceSingleDevice === true) {
      const currentDevice = getOrCreateDeviceId();
      if (key.boundDeviceId && currentDevice.deviceId && key.boundDeviceId !== currentDevice.deviceId) {
        return false;
      }
    }
    return true;
  }

  return false;
}

export function isTimeWindowRestricted(config: AccessControlConfig): boolean {
  if (!config.isEnabled || !config.allowedTimeWindow?.enabled) return false;

  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  const [startH, startM] = config.allowedTimeWindow.startTime.split(":").map(Number);
  const [endH, endM] = config.allowedTimeWindow.endTime.split(":").map(Number);

  const startMinutes = startH * 60 + (startM || 0);
  const endMinutes = endH * 60 + (endM || 0);

  if (startMinutes <= endMinutes) {
    return currentMinutes < startMinutes || currentMinutes > endMinutes;
  } else {
    // Overnight range (e.g. 22:00 to 06:00)
    return currentMinutes < startMinutes && currentMinutes > endMinutes;
  }
}

export function validatePasscode(
  inputCode: string,
  config: AccessControlConfig
): {
  valid: boolean;
  role: "admin" | "candidate" | "none";
  label?: string;
  keyId?: string;
  keyCode?: string;
  username?: string;
  isPremium?: boolean;
  isBlockedByOtherDevice?: boolean;
  boundDeviceName?: string;
  isNewlyBound?: boolean;
  errorReason?: string;
  updatedConfig?: AccessControlConfig;
} {
  const clean = (inputCode || "").trim();
  if (!clean) return { valid: false, role: "none" };

  if (clean.toUpperCase() === config.masterPin.trim().toUpperCase()) {
    return {
      valid: true,
      role: "admin",
      label: "Administrateur",
      keyId: "master",
      keyCode: config.masterPin,
      username: "admin",
      isPremium: true,
    };
  }

  if (
    (config.allowGeneralPasscode ?? true) &&
    clean.toUpperCase() === config.candidatePasscode.trim().toUpperCase()
  ) {
    return {
      valid: true,
      role: "candidate",
      label: "Code Candidat Général",
      keyId: "general",
      keyCode: config.candidatePasscode,
    };
  }

  const keys = Array.isArray(config.candidateAccessKeys) ? config.candidateAccessKeys : [];
  const foundKeyIndex = keys.findIndex(
    (k) =>
      k &&
      k.active !== false &&
      ((k.code !== undefined && String(k.code).trim().toUpperCase() === clean.toUpperCase()) ||
       (k.username !== undefined && String(k.username).trim().toLowerCase() === clean.toLowerCase()))
  );

  if (foundKeyIndex !== -1) {
    const key = keys[foundKeyIndex];
    const device = getOrCreateDeviceId();

    // Check single-device exclusivity (only when explicitly enforced by admin)
    if ((config as any).enforceSingleDevice === true && key.boundDeviceId && device.deviceId && key.boundDeviceId !== device.deviceId) {
      return {
        valid: false,
        role: "none",
        isBlockedByOtherDevice: true,
        boundDeviceName: key.boundDeviceName || "un autre appareil",
        errorReason: `Ce code d'accès est déjà verrouillé sur un autre appareil (${key.boundDeviceName || "Appareil déjà lié"}). Chaque code est strictement utilisable sur un seul et unique appareil.`,
      };
    }

    const nowStr = new Date().toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

    const isNewlyBound = !key.boundDeviceId;
    const boundDeviceId = key.boundDeviceId || device.deviceId;
    const boundDeviceName = key.boundDeviceName || device.deviceName;
    const boundAt = key.boundAt || nowStr;

    // Update last connection record & binding
    const updatedKeys = [...keys];
    updatedKeys[foundKeyIndex] = {
      ...key,
      active: true,
      boundDeviceId,
      boundDeviceName,
      boundAt,
      lastUsedDeviceId: device.deviceId,
      lastUsedDeviceName: device.deviceName,
      lastUsedAt: nowStr,
    };
    const newConfig = {
      ...config,
      candidateAccessKeys: updatedKeys,
    };
    saveAccessConfig(newConfig);

    return {
      valid: true,
      role: "candidate",
      label: key.label || "Candidat",
      keyId: key.id || `key-${key.code}`,
      keyCode: String(key.code),
      isNewlyBound,
      boundDeviceName,
      updatedConfig: newConfig,
    };
  }

  return {
    valid: false,
    role: "none",
    errorReason: "Code d'accès incorrect ou non reconnu. Veuillez vérifier votre saisie.",
  };
}

/**
 * Creates a candidate user atomically on server (Admin action)
 */
export async function createCandidateServer(payload: {
  fullName: string;
  username?: string;
  password?: string;
  isPremium?: boolean;
}): Promise<{ success: boolean; candidate?: any; config?: AccessControlConfig; error?: string }> {
  try {
    const res = await fetch("/api/access-control/candidate/create", {
      method: "POST",
      headers: getAdminHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (res.ok && data.success) {
      if (data.config) {
        saveAccessConfig(data.config);
      }
      return { success: true, candidate: data.candidate, config: data.config };
    }
    return { success: false, error: data.error || "Erreur lors de la création du candidat." };
  } catch (err) {
    return { success: false, error: "Erreur réseau lors de la création du candidat." };
  }
}

export interface ServerMutationResult {
  success: boolean;
  config?: AccessControlConfig;
  candidate?: any;
  error?: string;
}

/**
 * Toggles candidate active status instantly on server
 */
export async function toggleCandidateActiveServer(
  id: string,
  active: boolean
): Promise<ServerMutationResult> {
  try {
    const res = await fetch("/api/access-control/candidate/toggle-active", {
      method: "POST",
      headers: getAdminHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify({ id, active }),
    });
    const data = await res.json().catch(() => null);
    if (res.ok && data?.success && data?.config) {
      saveAccessConfig(data.config);
      return { success: true, config: data.config, candidate: data.candidate };
    }
    return {
      success: false,
      error: data?.error || `Erreur serveur (${res.status}) lors de la modification du statut du compte.`,
    };
  } catch (err) {
    console.error("Error toggling candidate active:", err);
    return { success: false, error: "Erreur réseau lors de l'activation/désactivation du compte." };
  }
}

/**
 * Toggles candidate real exam premium access instantly on server
 */
export async function toggleCandidatePremiumServer(
  id: string,
  isPremium: boolean
): Promise<ServerMutationResult> {
  try {
    const res = await fetch("/api/access-control/candidate/toggle-premium", {
      method: "POST",
      headers: getAdminHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify({ id, isPremium }),
    });
    const data = await res.json().catch(() => null);
    if (res.ok && data?.success && data?.config) {
      saveAccessConfig(data.config);
      return { success: true, config: data.config, candidate: data.candidate };
    }
    return {
      success: false,
      error: data?.error || `Erreur serveur (${res.status}) lors de la modification de l'accès Examen Réel.`,
    };
  } catch (err) {
    console.error("Error toggling candidate premium:", err);
    return { success: false, error: "Erreur réseau lors de la modification de l'accès Examen Réel." };
  }
}

/**
 * Permanently deletes candidate on server
 */
export async function deleteCandidateServer(id: string): Promise<ServerMutationResult> {
  try {
    const res = await fetch("/api/access-control/candidate/delete", {
      method: "POST",
      headers: getAdminHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify({ id }),
    });
    const data = await res.json().catch(() => null);
    if (res.ok && data?.success && data?.config) {
      saveAccessConfig(data.config);
      return { success: true, config: data.config };
    }
    return {
      success: false,
      error: data?.error || `Erreur serveur (${res.status}) lors de la suppression du candidat.`,
    };
  } catch (err) {
    console.error("Error deleting candidate:", err);
    return { success: false, error: "Erreur réseau lors de la suppression du candidat." };
  }
}

/**
 * Sends heartbeat to keep candidate online status fresh in supervisor dashboard
 */
export async function sendCandidateHeartbeat(session: UnlockedSession): Promise<void> {
  if (!session || session.role === "admin") return;
  const device = getOrCreateDeviceId();
  try {
    await fetch("/api/access-control/heartbeat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        keyId: session.keyId,
        username: session.username,
        deviceId: device.deviceId,
        deviceName: device.deviceName,
      }),
    });
  } catch (e) {
    // silent
  }
}

/**
 * Submits a payment declaration (Orange Money, MTN Mobile Money or Bank Transfer) for supervisor validation.
 */
export async function submitPaymentDeclarationServer(data: {
  candidateId?: string;
  username?: string;
  paymentMethod: "orange_money" | "mtn_momo" | "bank_transfer" | "interac" | "card";
  senderName: string;
  senderPhone?: string;
  transactionReference: string;
}): Promise<{
  success: boolean;
  isPremium?: boolean;
  user?: any;
  config?: AccessControlConfig;
  paymentRequest?: any;
  message?: string;
  error?: string;
}> {
  const device = getOrCreateDeviceId();
  try {
    const res = await fetch("/api/access-control/payment/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...data,
        deviceId: device.deviceId,
        deviceName: device.deviceName,
      }),
    });
    const json = await res.json();
    if (res.ok && json.success) {
      if (json.config) {
        saveAccessConfig(json.config);
      }
      if (json.user) {
        const current = getUnlockedSession();
        saveUnlockedSession({
          keyId: json.user.id || current?.keyId || "user-" + Date.now(),
          keyCode: json.user.code || current?.keyCode || "",
          username: json.user.username || current?.username,
          role: current?.role || "candidate",
          label: json.user.label || current?.label || data.senderName || "Candidat",
          isPremium: json.isPremium !== false,
          unlockedAt: current?.unlockedAt || Date.now(),
        });
      }
      return {
        success: true,
        isPremium: json.isPremium !== false,
        user: json.user,
        config: json.config,
        paymentRequest: json.paymentRequest,
        message: json.message,
      };
    }
    return { success: false, error: json.error || "Erreur lors de l'enregistrement de la déclaration." };
  } catch (err: any) {
    return { success: false, error: "Impossible de joindre le serveur de paiement." };
  }
}

/**
 * Approves a payment declaration on server (Admin action).
 */
export async function approvePaymentServer(requestId: string): Promise<{
  success: boolean;
  config?: AccessControlConfig;
  message?: string;
  error?: string;
}> {
  try {
    const res = await fetch("/api/access-control/payment/approve", {
      method: "POST",
      headers: getAdminHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify({ requestId }),
    });
    const json = await res.json();
    if (res.ok && json.success) {
      if (json.config) saveAccessConfig(json.config);
      return { success: true, config: json.config, message: json.message };
    }
    return { success: false, error: json.error || "Échec de l'approbation du paiement." };
  } catch (e) {
    return { success: false, error: "Erreur réseau." };
  }
}

/**
 * Rejects a payment declaration on server (Admin action).
 */
export async function rejectPaymentServer(requestId: string, reason?: string): Promise<{
  success: boolean;
  config?: AccessControlConfig;
  message?: string;
  error?: string;
}> {
  try {
    const res = await fetch("/api/access-control/payment/reject", {
      method: "POST",
      headers: getAdminHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify({ requestId, reason }),
    });
    const json = await res.json();
    if (res.ok && json.success) {
      if (json.config) saveAccessConfig(json.config);
      return { success: true, config: json.config, message: json.message };
    }
    return { success: false, error: json.error || "Échec du rejet." };
  } catch (e) {
    return { success: false, error: "Erreur réseau." };
  }
}

/**
 * Checks payment approval status for candidate in real time.
 */
export async function checkPaymentStatusServer(params: {
  candidateId?: string;
  username?: string;
  requestId?: string;
}): Promise<{
  isPremium: boolean;
  validUntilLabel?: string;
  requestStatus: "pending" | "approved" | "rejected" | "none";
  paymentRequest?: any;
}> {
  try {
    const qs = new URLSearchParams();
    if (params.candidateId) qs.set("candidateId", params.candidateId);
    if (params.username) qs.set("username", params.username);
    if (params.requestId) qs.set("requestId", params.requestId);
    const res = await fetch(`/api/access-control/payment/status?${qs.toString()}`);
    if (res.ok) {
      const data = await res.json();
      return {
        isPremium: Boolean(data.isPremium),
        validUntilLabel: data.validUntilLabel,
        requestStatus: data.requestStatus || (data.isPremium ? "approved" : "none"),
        paymentRequest: data.paymentRequest,
      };
    }
  } catch (e) {
    // ignore
  }
  return { isPremium: false, requestStatus: "none" };
}

export interface SasPayPublicConfig {
  configured: boolean;
  mode: "sandbox" | "live" | "none";
  hasWebhookSecret?: boolean;
  amountXaf: number;
}

export async function getSasPayConfigServer(): Promise<SasPayPublicConfig> {
  try {
    const res = await fetch(`/api/payments/saspay/config?_t=${Date.now()}`, {
      cache: "no-store",
      headers: { Pragma: "no-cache" },
    });
    if (res.ok) {
      return (await res.json()) as SasPayPublicConfig;
    }
  } catch {
    // ignore
  }
  return { configured: false, mode: "none", amountXaf: 14500 };
}

export async function initSasPayPaymentServer(data: {
  candidateId?: string;
  username?: string;
  paymentMethod: "orange_money" | "mtn_momo" | "card";
  senderName: string;
  senderPhone?: string;
  customerEmail?: string;
}): Promise<{
  success: boolean;
  mode?: "sandbox" | "live";
  requestId?: string;
  saspayId?: string;
  saspayType?: "softpay" | "checkout";
  requestStatus?: "pending" | "approved" | "rejected";
  isPremium?: boolean;
  validUntilLabel?: string;
  checkoutUrl?: string;
  instructions?: string;
  requiresOtp?: boolean;
  user?: any;
  config?: AccessControlConfig;
  paymentRequest?: any;
  error?: string;
}> {
  const device = getOrCreateDeviceId();
  try {
    const res = await fetch("/api/payments/saspay/init", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        ...data,
        deviceId: device.deviceId,
        deviceName: device.deviceName,
      }),
    });
    const json = await res.json().catch(() => null);
    if (res.ok && json?.success) {
      if (json.config) saveAccessConfig(json.config);
      if (json.isPremium && json.user) {
        const current = getUnlockedSession();
        saveUnlockedSession({
          keyId: json.user.id || current?.keyId || "user-" + Date.now(),
          keyCode: json.user.code || current?.keyCode || "",
          username: json.user.username || current?.username,
          role: current?.role || "candidate",
          label: json.user.label || current?.label || data.senderName || "Candidat",
          isPremium: true,
          unlockedAt: current?.unlockedAt || Date.now(),
        });
      }
      return json;
    }
    return { success: false, error: json?.error || "Impossible d'initialiser le paiement SasPay." };
  } catch {
    return { success: false, error: "Erreur réseau lors de la connexion au service SasPay." };
  }
}

export async function confirmSasPayOtpServer(params: {
  requestId: string;
  otp: string;
}): Promise<{
  success: boolean;
  isPremium?: boolean;
  requestStatus?: "pending" | "approved" | "rejected";
  validUntilLabel?: string;
  user?: any;
  config?: AccessControlConfig;
  paymentRequest?: any;
  message?: string;
  error?: string;
}> {
  try {
    const res = await fetch("/api/payments/saspay/confirm-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(params),
    });
    const json = await res.json().catch(() => null);
    if (res.ok && json?.success) {
      if (json.config) saveAccessConfig(json.config);
      if (json.isPremium && json.user) {
        const current = getUnlockedSession();
        saveUnlockedSession({
          keyId: json.user.id || current?.keyId || "user-" + Date.now(),
          keyCode: json.user.code || current?.keyCode || "",
          username: json.user.username || current?.username,
          role: current?.role || "candidate",
          label: json.user.label || current?.label || "Candidat",
          isPremium: true,
          unlockedAt: current?.unlockedAt || Date.now(),
        });
      }
      return json;
    }
    return { success: false, error: json?.error || "Code OTP refusé." };
  } catch {
    return { success: false, error: "Erreur réseau lors de la validation OTP." };
  }
}

export async function checkSasPayStatusServer(params: {
  requestId?: string;
  candidateId?: string;
  username?: string;
}): Promise<{
  isPremium: boolean;
  requestStatus: "pending" | "approved" | "rejected" | "none";
  validUntilLabel?: string;
  rejectionReason?: string;
  user?: any;
  config?: AccessControlConfig;
  paymentRequest?: any;
}> {
  try {
    const qs = new URLSearchParams();
    if (params.requestId) qs.set("requestId", params.requestId);
    if (params.candidateId) qs.set("candidateId", params.candidateId);
    if (params.username) qs.set("username", params.username);
    const res = await fetch(`/api/payments/saspay/status?${qs.toString()}&_t=${Date.now()}`, {
      cache: "no-store",
    });
    if (res.ok) {
      const json = await res.json();
      if (json.config) saveAccessConfig(json.config);
      if (json.isPremium && json.user) {
        const current = getUnlockedSession();
        saveUnlockedSession({
          keyId: json.user.id || current?.keyId || "user-" + Date.now(),
          keyCode: json.user.code || current?.keyCode || "",
          username: json.user.username || current?.username,
          role: current?.role || "candidate",
          label: json.user.label || current?.label || "Candidat",
          isPremium: true,
          unlockedAt: current?.unlockedAt || Date.now(),
        });
      }
      return {
        isPremium: Boolean(json.isPremium),
        requestStatus: json.requestStatus || (json.isPremium ? "approved" : "none"),
        validUntilLabel: json.validUntilLabel,
        rejectionReason: json.rejectionReason,
        user: json.user,
        config: json.config,
        paymentRequest: json.paymentRequest,
      };
    }
  } catch {
    // ignore
  }
  return { isPremium: false, requestStatus: "none" };
}

/**
 * Creates a new Real Exam pass code on the server (Admin action).
 */
export async function createExamPassCodeServer(payload: {
  code?: string;
  label: string;
  durationDays?: number;
  maxUses?: number;
}): Promise<{ success: boolean; passCode?: any; config?: AccessControlConfig; error?: string }> {
  try {
    const res = await fetch("/api/access-control/passcodes/create", {
      method: "POST",
      headers: getAdminHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify(payload),
    });
    const json = await res.json();
    if (res.ok && json.success) {
      if (json.config) saveAccessConfig(json.config);
      return { success: true, passCode: json.passCode, config: json.config };
    }
    return { success: false, error: json.error || "Impossible de créer le code pass." };
  } catch (err) {
    return { success: false, error: "Erreur réseau lors de la création du code pass." };
  }
}

/**
 * Toggles a Real Exam pass code active/inactive on the server (Admin action).
 */
export async function toggleExamPassCodeServer(
  id: string,
  active: boolean
): Promise<ServerMutationResult> {
  try {
    const res = await fetch("/api/access-control/passcodes/toggle", {
      method: "POST",
      headers: getAdminHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify({ id, active }),
    });
    const json = await res.json().catch(() => null);
    if (res.ok && json?.success && json?.config) {
      saveAccessConfig(json.config);
      return { success: true, config: json.config };
    }
    return {
      success: false,
      error: json?.error || `Impossible de modifier l'état du code pass (${res.status}).`,
    };
  } catch (err) {
    console.error("Error toggling pass code:", err);
    return { success: false, error: "Erreur réseau lors de la modification du code pass." };
  }
}

/**
 * Deletes a Real Exam pass code on the server (Admin action).
 */
export async function deleteExamPassCodeServer(id: string): Promise<ServerMutationResult> {
  try {
    const res = await fetch("/api/access-control/passcodes/delete", {
      method: "POST",
      headers: getAdminHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify({ id }),
    });
    const json = await res.json().catch(() => null);
    if (res.ok && json?.success && json?.config) {
      saveAccessConfig(json.config);
      return { success: true, config: json.config };
    }
    return {
      success: false,
      error: json?.error || `Impossible de supprimer le code pass (${res.status}).`,
    };
  } catch (err) {
    console.error("Error deleting pass code:", err);
    return { success: false, error: "Erreur réseau lors de la suppression du code pass." };
  }
}

/**
 * Fetches current server build version to detect newly deployed updates immediately.
 */
export async function fetchAppVersionServer(): Promise<string | null> {
  try {
    const res = await fetch(`/api/app-version?t=${Date.now()}`, {
      cache: "no-store",
      headers: { Pragma: "no-cache", "Cache-Control": "no-cache" },
    });
    if (!res.ok) return null;
    const json = await res.json();
    return typeof json?.version === "string" ? json.version : null;
  } catch {
    return null;
  }
}

/**
 * Subscribes to Server-Sent Events (SSE) for instant Admin <-> Candidate synchronization.
 */
export function subscribeToAccessEvents(handlers: {
  onConfigUpdated?: (config: AccessControlConfig) => void;
  onCandidateUpdated?: (data: {
    id?: string;
    username?: string;
    code?: string;
    active?: boolean;
    isPremium?: boolean;
    deleted?: boolean;
    premiumValidUntilLabel?: string;
    paymentRejected?: boolean;
    rejectionReason?: string;
  }) => void;
  onPaymentSubmitted?: (payment: any) => void;
  onAppVersion?: (version: string) => void;
}): () => void {
  if (typeof window === "undefined" || typeof EventSource === "undefined") {
    return () => {};
  }

  const session = getUnlockedSession();
  const adminPin = (session?.role === "admin" ? String(session.keyCode || "").trim() : "") || transientAdminPin;
  const sseUrl = adminPin
    ? `/api/access-control/events?adminPin=${encodeURIComponent(adminPin)}`
    : "/api/access-control/events";
  const eventSource = new EventSource(sseUrl);

  eventSource.addEventListener("app:version", (event: MessageEvent) => {
    try {
      const parsed = JSON.parse(event.data);
      if (typeof parsed?.version === "string" && parsed.version) {
        handlers.onAppVersion?.(parsed.version);
      }
    } catch {
      // ignore malformed event
    }
  });

  eventSource.addEventListener("config:updated", (event: MessageEvent) => {
    try {
      const parsed = JSON.parse(event.data) as AccessControlConfig;
      saveAccessConfig(parsed);
      handlers.onConfigUpdated?.(parsed);
    } catch {
      // ignore malformed event
    }
  });

  eventSource.addEventListener("candidate:updated", (event: MessageEvent) => {
    try {
      const parsed = JSON.parse(event.data);
      handlers.onCandidateUpdated?.(parsed);
    } catch {
      // ignore malformed event
    }
  });

  eventSource.addEventListener("payment:submitted", (event: MessageEvent) => {
    try {
      const parsed = JSON.parse(event.data);
      handlers.onPaymentSubmitted?.(parsed);
    } catch {
      // ignore malformed event
    }
  });

  return () => {
    eventSource.close();
  };
}

export interface EmailNotificationStatus {
  configured: boolean;
  provider: "smtp" | "resend" | "none";
  recipientEmail: string;
  hasSmtp?: boolean;
  hasResend?: boolean;
}

export async function getEmailNotificationStatusServer(adminPin?: string): Promise<EmailNotificationStatus | null> {
  try {
    const pin = adminPin || getUnlockedSession()?.keyCode || loadAccessConfig().masterPin || "";
    const res = await fetch(`/api/access-control/email-status?_t=${Date.now()}`, {
      cache: "no-store",
      headers: { "X-Admin-Pin": String(pin) },
    });
    if (!res.ok) return null;
    return (await res.json()) as EmailNotificationStatus;
  } catch {
    return null;
  }
}

export async function sendTestPaymentEmailServer(adminPin?: string): Promise<{
  sent: boolean;
  provider?: string;
  recipientEmail?: string;
  message?: string;
  error?: string;
}> {
  try {
    const pin = adminPin || getUnlockedSession()?.keyCode || loadAccessConfig().masterPin || "";
    const res = await fetch("/api/access-control/email-test", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Admin-Pin": String(pin),
      },
      body: JSON.stringify({ adminPin: String(pin) }),
    });
    const data = await res.json().catch(() => null);
    if (res.ok && data?.sent) {
      return data;
    }
    return {
      sent: false,
      error: data?.error || "Impossible d'envoyer l'e-mail de test.",
      recipientEmail: data?.recipientEmail,
    };
  } catch {
    return {
      sent: false,
      error: "Erreur réseau lors de l'envoi du test e-mail.",
    };
  }
}

export interface SasPayHealthStatus {
  configured: boolean;
  mode: "sandbox" | "live" | "none";
  baseUrl?: string;
  hasWebhookSecret?: boolean;
  amountXaf: number;
  reachable: boolean;
  authenticated: boolean;
  httpStatus?: number;
  message: string;
}

export async function getSasPayHealthServer(adminPin?: string): Promise<SasPayHealthStatus | null> {
  try {
    const headers = adminPin
      ? { "X-Admin-Pin": String(adminPin).trim() }
      : getAdminHeaders();
    const res = await fetch(`/api/payments/saspay/health?_t=${Date.now()}`, {
      cache: "no-store",
      headers,
    });
    if (!res.ok) return null;
    return (await res.json()) as SasPayHealthStatus;
  } catch {
    return null;
  }
}

export interface ServerBackupInfo {
  filename: string;
  reason: string;
  createdAt: string;
  sizeBytes: number;
  candidatesCount: number;
  passCodesCount: number;
  paymentsCount: number;
}

export async function listBackupsServer(adminPin?: string): Promise<ServerBackupInfo[]> {
  try {
    const headers = adminPin
      ? { "X-Admin-Pin": String(adminPin).trim() }
      : getAdminHeaders();
    const res = await fetch(`/api/access-control/backup/list?_t=${Date.now()}`, {
      cache: "no-store",
      headers,
    });
    if (!res.ok) return [];
    const json = await res.json().catch(() => null);
    return Array.isArray(json?.backups) ? json.backups : [];
  } catch {
    return [];
  }
}

export async function createServerBackupServer(adminPin?: string): Promise<{
  success: boolean;
  backup?: any;
  backups?: ServerBackupInfo[];
  error?: string;
}> {
  try {
    const headers = adminPin
      ? { "Content-Type": "application/json", "X-Admin-Pin": String(adminPin).trim() }
      : getAdminHeaders({ "Content-Type": "application/json" });
    const res = await fetch("/api/access-control/backup/create", {
      method: "POST",
      headers,
    });
    const json = await res.json().catch(() => null);
    if (res.ok && json?.success) {
      return { success: true, backup: json.backup, backups: json.backups || [] };
    }
    return { success: false, error: json?.error || "Impossible de créer la sauvegarde." };
  } catch {
    return { success: false, error: "Erreur réseau lors de la sauvegarde." };
  }
}

export async function exportBackupBundleServer(adminPin?: string): Promise<{
  success: boolean;
  bundle?: any;
  filename?: string;
  error?: string;
}> {
  try {
    const headers = adminPin
      ? { "X-Admin-Pin": String(adminPin).trim() }
      : getAdminHeaders();
    const res = await fetch(`/api/access-control/backup/export?_t=${Date.now()}`, {
      cache: "no-store",
      headers,
    });
    const json = await res.json().catch(() => null);
    if (!res.ok || !json?.accessControlConfig) {
      return { success: false, error: json?.error || "Échec de l'export de sauvegarde." };
    }
    const stamp = new Date().toISOString().slice(0, 10);
    return {
      success: true,
      bundle: json,
      filename: `preptcf-backup-${stamp}.json`,
    };
  } catch {
    return { success: false, error: "Erreur réseau lors de l'export de sauvegarde." };
  }
}

export async function restoreBackupBundleServer(
  bundle: any,
  adminPin?: string
): Promise<{
  success: boolean;
  config?: AccessControlConfig;
  backups?: ServerBackupInfo[];
  message?: string;
  error?: string;
}> {
  try {
    const headers = adminPin
      ? { "Content-Type": "application/json", "X-Admin-Pin": String(adminPin).trim() }
      : getAdminHeaders({ "Content-Type": "application/json" });
    const res = await fetch("/api/access-control/backup/restore", {
      method: "POST",
      headers,
      body: JSON.stringify(bundle),
    });
    const json = await res.json().catch(() => null);
    if (res.ok && json?.success && json?.config) {
      saveAccessConfig(json.config);
      return {
        success: true,
        config: json.config,
        backups: json.backups || [],
        message: json.message,
      };
    }
    return { success: false, error: json?.error || "Impossible de restaurer ce fichier de sauvegarde." };
  } catch {
    return { success: false, error: "Erreur réseau lors de la restauration." };
  }
}


