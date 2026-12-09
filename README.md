# DriveShare: HCI course project website

DriveShare is a peer-to-peer driveway parking concept from a Human-Computer Interaction course (Fall 2025): homeowners rent out unused driveway space, and drivers reserve it.

This repository is the project website. It presents the concept, the user research and the course deliverables. It is not a working parking app: there is no booking, payment or account system behind it.

Project site: https://driveshare.mukhtarov.dev/

## My role

I designed and built this website with Next.js, React, TypeScript and Tailwind CSS.

## What the project included

- Interviews with students about parking, grouped into four themes
- Four personas, an empathy map and an experience map
- A paper prototype, then medium- and high-fidelity prototypes in Figma
- A think-aloud test of the medium-fidelity prototype with three participants
- A review of the design against Nielsen's 10 usability heuristics

## What is on the site

- `/`: the concept (problem, how it would work, trust and safety)
- `/features`: the intended driver and homeowner features
- `/analysis`: research themes, personas, empathy map and experience map
- `/deliverables`: six course documents, the FigJam board and two videos
- `/team`: the team, with links to course blogs

## Intended features (concept, not implemented)

For drivers:

- Search for nearby driveway parking
- See price and availability windows
- Read the house rules before booking
- Reserve a spot and get directions

For homeowners:

- List a driveway and its availability
- Set price and time windows
- State parking rules
- Earn income from unused space

## Tech stack

- Next.js 15 (App Router), React 19, TypeScript
- Tailwind CSS 4, Lucide icons
- Biome for linting and formatting
- Deployed on Vercel

## Run locally

```bash
npm install
npm run dev
```
