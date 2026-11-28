import dns from 'node:dns/promises';
import net from 'node:net';
import { isPrivateOrReservedIp, isSafeUrl } from './security.js';

/**
 * Server-only helper that resolves DNS records before outbound fetches
 * to prevent DNS-rebinding SSRF attacks.
 */
export async function isSafeRemoteUrl(rawUrl) {
    if (!isSafeUrl(rawUrl)) return false;
    try {
        const hostname = new URL(rawUrl).hostname.replace(/^\[|\]$/g, '');
        if (net.isIP(hostname)) {
            return !isPrivateOrReservedIp(hostname);
        }
        const addresses = await dns.lookup(hostname, { all: true });
        if (!Array.isArray(addresses) || addresses.length === 0) return false;
        return addresses.every((entry) => !isPrivateOrReservedIp(entry.address));
    } catch {
        return false;
    }
}
