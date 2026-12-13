# 日本語 LearnJapanese

A personal Japanese learning webapp with daily timed sessions, flashcards, multiple-choice quizzes, and spaced repetition (SRS).

**Stack:** React + TypeScript + Vite + Tailwind CSS · Served by Nginx in Docker
**Storage:** Browser localStorage (no backend needed)
**Hosting:** QNAP NAS TS-233 (ARM64) via Docker Compose

## App preview

![LearnJapanese home screen on mobile](docs/screenshots/learnjapanese-home.png)

---

## Features

- **Timed sessions** — 5 to 60 minute study sessions with countdown timer
- **Two study modes** — Flashcard (flip & self-grade) or Multiple Choice
- **Spaced Repetition (Leitner)** — 5-box SRS schedules cards for optimal review
- **Categories** — Hiragana, Katakana, N5 Vocabulary, N4 Vocabulary, Travel Phrases
- **Daily streak** tracking and session history
- **Mobile-friendly** — works great on phone/tablet

---

## Development (macOS)

```bash
# Install dependencies
npm install

# Start development server with hot reload
npm run dev
# → http://localhost:5173
```

---

## Local Docker Test (production build)

### Start

```bash
# First time (or after code changes) — builds the image and starts the container
docker compose -f docker-compose.local.yml up --build -d
# → http://localhost:3000
# The -d flag runs it in the background (detached), so your terminal stays free
```

### Stop

```bash
# Stop the container (keeps the built image, fast to restart)
docker compose -f docker-compose.local.yml stop

# Or stop AND remove the container entirely (image is still cached)
docker compose -f docker-compose.local.yml down
```

> **Difference:** `stop` pauses the container. `down` removes it (but keeps the image).
> Either way, your app data in the browser (localStorage) is unaffected.

### Restart (no code changes)

```bash
# Start again without rebuilding — uses the existing image
docker compose -f docker-compose.local.yml up -d
```

### Restart after code changes

```bash
# Rebuilds the image from scratch, then starts
docker compose -f docker-compose.local.yml up --build -d
```

### Check if it's running

```bash
docker ps
# Look for a container with "learnjapanese" in its name and "0.0.0.0:3000->80/tcp" in ports
```

### View logs (if something looks wrong)

```bash
docker compose -f docker-compose.local.yml logs -f
# Press Ctrl+C to stop watching logs
```

---

## Deploy to QNAP NAS TS-233

### Option A: SSH + Docker Compose (recommended)

```bash
# On your Mac — copy project to NAS (replace NAS_IP and NAS_USER)
rsync -av --exclude node_modules --exclude dist \
  /path/to/LearnJapanese/ NAS_USER@NAS_IP:/share/Container/learnjapanese/

# SSH into NAS
ssh NAS_USER@NAS_IP

# Build and start container
cd /share/Container/learnjapanese
docker compose up -d --build

# App is now running at http://NAS_IP:8080
```

### Option B: Build ARM64 image on Mac (faster NAS startup)

```bash
# Build for ARM64 (QNAP TS-233 uses ARM Cortex-A55)
docker buildx build --platform linux/arm64 -t learnjapanese:latest .

# Save and transfer to NAS
docker save learnjapanese:latest | gzip | ssh NAS_USER@NAS_IP 'docker load'

# On NAS — start with compose
ssh NAS_USER@NAS_IP 'cd /share/Container/learnjapanese && docker compose up -d'
```

### Option C: QNAP Container Station (GUI)

1. Open Container Station on your NAS
2. Go to **Create > Create Application**
3. Paste the content of `docker-compose.yml`
4. Set the build context to your uploaded project folder
5. Click **Create**

---

## Production Build

```bash
npm run build
# Output: dist/ (~2-5MB static files)
```

---

## Project Structure

```
src/
├── components/     # SessionTimer, FlashCard, QuizQuestion, ProgressBar, etc.
├── data/           # JSON lesson files (hiragana, katakana, N5, N4, travel)
├── hooks/          # useSession (timer), useSRS (spaced repetition)
├── pages/          # Home, Study, Review, Settings
├── stores/         # localStorage progress store
└── types/          # TypeScript types
docker/
└── nginx.conf      # Nginx SPA config
Dockerfile          # Multi-stage build
docker-compose.yml  # QNAP production (port 8080)
docker-compose.local.yml  # Local test (port 3000)
```

---

## GitHub Setup

```bash
git init  # already done
git remote add origin https://github.com/YOUR_USERNAME/LearnJapanese.git
git add .
git commit -m "Initial commit: Japanese learning webapp"
git push -u origin main
```

---

## Updating the App

```bash
# On your Mac — make changes, then redeploy to NAS
rsync -av --exclude node_modules --exclude dist . NAS_USER@NAS_IP:/share/Container/learnjapanese/
ssh NAS_USER@NAS_IP 'cd /share/Container/learnjapanese && docker compose up -d --build'
```
# learnjapanese
