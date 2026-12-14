# NIE IEEE Student Branch (NISB) Official Website

The official, high-performance web platform for the **NIE IEEE Student Branch (NISB)** at The National Institute of Engineering, Mysuru. Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS, and Framer Motion.

---

## Table of Contents

1. [Tech Stack & Architecture](#tech-stack--architecture)
2. [Getting Started (Local Development)](#getting-started-local-development)
3. [How to Change / Update Core Team Pictures](#how-to-change--update-core-team-pictures)
4. [Emergency Hard Revert Guide (Rollback & Undo)](#emergency-hard-revert-guide-rollback--undo)
5. [Dynamic Google Sheets Events Feed](#dynamic-google-sheets-events-feed)
6. [Image Optimization & Caching Policy](#image-optimization--caching-policy)
7. [Project Directory Structure](#project-directory-structure)

---

## Tech Stack & Architecture

- **Framework**: Next.js 16 (App Router, Server Components & Route Handlers)
- **Language**: TypeScript 5
- **UI & Styling**: React 19, Tailwind CSS, Vanilla CSS Design System Tokens
- **Animations & 3D**: Framer Motion, GSAP, Three.js / React Three Fiber, Lenis Smooth Scroll
- **Dynamic Content**: Google Sheets GViz API with server-side caching & image proxying

---

## Getting Started (Local Development)

### Prerequisites
- Node.js (version 20.x or higher recommended)
- npm, pnpm, or yarn

### Installation & Run

```bash
# 1. Clone repository
git clone https://github.com/nisbweb/nisbweb.github.io.git
cd nisb-website

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

```bash
# Build for production validation
npm run build

# Start production server locally
npm run start
```

---

## How to Add or Update Team Pictures (Step-by-Step Guide)

Anyone on the team (leads, webmasters, PR coordinators) can easily add or update photos using the steps below. **No complex coding knowledge is required.**

---

### Method 1: Updating an Existing Member's Picture

Follow this when someone has sent a new profile picture and you want to replace their old photo.

#### Step 1: Prepare the New Image File
1. Make sure the photo is cropped to a **1:1 square** (e.g. 600×600 px or 700×700 px).
2. Save or convert the image to `.webp` format (see [Image Preparation Guide](#quick-image-preparation-guide-30-seconds) below).
3. Name it cleanly, for example: `SagarSingh_2026.webp` or `SagarSingh.webp`.

#### Step 2: Put the Image in the Team Assets Folder
Copy your new image file into:
```
public/assets/team/
```
*(Example: `public/assets/team/SagarSingh.webp`)*

#### Step 3: Update the File Reference in Code
Open [components/landing/TeamSection.tsx](file:///f:/xyz/NISB-Website/components/landing/TeamSection.tsx) in VS Code or your editor.

1. Press `Ctrl + F` (or `Cmd + F` on Mac) and search for the person's name (e.g., `"Sagar Kumar Singh"`).
2. Update the `img` line to point to the new file:
```typescript
{
  name: 'Sagar Kumar Singh',
  role: 'Chairperson',
  category: 'core',
  society: 'Executive Board',
  img: '/assets/team/SagarSingh.webp',      // <--- Point to your new image here
  fallback: '/assets/team/SagarSingh.jpg',
},
```

> [!NOTE]
> **Instant Update & Zero-Cache Guarantee!**  
> 1. `next.config.ts` sends `no-cache, no-store, must-revalidate` for all `/assets/team/*` images.
> 2. `TeamSection.tsx` includes an automatic version tag: `const TEAM_IMAGE_CACHE_TAG = 'v=...'`. Whenever you update any team image, you can increment this tag (e.g. from `v=20260910_v2` to `v=20260910_v3`) to immediately force all visitor browsers, mobile devices, and CDNs to instantly display the new photo without needing hard refresh (`Ctrl + F5`) or clearing browser cache!

---

### Method 2: Adding a Brand-New Team Member

Follow this when a new member joins the core team, chapter leads, or tech team.

#### Step 1: Drop the Image into `public/assets/team/`
Place the member's photo in:
```
public/assets/team/<Firstname>.webp
```
*(Example: `public/assets/team/RohanSharma.webp`)*

#### Step 2: Add Their Profile to `TeamSection.tsx`
Open [components/landing/TeamSection.tsx](file:///f:/xyz/NISB-Website/components/landing/TeamSection.tsx).

Locate the `TEAM_MEMBERS: TeamMember[] = [` array around line 18. Scroll to the desired section (e.g., Core, Chapter Leads, or Tech Team) and copy-paste this block:

```typescript
{
  name: 'Rohan Sharma',
  role: 'Joint Secretary',
  category: 'core',                           // Choose: 'core' | 'chapter' | 'tech'
  society: 'Executive Board',                 // Society/Domain name
  img: '/assets/team/RohanSharma.webp',       // Your image in public/assets/team/
  fallback: '/assets/team/RohanSharma.jpg',   // Optional JPG fallback
  linkedin: 'https://www.linkedin.com/in/rohansharma', // Optional: leave empty if none
  instagram: 'https://instagram.com/rohansharma',     // Optional: leave empty if none
},
```

#### Category Options Explained:
| Category | Tab on Website | Examples |
| :--- | :--- | :--- |
| `'core'` | **Core Team** | Chairperson, Vice Chair, Treasurer, General Secretaries |
| `'chapter'` | **Chapter Leads** | CS Chair, WIE Chair, CASS Chair, RAS Chair, GRSS Chair |
| `'tech'` | **Tech Team** | Technology Coordinators, Web Dev Leads, System Admins |

---

### Method 3: Removing a Team Member
If a member graduates or steps down:
1. Open [components/landing/TeamSection.tsx](file:///f:/xyz/NISB-Website/components/landing/TeamSection.tsx).
2. Find their block in `TEAM_MEMBERS`.
3. Simply delete the `{ ... },` block (or comment it out with `/* ... */`).
4. Save the file.

---

### Quick Image Preparation Guide (30 Seconds, No Photoshop)

If someone gave you a raw camera photo, phone selfie, or large JPEG/PNG, follow these quick steps:

1. Open free web tool: **[Squoosh.app](https://squoosh.app)** or **[Ezgif.com](https://ezgif.com/jpg-to-webp)**.
2. Drag & drop the member's photo.
3. **Resize**: Set Width to `600px` and Height to `600px` (or 700×700).
4. **Format**: Select **WebP** with Quality around **80%**.
5. Click **Download**. Your file is now perfectly optimized (~30 KB to 50 KB)!
6. Move the downloaded file into `public/assets/team/`.

---

### How to Save & Publish Your Changes to GitHub

Once you've tested on `localhost:3000#team`:

```bash
# 1. Check changed files
git status

# 2. Stage your changes
git add public/assets/team/ components/landing/TeamSection.tsx

# 3. Commit with a clear message
git commit -m "feat(team): update Chairperson profile picture"

# 4. Push to GitHub
git push origin main
```

---

## Emergency Hard Revert Guide (Rollback & Undo)

If you made a mistake (syntax error, broken layout, accidental deletion) and want to **undo everything immediately**, choose the matching scenario:

### Scenario 1: You haven't committed yet (Instant Local Undo)

You edited files or replaced pictures, but **haven't run `git commit`**.

```bash
# Undo ALL changes to TeamSection.tsx immediately:
git restore components/landing/TeamSection.tsx

# Undo changes to ALL code files in the project:
git restore .

# Delete any newly added image files from the team folder:
git clean -fd public/assets/team/
```

---

### Scenario 2: You committed locally, but HAVE NOT pushed to GitHub yet

You ran `git commit`, but haven't run `git push`.

```bash
# NUCLEAR HARD REVERT (Erases the last commit completely and resets all files):
git reset --hard HEAD~1

# SOFT REVERT (Removes the commit but keeps your files intact so you can fix mistakes):
git reset --soft HEAD~1
```

---

### Scenario 3: The change is ALREADY PUSHED to GitHub (Production Safe Revert)

The broken change is already live on GitHub or the production site.

```bash
# 1. View recent commits to find the broken commit hash
git log --oneline -n 5

# 2. Revert that specific commit (replace abc1234 with your commit ID)
git revert abc1234

# 3. Push the fix to production
git push origin main
```

---

### Scenario 4: You accidentally deleted or replaced an original team picture

If you overwritten `SagarSingh.webp` and need the old one back:

```bash
# Restore the exact image file from previous commit:
git checkout HEAD~1 -- public/assets/team/SagarSingh.webp
git checkout HEAD~1 -- public/assets/team/SagarSingh.jpg

# Confirm it's back:
git status
```

---

## Dynamic Google Sheets Events Feed

The **Cinematic Events Showcase & Feed** (`CinematicEventsSection.tsx`) dynamically synchronizes with NISB's central Google Spreadsheet in real time.

### How the Synchronization Works:
1. **Live Google Sheet**: Events are edited by the branch in the official spreadsheet:
   - **Spreadsheet ID**: `1wHYE0SCpAApAzRKL2BQmEXrTDtxSh6LQ9EPy_27GWlI`
   - **Format**: Column A (Name), Column B (Date), Column C (Google Drive Image), Column D (Organiser), Column E (Venue).
2. **Server-Side Cache Route**: `/api/events` fetches from Google GViz with a 25-second cache buffer (`Cache-Control: public, s-maxage=25`).
3. **High-Speed Poster Proxy**: When a Google Drive link is provided (`https://drive.google.com/...` or `https://lh3.googleusercontent.com/d/<ID>`), it is automatically routed through:
   `/api/events/poster/<ID>`
   - This proxy requests the pre-rendered 800px Google CDN thumbnail (`=w800`), reducing file size by 60–80%.
   - The image is cached on disk in `public/assets/posters/<ID>.jpg` and served with `Cache-Control: public, max-age=31536000, immutable`.
   - Subsequent loads take **< 5 milliseconds** from local disk!
4. **Auto-Sync Triggers**:
   - Page load / mount.
   - Every 3 minutes automatically.
   - When switching back to the browser tab (`visibilitychange` / `window.focus`).
   - Manual sync via `/api/events?refresh=true`.

### Google Drive Sharing Requirements for New Posters:
When adding a new event image to the Google Sheet:
- Upload the poster to Google Drive.
- Right click $\rightarrow$ **Share** $\rightarrow$ **General Access** $\rightarrow$ Set to **"Anyone with the link can view"**.
- Paste the share link directly into Column C of the Google Sheet.

---

## Image Optimization & Caching Policy

Team photos under `/assets/team/` are configured in [next.config.ts](file:///f:/xyz/NISB-Website/next.config.ts) with conditional ETag validation:
```typescript
{
  source: '/assets/team/:all*',
  headers: [
    {
      key: 'Cache-Control',
      value: 'public, max-age=0, must-revalidate',
    },
  ],
}
```
Because of `max-age=0, must-revalidate`, modern browsers re-check the server's ETag on page load:
- If the image hasn't changed, the browser uses the cached image instantly (`304 Not Modified`).
- If an image is updated or replaced, the browser immediately receives the new image **directly without needing a manual hard refresh**.

---

## Project Directory Structure

```
NISB-Website/
├── app/
│   ├── api/
│   │   ├── events/
│   │   │   ├── route.ts                 # Dynamic live Google Sheet events endpoint
│   │   │   └── poster/[id]/route.ts     # High-speed cached image proxy for Drive posters
│   ├── globals.css                      # Master design tokens & typography
│   ├── layout.tsx                       # Root layout & meta tags
│   └── page.tsx                         # Main landing page assembler
├── components/
│   ├── landing/
│   │   ├── TeamSection.tsx              # Core & Chapter Team member deck
│   │   ├── CinematicEventsSection.tsx   # Live dynamic events carousel & grid
│   │   ├── SocietyFestsSection.tsx      # Chapters flagship fests with watermarks
│   │   ├── PublicationsSection.tsx      # Manas & Jijnasa archive editions
│   │   ├── BlogsAndPodcastSection.tsx   # Substack RSS feed & Tech N Tales
│   │   ├── SiteFooter.tsx               # Affiliations, Google Maps, contact details
│   │   └── Navbar.tsx                   # Futuristic glass header & mobile drawer
├── lib/
│   └── events-feed.ts                   # Google Sheet GViz parser & URL sanitizer
├── public/
│   └── assets/
│       ├── team/                        # Core team member photos (.webp & .jpg)
│       └── posters/                     # Local disk cache for event poster images
└── README.md                            # Documentation & Maintenance Manual
```

---

## Contributing & Branch Guidelines

1. Always create a feature branch before making major changes:
   ```bash
   git checkout -b feature/update-team-2026
   ```
2. Test code and verify with TypeScript before committing:
   ```bash
   npx tsc --noEmit
   npm run build
   ```
3. Commit with clear, descriptive commit messages:
   ```bash
   git commit -m "feat(team): update executive board portraits for 2026-27 term"
   ```
4. Push and open a Pull Request for review.
