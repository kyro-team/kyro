# Kyro

Kyro is a calendar app that predicts how each event will affect your energy, suggests a better plan, and helps you reflect on your day.

We built it for Stanford CS 147 as a React Native app that runs on iOS and Android. It won Most Novel Product, Best Concept, and three more awards among 23 teams.

![Kyro cover](kyro-ts/portfolio%20images/01-cover.png)

## Why We Built It

We interviewed 9 people in the Bay Area about mental well-being. The pressure of too many colliding commitments kept coming up.

## What It Does

### Plan

See your day with a Kyro score on each event, from 0 (drained) to 100 (energized). Kyro flags events that could drain you and tells you why.

![Plan screen with notes](kyro-ts/portfolio%20images/02-plan.png)

### Reschedule

Kyro finds a better time for a draining event and shows how the score would change before you confirm.

![Rescheduling an event](kyro-ts/portfolio%20images/04-reschedule.gif)

### Reflect

Talk or type about your day. Kyro asks follow-up questions, sums up what you said, and lets you edit the summary before saving it.

![Reflecting by voice and by text](kyro-ts/portfolio%20images/05-reflect.gif)

### Learn

See your week at a glance: your average score, daily energy, and what energizes or drains you.

![Weekly insights](kyro-ts/portfolio%20images/06-weekly-insights.png)

## How the Kyro Score Works

Each event starts with the energy it usually leaves you with. Kyro then subtracts points for:

- **A full day:** 1 point for every 12 minutes already scheduled earlier that day
- **No break:** 1 point for every 11 minutes spent without a real break. A 90-minute break clears this, and shorter breaks clear part of it.
- **An overlap:** 15 points if it clashes with another event

For example, a coffee chat that usually leaves you at 80 drops to 50 when it follows three events with no break. Moved to after a 90-minute break, it goes up to 65.

The full calculation is in [`energy.ts`](kyro-ts/src/data/energy.ts).

## Built With

- **App:** React Native, Expo, TypeScript
- **Reflection and voice transcription:** Google Gemini
- **Accounts and saved reflections:** Supabase
- **Animation:** Reanimated

## Run It Locally

You'll need Node 20.19.4 or newer, a [Gemini API key](https://aistudio.google.com/apikey), a [Supabase](https://supabase.com) project, and an iOS simulator (Mac with Xcode) or Android emulator.

1. Clone the repo and install:

   ```bash
   git clone https://github.com/kyro-team/kyro.git
   cd kyro/kyro-ts
   npm install
   ```

2. Create a file called `.env` inside `kyro-ts`:

   ```
   GEMINI_API_KEY=your_key_here
   ```

3. Our original Supabase project is offline, so connect your own. In [`kyro-ts/src/lib/supabase.ts`](kyro-ts/src/lib/supabase.ts), replace `supabaseUrl` and `supabaseKey` with your project's URL and publishable key.

4. Start the app, then press `i` for iOS or `a` for Android:

   ```bash
   npx expo start --clear
   ```

5. Create an account with an email and password to get past the sign-in screen.

If you change your key later, start with `--clear` again so the app picks it up.

> **Keep your key private.** It gets built into the app, so don't share a build that contains it. `.env` is already ignored by Git.

## What's Real and What's Sample Data

This is a working class prototype, not a finished product.

| Feature | Status |
|---|---|
| Kyro scores, warnings, and suggested times | Calculated live |
| Voice and text reflection | Uses Gemini. Needs your API key. |
| Email sign-in and saved reflections | Uses Supabase. Needs your own project. |
| Today's events | Sample day. Changes reset when the app restarts, and it isn't connected to a real calendar yet. |
| Weekly insights | Sample data |
| Google sign-in | Not finished |

Signing in works with a new Supabase project. Saving reflections and showing your name also need the `profiles` and `reflections` tables and the `create_reflection_with_items` function, which aren't included in this repo.

## Project Structure

```
kyro-ts/
├── App.tsx              Entry point
├── context/             Sign-in state
├── src/
│   ├── components/      Shared UI, grouped by feature
│   ├── data/            Sample day and Kyro score
│   ├── lib/             Supabase connection
│   ├── navigation/      Tabs and screen flows
│   ├── screens/         Home, Plan, Chat, Learn, Profile, Auth
│   ├── services/        Gemini and saving reflections
│   ├── theme/           Colors, type, spacing, shadows
│   └── utils/           Animation, haptics, local storage
├── portfolio/           Drafts and earlier versions of the images
└── portfolio images/    Final project images
```

## Design Process

We went from interviews and empathy maps to sketches, a paper prototype, usability tests, a medium-fidelity Figma prototype, heuristic evaluations, and this app.

![Design process, from interviews to the final app](kyro-ts/portfolio%20images/07-design-process.png)

## Team

- **Gabriella U.**: Designer, Developer and User Researcher
- **Amesha B.**: Developer and User Researcher
- **Gil S.**: Developer and User Researcher
- **Bennie N.**: Designer and User Researcher
