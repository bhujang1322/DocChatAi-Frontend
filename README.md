# React + TypeScript + Vite + shadcn/ui

This is a template for a new Vite project with React, TypeScript, and shadcn/ui.

## Supabase chat history

The app stores chat history in Supabase tables. Apply the schema in `supabase/schema.sql`
from the Supabase SQL editor to create the `chats` and `chat_messages` tables and the
required Row Level Security policies.

## Vercel deployment

Set these environment variables in Vercel before deploying:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
- `VITE_API_BASE_URL` if your backend is deployed somewhere else
- `VITE_APP_URL` if you want to force a specific OAuth callback URL

`VITE_API_BASE_URL` should point to your deployed backend URL, not `localhost`. The app
falls back to `https://doc-chat-ai-backend.vercel.app` if the production value looks like
a local address.

For Supabase auth, set the Site URL in the Supabase dashboard to your production Vercel
domain and add these redirect URLs:
-name the changes

- your production app URL, for example `https://your-app.vercel.app/**`
- `http://localhost:3000/**` for local development

Supabase uses the allow list to decide where OAuth and email auth flows are allowed to
return. If that dashboard setting still says `http://localhost:3000`, login will keep
coming back to localhost even when the code is deployed.

## Adding components

To add components to your app, run the following command:

```bash
npx shadcn@latest add button
```

This will place the ui components in the `src/components` directory.

## Using components

To use the components in your app, import them as follows:

```tsx
import { Button } from "@/components/ui/button"
```

Project maintenance update.
