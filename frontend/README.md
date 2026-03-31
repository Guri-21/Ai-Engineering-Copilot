# 🚀 AI Engineering Copilot

A production-grade, serverless Next.js application designed to act as an AI-powered system architect and DevOps observability dashboard. Built with the **Vercel AI SDK** and **OpenAI (GPT-4o)**, this platform serves as a modern tool for answering system design queries and parsing dense log analytics.

![Next.js](https://img.shields.io/badge/Next.js-15+-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Vercel AI SDK](https://img.shields.io/badge/Vercel_AI_SDK-black?style=for-the-badge&logo=vercel)

---

## 🔥 Key Features

- **System Design Copilot**: An interactive streaming AI chat interface hooked natively into GPT-4o for answering architectural queries (Microservices, DB modeling, scalability).
- **Graceful Fallback Mode**: Generates a simulated AI character-by-character "mock streaming" fallback text if OpenAI API rate limits are hit or the key is omitted.
- **Log Anomaly Analyzer**: A drag-and-drop vector semantic search interface simulated to diagnose raw `.log` or `.txt` bytes and automatically extract root causes of cluster or pod failures.
- **DevOps Mesh Dashboard**: A purely glassmorphic command center providing mock insights into node latencies, database connections, and real-time infrastructure metrics.
- **Premium Silicon Valley UI**: Built atop `framer-motion` and Tailwind CSS 4 to highlight dark-mode glowing nodes and active-state animations.

## 💻 Tech Stack

- **Framework**: [Next.js (App Router)](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS (Glassmorphism & Radial Mesh Grid)](https://tailwindcss.com/)
- **Animation**: [Framer Motion](https://www.framer.com/motion/)
- **AI Integration**: [Vercel AI SDK](https://sdk.vercel.ai/docs) natively connected through heavily customized Serverless API routes (`/api/chat`, `/api/logs`).
- **Icons**: [Lucide React](https://lucide.dev/)

---

## 🚀 Quick Start (Local Development)

### 1. Clone the repository
```bash
git clone https://github.com/Guri-21/Ai-Engineering-Copilot.git
cd Ai-Engineering-Copilot
```

### 2. Install dependencies
Ensure you are using Node.js v18+.
```bash
npm install
```

### 3. Add Environment Variables
*(Optional)* Add an OpenAI API key to unlock real GPT-4o intelligence. If left blank, the UI gracefully downgrades to a simulated streaming model.
Create a `.env.local` file at the root:
```env
OPENAI_API_KEY=your_real_key_here
```

### 4. Run the Dev Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) inside your browser.

---

## ⚡ 1-Click Deployment to Vercel

This repository drops the traditional Docker-Compose backend entirely in favor of an API-centric Next.js Monolith, meaning it deploys flawlessly on Serverless Edges.

1. Create a free account on [Vercel](https://vercel.com/new).
2. Click **Import Repository** and select your GitHub fork.
3. Keep the default settings (Next.js config will automatically apply).
4. Expand the **Environment Variables** menu and paste `OPENAI_API_KEY`.
5. Hit **Deploy**. 

*You will have a live URL within 60 seconds.*

---

## 👤 Author
**Gurnoor Partap Singh Bhogal**

Built as a high-impact infrastructure observability and LLM capability demonstrator.
