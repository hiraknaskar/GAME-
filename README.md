# Gaon Se Crorepati

## Game Concept
An engaging idle/business simulation game where you start from a rural village ("Gaon") and work your way up to become a millionaire ("Crorepati"). Manage your daily life, work, build businesses, invest in land, manage your bank account, and buy luxury assets.

## Live Vercel URL
*Upload to GitHub and link Vercel URL here.*

## Tech Stack
- **Frontend Framework**: React 19, Vite
- **Styling**: Tailwind CSS (v4), Lucide React Icons
- **AI Integration**: Google Gemini API ready (`@google/genai`)
- **State Management**: React Context API

## Current Features
- **Dashboard**: Track your current progress, money, and overall stats.
- **WorkShop**: Engage in basic daily work or freelance jobs to earn initial income.
- **Business Area**: Start and manage various businesses to generate passive income.
- **Land Market**: Buy, sell, and develop real estate for long-term growth.
- **Bank**: Deposit, withdraw, and earn interest on your money.
- **Assets Showroom**: Buy luxury assets (cars, etc.) to increase your net worth.
- **Game Engine**: Custom game loop handling daily progression and events.

## Upcoming Features
- Dynamic event simulation affecting markets and jobs.
- AI-driven dynamic market fluctuations powered by Gemini.
- Multi-tier business progression paths.
- More diverse assets and investment options.
- Persistent save states and cross-device sync.

## Setup and Running

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

## Vercel Deployment
This project is built on Vite and React. Deployment to Vercel is straightforward:
1. Push this repository to GitHub.
2. Sign in to Vercel and select "Add New Project".
3. Import your GitHub repository.
4. Leave the Framework Preset as `Vite` (Vercel automatically detects it).
5. Click "Deploy".
