# Claxen | Web Developer & Automation Specialist

A dark, terminal-inspired portfolio built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**. Features an animated network background, a typed terminal-style hero, and a content structure that's easy to edit from a single file.

**Live sections:** Home · Work (Services + Projects) · About (Bio + Skills) · Contact

---

## ✨ What's inside

- Next.js 14 App Router + TypeScript
- Tailwind CSS with a custom dark/signal-green/cyan theme
- Animated canvas network background (no heavy 3D dependencies — loads fast, works well on mobile)
- Typed "boot sequence" terminal hero
- All content (bio, services, projects, skills, contact info) lives in **one file**: `src/data/site.ts`
- Contact form that opens a pre-filled email (no backend/email service required)
- A chatbot UI scaffold (`src/components/ChatBotStub.tsx` + `src/app/api/chat/route.ts`) wired but disabled — flip it on later without touching the UI

## 📁 Editing your content

Everything you'll want to change day-to-day is in:

```
src/data/site.ts
```

That's your name, tagline, bio, services, projects, skills, and contact details — no need to touch component files to update copy.

---

## 🚀 Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

---

## 📱 Deploy from your phone: Termux → GitHub → Render

This assumes you already have the project as a folder (e.g. this zip, extracted) on your phone.

### 1. Install Termux and set it up

Install **Termux** from F-Droid (recommended over the Play Store version, which is outdated).

```bash
pkg update && pkg upgrade -y
pkg install git nodejs -y
```

Verify:

```bash
node -v
npm -v
git --version
```

### 2. Get storage access and move the project in

```bash
termux-setup-storage
```

Copy the extracted project folder into Termux's home, e.g. if you unzipped it in your phone's Downloads folder:

```bash
cp -r /sdcard/Download/claxen-portfolio ~/claxen-portfolio
cd ~/claxen-portfolio
```

### 3. Push it to GitHub

Create a **new, empty** repository on GitHub first (e.g. `claxen-portfolio`) — don't initialize it with a README, since you already have one.

Back in Termux:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<your-username>/claxen-portfolio.git
```

Push it — you'll be prompted for your GitHub username and a **Personal Access Token** (GitHub no longer accepts your account password over Git):

```bash
git push -u origin main
```

> **Getting a token:** on GitHub, go to Settings → Developer settings → Personal access tokens → Tokens (classic) → Generate new token, tick the `repo` scope, and use that token as your password when Termux asks.

### 4. Deploy on Render

1. Go to [render.com](https://render.com) and sign in with your GitHub account (works fine from a mobile browser).
2. Click **New +** → **Web Service**.
3. Select your `claxen-portfolio` repository.
4. Configure it:
   - **Environment:** Node
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`
   - **Instance Type:** Free is fine to start
5. Click **Create Web Service**. Render will build and deploy automatically — you'll get a live `.onrender.com` URL when it's done (first build takes a few minutes).

Every time you `git push` new changes from Termux, Render redeploys automatically.

### 5. (Optional) Custom domain

Once live, you can attach a custom domain under your Render service's **Settings → Custom Domains** — point your domain's DNS to the target Render gives you.

---

## 🔧 Making future edits from Termux

```bash
cd ~/claxen-portfolio
nano src/data/site.ts      # edit your content
git add .
git commit -m "Update content"
git push
```

Render picks up the push and redeploys automatically.

---

## 🤖 Enabling the chatbot later

1. Get an API key from [Groq](https://console.groq.com) and/or [Google AI Studio](https://aistudio.google.com/app/apikey).
2. Add them as environment variables in Render (**Settings → Environment**) and locally in `.env.local` (see `.env.example`).
3. Implement the provider call inside `src/app/api/chat/route.ts` — the frontend panel in `ChatBotStub.tsx` already calls this route and needs no changes.

---

Built by Claxen — Web Developer & Automation Specialist.
