# Answerly.ai (Ready-to-deploy)

This project is a ready-to-deploy Next.js demo for **Answerly.ai** — an AI-powered student Q&A site.
It uses `gpt-4o-mini` by default in the API code and includes AdSense placeholders ready for later monetization.

## Quick start (local)

1. Unzip the project and open a terminal in the project folder.
2. `npm install`
3. Create a `.env.local` file with:
```
OPENAI_API_KEY=sk-...
```
4. `npm run dev`
5. Open http://localhost:3000

## Deployment to Vercel (short steps)
1. Push this repo to GitHub (create new repository).
2. In Vercel, import the repo and set the framework to **Next.js**.
3. Add Environment Variable in Vercel: `OPENAI_API_KEY` (your key).
4. Deploy. Your site will be available at `https://<project>.vercel.app`.

## Notes
- Do NOT commit `.env.local` or any API keys to GitHub.
- AdSense: add ad code in `/components/AdSlot.js` or via Vercel header injection after account approval.
