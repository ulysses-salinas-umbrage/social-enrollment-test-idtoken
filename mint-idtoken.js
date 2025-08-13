import fs from 'fs';
import jwt from 'jsonwebtoken';

// --- Adjust these to match your backend verifier ---
const issuer   = 'http://localhost:4001/';     // same as AUTH0_DOMAIN_URL - must end with '/'
const audience = 'auth0-app-client-id';        // same as AUTH0_AUTH_APP_CLIENT_ID in backend
const sub      = 'facebook|1234567890';        // looks like an Auth0 social sub
const kid      = 'dev-key-1';                  // must match your JWKS key id
// ---------------------------------------------------

const privatePem = fs.readFileSync('./dev-private.pem', 'utf8');

const now = Math.floor(Date.now() / 1000);
const payload = {
  iss: issuer,
  aud: audience,
  sub,
  email: 'user@example.com',
  email_verified: true,
  name: 'Test User',
  iat: now,
  exp: now + 60 * 60, // 1 hour
};

// Important: set `algorithm` and `keyid` so the header has `alg` and `kid`
const token = jwt.sign(payload, privatePem, {
  algorithm: 'RS256',
  keyid: kid,
});

console.log(token);
