# AI PowerHub

**One Platform. All AI Tools.**

AI PowerHub is a full-stack Next.js 16 and TypeScript application for AI chat, writing, study, files, translation, resume drafting, social captions, coding, image, voice, and business tools. It reuses Firebase Authentication, Firestore, and Storage from the existing repository. AI provider calls run on the server.

## Requirements

- Node.js 20.9 or newer
- npm
- Firebase project for Authentication, Firestore, and Storage
- Gemini API key for AI generation, or an explicitly configured OpenAI-compatible provider

## Local development

```powershell
npm ci
Copy-Item .env.local.example .env.local
npm run dev
```

Open `http://localhost:3000`. Add configuration values to `.env.local` and restart the server after changing them.

## Firebase setup

1. Create a Firebase project and register a Web App.
2. Enable Email/Password and Google providers in Firebase Authentication. Add local and production hostnames to authorized domains.
3. Create Firestore and a Storage bucket.
4. Add Firebase Web App values to the `NEXT_PUBLIC_FIREBASE_*` variables.
5. Provide a server service account through `FIREBASE_SERVICE_ACCOUNT_JSON`, or use Application Default Credentials on a supported Google Cloud runtime.
6. Set `FIREBASE_STORAGE_BUCKET` if the bucket name is not included in the web configuration.
7. Deploy the restrictive rules with Firebase CLI:

```powershell
npm install --global firebase-tools
firebase login
firebase use YOUR_FIREBASE_PROJECT_ID
firebase deploy --only firestore:rules,storage
```

Never commit service account JSON, API keys, or `.env.local`. Browser Firebase configuration is public; AI and Admin credentials are server-only. Email/password registration, Google sign-in, and password reset use Firebase Authentication. Firestore rules restrict profile, conversation, history, file, usage, and notification access to their owners. Passwords are handled by Firebase and are not stored by this app.

## AI provider setup

Gemini is the default provider:

```env
EXTERNAL_SERVICES_ENABLED=true
AI_PROVIDER=gemini
GEMINI_API_KEY=your-server-side-key
GEMINI_MODEL=gemini-2.5-flash
```

External AI and document calls are disabled by default. Set `EXTERNAL_SERVICES_ENABLED=true` only after explicitly approving provider use and reviewing potential charges and data handling. This guard also applies to configured image, voice, and document extraction providers. Alternatively, set `AI_PROVIDER=openai-compatible` and configure `AI_API_KEY`, `AI_BASE_URL`, and `AI_MODEL`. Do not prefix provider secrets with `NEXT_PUBLIC_`. API routes validate requests, require Firebase authentication, enforce server-side daily usage limits, and return explicit setup/provider errors. The application does not fabricate AI responses.

## Tools and document privacy

- `/chat`, `/tools/writing`, `/tools/pdf`, `/tools/translator`, `/tools/resume-builder`, `/tools/quiz-maker`, `/tools/caption-generator`, and `/tools/code-helper` provide the requested core tools.
- Existing `/tools/study`, `/tools/business`, `/tools/image`, and `/tools/voice` workspaces remain available, subject to their provider configuration.
- AI output is stored in the user's private history when the relevant route supports history.
- PDF files are validated and limited to 20 MB. PDF, DOCX, and image text extraction requires a server-side extraction endpoint (`PDF_TEXT_EXTRACTION_URL` or `DOCUMENT_EXTRACTION_URL`). Those files are sent to the configured endpoint; the UI and Privacy page disclose this. Review the endpoint's privacy and retention practices before enabling it. TXT and CSV extraction is performed locally by the server.
- Plans and usage caps are configured centrally in `lib/plans.ts`. Paid plan changes are not exposed to users; no payment provider or subscription flow is active.

## Administrator access

`/admin` and `/api/admin/*` require a Firebase ID token with the server-verified `admin: true` custom claim. Admin endpoints verify token revocation and support account listing, disabling/re-enabling non-admin users, aggregate counts, and a read-only view of the code-defined tool catalog. No default administrator or public credentials are created.

Assign the claim only from a trusted, access-controlled server process using Firebase Admin SDK `setCustomUserClaims(uid, { admin: true })`. Preserve any existing custom claims when doing so. Never expose an Admin SDK credential or create a public claim-setting endpoint. Dynamic tool switches and plan assignment are not implemented.

## Environment variables

See `.env.local.example`. Values are placeholders only:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL base; defaults to `https://YOUR-DOMAIN.com` |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Optional support address; otherwise the contact page reports it is unconfigured |
| `NEXT_PUBLIC_FIREBASE_*` | Firebase Web App config |
| `FIREBASE_SERVICE_ACCOUNT_JSON` | Firebase Admin service credential, server only |
| `FIREBASE_STORAGE_BUCKET` | Private upload and generated-file storage |
| `EXTERNAL_SERVICES_ENABLED` | Explicit opt-in for remote AI, image, voice, and document services; defaults to `false` |
| `AI_PROVIDER` | `gemini` or `openai-compatible` |
| `GEMINI_API_KEY`, `GEMINI_MODEL` | Gemini server-side credentials/model |
| `AI_API_KEY`, `AI_BASE_URL`, `AI_MODEL` | Optional OpenAI-compatible provider |
| `IMAGE_PROVIDER_API_KEY`, `IMAGE_PROVIDER_BASE_URL` | Optional image generation/edit service |
| `VOICE_PROVIDER_API_KEY`, `VOICE_PROVIDER_BASE_URL`, `VOICE_TRANSCRIPTION_MODEL`, `VOICE_SPEECH_MODEL` | Optional voice provider |
| `PDF_TEXT_EXTRACTION_URL`, `PDF_TEXT_EXTRACTION_API_KEY` | Optional PDF text extraction endpoint |
| `DOCUMENT_EXTRACTION_URL`, `DOCUMENT_EXTRACTION_API_KEY` | Optional DOCX/image text extraction endpoint |

## SEO, security, and deployment

Public pages include page titles/descriptions, canonical metadata, Open Graph metadata, `sitemap.xml`, and `robots.txt`. Canonical links use the placeholder domain until `NEXT_PUBLIC_SITE_URL` is set. Security response headers are configured in `next.config.ts`.

Run the app on a Node.js host with the required server-side environment variables and Firebase services. GitHub Pages static hosting cannot run the authenticated API routes or protect provider secrets.

This repository does not currently include Wrangler or an OpenNext Cloudflare adapter. Cloudflare Pages static deployment is not suitable for this server-backed application. A Cloudflare Workers deployment would require adding and validating the current OpenNext/Cloudflare integration, Node compatibility for the Firebase Admin routes, and end-to-end testing before deployment; that integration has not been configured or verified here.

Before public production use, replace the placeholder domain, contact address, Privacy and Terms templates, and configure/verify Firebase and any required AI or document services. No public deployment or paid integration is configured by this repository.

## Validation

```powershell
npm run typecheck
npm run lint
npm run build
```
