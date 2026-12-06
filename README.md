# Memora UI

The UI is a Next.js app with a private, server-verified sign-in gate. Photo
uploads, journal entries, albums, and settings are still a frontend preview and
are not connected to persistent API storage. Do not use it to store
irreplaceable memories yet.

## Local development

From this directory:

```bash
npm install
```

For local sign-in, copy `.env.example` to `.env.local`. The example points to
the local API at `http://localhost:8787`; set `NEXT_PUBLIC_API_URL` to the
configured API origin when using another environment. Start the API and
provision the local owner as described in the API README before signing in.

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Useful checks:

```bash
npm run lint
npm run build
```

## Deployment status

No UI hosting provider, public domain, staging origin, or production origin has
been selected/configured. The project has standard Next.js `dev`, `build`, and
`start` scripts but no provider-specific deployment adapter. The default
Next.js starter recommendation to deploy on Vercel was removed because that
provider has not been selected.

Choose a host that supports the runtime needed once authentication and
server-backed data are implemented; the current static preview does not settle
whether a static-only deployment will work for the finished app. The UI also
uses `NEXT_PUBLIC_API_URL` to reach the API; set it for the selected host at
build time. Do not add made-up deployment URLs or secrets. The current Geist
font is loaded with `next/font/google`, so the build environment needs network
access to fetch it unless the font setup is changed later.

See the root [Memora delivery plan](../MEMORA_NEXT_STEPS.md), especially
milestone 1, for the current deployment inventory and decisions needed before
deployment.
