/**
 * Read-only proxy to the WordPress REST API used by the blog: GET /api/wp?path=posts&…
 *
 * The browser talks to this site only. acumeet.ai's server cache stores the CORS header of whichever
 * site asked first and serves it to everyone, so direct browser requests from any other origin get
 * blocked. Fetching server-side avoids CORS entirely and lets the host's CDN cache the answers.
 *
 *   WP_API_URL  WordPress REST base (server-only), default https://acumeet.ai/wp-json/wp/v2
 *
 * Only the public, read-only collections the blog needs are allowed.
 */
import https from 'node:https';
import tls from 'node:tls';

const DEFAULT_API = 'https://acumeet.ai/wp-json/wp/v2';

/**
 * acumeet.ai's TLS setup leaves out the intermediate certificate ("Sectigo Public Server
 * Authentication CA DV R36"). Browsers and curl fetch it themselves; Node doesn't and refuses the
 * connection. Until the WordPress host serves the full chain, the public intermediate is added here
 * (from http://crt.sectigo.com/SectigoPublicServerAuthenticationCADVR36.crt, valid to 2036-03-21,
 * SHA-256 8C:54:C3:34:…:A4:EF:22:E0). The leaf certificate is still fully verified against it.
 */
const SECTIGO_DV_R36 = `-----BEGIN CERTIFICATE-----
MIIGTDCCBDSgAwIBAgIQOXpmzCdWNi4NqofKbqvjsTANBgkqhkiG9w0BAQwFADBf
MQswCQYDVQQGEwJHQjEYMBYGA1UEChMPU2VjdGlnbyBMaW1pdGVkMTYwNAYDVQQD
Ey1TZWN0aWdvIFB1YmxpYyBTZXJ2ZXIgQXV0aGVudGljYXRpb24gUm9vdCBSNDYw
HhcNMjEwMzIyMDAwMDAwWhcNMzYwMzIxMjM1OTU5WjBgMQswCQYDVQQGEwJHQjEY
MBYGA1UEChMPU2VjdGlnbyBMaW1pdGVkMTcwNQYDVQQDEy5TZWN0aWdvIFB1Ymxp
YyBTZXJ2ZXIgQXV0aGVudGljYXRpb24gQ0EgRFYgUjM2MIIBojANBgkqhkiG9w0B
AQEFAAOCAY8AMIIBigKCAYEAljZf2HIz7+SPUPQCQObZYcrxLTHYdf1ZtMRe7Yeq
RPSwygz16qJ9cAWtWNTcuICc++p8Dct7zNGxCpqmEtqifO7NvuB5dEVexXn9RFFH
12Hm+NtPRQgXIFjx6MSJcNWuVO3XGE57L1mHlcQYj+g4hny90aFh2SCZCDEVkAja
EMMfYPKuCjHuuF+bzHFb/9gV8P9+ekcHENF2nR1efGWSKwnfG5RawlkaQDpRtZTm
M64TIsv/r7cyFO4nSjs1jLdXYdz5q3a4L0NoabZfbdxVb+CUEHfB0bpulZQtH1Rv
38e/lIdP7OTTIlZh6OYL6NhxP8So0/sht/4J9mqIGxRFc0/pC8suja+wcIUna0HB
pXKfXTKpzgis+zmXDL06ASJf5E4A2/m+Hp6b84sfPAwQ766rI65mh50S0Di9E3Pn
2WcaJc+PILsBmYpgtmgWTR9eV9otfKRUBfzHUHcVgarub/XluEpRlTtZudU5xbFN
xx/DgMrXLUAPaI60fZ6wA+PTAgMBAAGjggGBMIIBfTAfBgNVHSMEGDAWgBRWc1hk
lfmSGrASKgRieaFAFYghSTAdBgNVHQ4EFgQUaMASFhgOr872h6YyV6NGUV3LBycw
DgYDVR0PAQH/BAQDAgGGMBIGA1UdEwEB/wQIMAYBAf8CAQAwHQYDVR0lBBYwFAYI
KwYBBQUHAwEGCCsGAQUFBwMCMBsGA1UdIAQUMBIwBgYEVR0gADAIBgZngQwBAgEw
VAYDVR0fBE0wSzBJoEegRYZDaHR0cDovL2NybC5zZWN0aWdvLmNvbS9TZWN0aWdv
UHVibGljU2VydmVyQXV0aGVudGljYXRpb25Sb290UjQ2LmNybDCBhAYIKwYBBQUH
AQEEeDB2ME8GCCsGAQUFBzAChkNodHRwOi8vY3J0LnNlY3RpZ28uY29tL1NlY3Rp
Z29QdWJsaWNTZXJ2ZXJBdXRoZW50aWNhdGlvblJvb3RSNDYucDdjMCMGCCsGAQUF
BzABhhdodHRwOi8vb2NzcC5zZWN0aWdvLmNvbTANBgkqhkiG9w0BAQwFAAOCAgEA
YtOC9Fy+TqECFw40IospI92kLGgoSZGPOSQXMBqmsGWZUQ7rux7cj1du6d9rD6C8
ze1B2eQjkrGkIL/OF1s7vSmgYVafsRoZd/IHUrkoQvX8FZwUsmPu7amgBfaY3g+d
q1x0jNGKb6I6Bzdl6LgMD9qxp+3i7GQOnd9J8LFSietY6Z4jUBzVoOoz8iAU84OF
h2HhAuiPw1ai0VnY38RTI+8kepGWVfGxfBWzwH9uIjeooIeaosVFvE8cmYUB4TSH
5dUyD0jHct2+8ceKEtIoFU/FfHq/mDaVnvcDCZXtIgitdMFQdMZaVehmObyhRdDD
4NQCs0gaI9AAgFj4L9QtkARzhQLNyRf87Kln+YU0lgCGr9HLg3rGO8q+Y4ppLsOd
unQZ6ZxPNGIfOApbPVf5hCe58EZwiWdHIMn9lPP6+F404y8NNugbQixBber+x536
WrZhFZLjEkhp7fFXf9r32rNPfb74X/U90Bdy4lzp3+X1ukh1BuMxA/EEhDoTOS3l
7ABvc7BYSQubQ2490OcdkIzUh3ZwDrakMVrbaTxUM2p24N6dB+ns2zptWCva6jzW
r8IWKIMxzxLPv5Kt3ePKcUdvkBU/smqujSczTzzSjIoR5QqQA6lN1ZRSnuHIWCvh
JEltkYnTAH41QJ6SAWO66GrrUESwN/cgZzL4JLEqz1Y=
-----END CERTIFICATE-----`;
const CA = [...tls.rootCertificates, SECTIGO_DV_R36];

/** GET with Node's https (so the extra CA applies); resolves { status, headers, body }. */
function get(url, timeoutMs = 15_000) {
  return new Promise((resolve, reject) => {
    const req = https.get(url, { ca: CA, headers: { Accept: 'application/json' } }, (res) => {
      const chunks = [];
      res.on('data', (c) => chunks.push(c));
      res.on('end', () =>
        resolve({
          status: res.statusCode,
          headers: res.headers,
          body: Buffer.concat(chunks).toString('utf8'),
        }),
      );
      res.on('error', reject);
    });
    req.setTimeout(timeoutMs, () => req.destroy(new Error('timeout')));
    req.on('error', reject);
  });
}
const PATHS = new Set(['posts', 'categories', 'tags']);
const PASS_HEADERS = ['x-wp-total', 'x-wp-totalpages'];

const json = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });

export async function handleWordPress(request, env = {}) {
  if (request.method !== 'GET') return json(405, { message: 'Method not allowed' });
  const url = new URL(request.url);
  const path = url.searchParams.get('path');
  if (!PATHS.has(path)) return json(404, { message: 'Not found' });

  const target = new URL(`${(env.WP_API_URL || DEFAULT_API).replace(/\/$/, '')}/${path}`);
  url.searchParams.forEach((value, key) => {
    if (key !== 'path') target.searchParams.set(key, value);
  });
  // acumeet.ai's nginx cache keys on the full URL and is not purged when a
  // post is published, so a fixed URL can return an old list indefinitely.
  // A value that changes each minute caps that staleness at a minute.
  target.searchParams.set('_fresh', String(Math.floor(Date.now() / 60000)));

  let res;
  try {
    res = await get(target);
  } catch {
    return json(502, { message: 'Blog service unavailable' });
  }
  const ok = res.status >= 200 && res.status < 300;

  const headers = new Headers({
    'Content-Type': 'application/json; charset=utf-8',
    // Fresh for a minute at the CDN; a stale copy is served for at most one
    // more minute while it refreshes, so new posts show within ~2 minutes.
    'Cache-Control': ok ? 'public, s-maxage=60, stale-while-revalidate=60' : 'no-store',
  });
  for (const h of PASS_HEADERS) {
    const v = res.headers[h];
    if (v) headers.set(h, v);
  }
  return new Response(res.body, { status: res.status, headers });
}
