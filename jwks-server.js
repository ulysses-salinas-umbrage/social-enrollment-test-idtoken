import { webcrypto } from 'crypto';
if (!globalThis.crypto) globalThis.crypto = webcrypto;

import fs from 'fs';
import express from 'express';
import { importSPKI, exportJWK } from 'jose';

const publicPem = fs.readFileSync('./dev-public.pem', 'utf8');
const kid = 'dev-key-1'; // must match token header 'kid'
const port = 4001;

async function start() {
  // Build a JWKS (JSON Web Key Set) from the public key
  const publicKey = await importSPKI(publicPem, 'RS256');
  const jwk = await exportJWK(publicKey);
  jwk.use = 'sig';
  jwk.alg = 'RS256';
  jwk.kid = kid;
  // jose already sets kty, n, e

  const app = express();
  app.get('/.well-known/jwks.json', (_req, res) => res.json({ keys: [jwk] }));

  app.listen(port, () => {
    console.log(`JWKS available at http://localhost:${port}/.well-known/jwks.json`);
  });
}

start().catch((e) => {
  console.error('Failed to start JWKS server:', e);
  process.exit(1);
});
