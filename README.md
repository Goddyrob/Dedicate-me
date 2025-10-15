# Welcome to your GoddyRob DedicateMe project

## Project info

This repository contains the DedicateMe frontend and a small local share server. The project is branded to GoddyRob.

## How can I edit this code?

There are several ways of editing your application.

**Use the web dashboard**

If you have a hosting dashboard for your deployment, use it to edit/publish. Changes pushed here can be deployed from your repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```


## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Deploy the frontend to any static host (Vercel, Netlify) and the share server to a small Node host or serverless platform. If you deploy to Vercel, set the `VITE_SHARE_API` environment variable to your Vercel domain.

## Can I connect a custom domain?

Yes. Configure DNS to point to your deployment provider (Vercel/Netlify) and add the domain in your hosting dashboard.

## Deploy share API to Vercel (recommended)

This project includes a serverless API compatible with Vercel that stores share payloads in Upstash (Redis REST). Steps:

1. Create an Upstash Redis instance (free tier) and get the REST URL and token.

2. Set Vercel environment variables in your project settings:
	- `UPSTASH_REST_URL` — your Upstash REST base URL (e.g. `https://<id>.upstash.io`)
	- `UPSTASH_REST_TOKEN` — the REST token
	- `SHARE_TTL_SECONDS` (optional) — how long shares should live (default 30 days)

3. Deploy this repo to Vercel (connect the GitHub repo). After deployment, set the frontend `VITE_SHARE_API` to your Vercel app URL (e.g. `https://your-app.vercel.app`).

4. The share endpoints are:
	- POST `/api/share` — create a share (returns `{ id }`)
	- GET `/api/share/:id` — retrieve share payload

Notes:
- The serverless function stores small JSON payloads (including images as data URLs). For large images consider storing media separately (S3) and storing only a reference in Upstash.
