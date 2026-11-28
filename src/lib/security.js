const IPV4_REGEX = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/;

/**
 * Checks whether an IPv4 or IPv6 literal belongs to loopback, private, link-local,
 * carrier-grade NAT, or reserved ranges (browser-safe pure implementation).
 */
export function isPrivateOrReservedIp(ip) {
    const normalized = String(ip || '').trim().replace(/^\[|\]$/g, '').toLowerCase();
    if (!normalized) return true;

    // Handle IPv4-mapped IPv6 addresses (e.g. ::ffff:127.0.0.1 or ::ffff:7f00:1)
    if (normalized.startsWith('::ffff:')) {
        const mapped = normalized.slice(7);
        if (IPV4_REGEX.test(mapped)) {
            return isPrivateOrReservedIp(mapped);
        }
        const hexMatch = mapped.match(/^([0-9a-f]{1,4}):([0-9a-f]{1,4})$/);
        if (hexMatch) {
            const hi = parseInt(hexMatch[1], 16);
            const lo = parseInt(hexMatch[2], 16);
            const v4 = `${(hi >> 8) & 255}.${hi & 255}.${(lo >> 8) & 255}.${lo & 255}`;
            return isPrivateOrReservedIp(v4);
        }
        return true;
    }

    const v4Match = normalized.match(IPV4_REGEX);
    if (v4Match) {
        const parts = v4Match.slice(1).map(Number);
        if (parts.some((n) => n < 0 || n > 255)) return true;
        const [a, b] = parts;
        if (a === 127) return true; // Loopback
        if (a === 10) return true; // RFC 1918 10.0.0.0/8
        if (a === 172 && b >= 16 && b <= 31) return true; // RFC 1918 172.16.0.0/12
        if (a === 192 && b === 168) return true; // RFC 1918 192.168.0.0/16
        if (a === 169 && b === 254) return true; // Link-local / Cloud metadata
        if (a === 100 && b >= 64 && b <= 127) return true; // CGNAT 100.64.0.0/10
        if (a === 0 || a >= 224) return true; // Unspecified / Multicast / Reserved
        return false;
    }

    if (normalized.includes(':')) {
        if (normalized === '::1' || normalized === '::') return true;
        const firstHextet = parseInt(normalized.split(':')[0] || '0', 16);
        if ((firstHextet & 0xfe00) === 0xfc00) return true; // fc00::/7 Unique local
        if ((firstHextet & 0xffc0) === 0xfe80) return true; // fe80::/10 Link-local
        if ((firstHextet & 0xff00) === 0xff00) return true; // Multicast
        return false;
    }

    return true;
}

/**
 * Browser- and server-safe helper to validate URLs against SSRF and unsafe schemes.
 */
export function isSafeUrl(rawUrl) {
    try {
        const parsed = new URL(rawUrl);
        if (parsed.protocol !== 'https:') {
            return false;
        }
        const hostname = parsed.hostname.toLowerCase().replace(/^\[|\]$/g, '');

        if (
            hostname === 'localhost' ||
            hostname.endsWith('.local') ||
            hostname.endsWith('.internal') ||
            hostname.endsWith('.localhost')
        ) {
            return false;
        }

        if (IPV4_REGEX.test(hostname) || hostname.includes(':')) {
            return !isPrivateOrReservedIp(hostname);
        }

        return true;
    } catch {
        return false;
    }
}

/**
 * Verifies whether an email address matches a comma-separated allowlist (fails closed).
 */
export function isEmailAuthorized(email, allowlistEnv) {
    if (!email || typeof email !== 'string' || !allowlistEnv) return false;
    const allowed = String(allowlistEnv)
        .split(',')
        .map((entry) => entry.trim().toLowerCase())
        .filter(Boolean);
    if (allowed.length === 0) return false;
    return allowed.includes(email.trim().toLowerCase());
}
