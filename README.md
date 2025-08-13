# Social Signup Test Harness

This repo helps QA/devs mint a mock `id_token` and exercise the backend `POST /signup/social` endpoint.

## TL;DR

1. **Clone this repo**.

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Generate keys**:
   ```bash
   openssl genpkey -algorithm RSA -out dev-private.pem -pkeyopt rsa_keygen_bits:2048
   openssl pkey -in dev-private.pem -pubout -out dev-public.pem
   ```

4. **Start JWKS server**:
   ```bash
   npm run jwks
   ```

5. **Mint a token**:
   ```bash
   npm run mint
   ```

6. **Call backend or paste token in swagger**:
   ```bash
   curl -X 'POST' "https://<YOUR_BACKEND_HOST>/signup/social"      -H 'accept: application/json'      -H 'x-state-id: 2'      -H 'x-source-type: SEVENLY_APP'      -H 'Content-Type: application/json'      -d '{
       "termsAndConditions": {
         "acceptance": true,
         "version": "1.0"
       },
       "idToken": "PASTE_TOKEN_HERE"
     }'
   ```

## Configuration

See `.env.example` for configurable variables.
