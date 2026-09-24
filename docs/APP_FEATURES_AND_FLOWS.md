# LinkVerse: App Features & How It Works

> A detailed guide to the LinkVerse mobile app (iOS and Android, v1.2.0), based on the app's source code.
> Use it to plan website updates: what we offer, how it works, and how people use it.
>
> Each section begins with **How to use it** (plain wording the website can reuse) and then gives **How it works** (the technical detail behind it).
> The flowcharts use Mermaid, which GitHub and most Markdown viewers draw automatically.
>
> Source: `piyush-malviya-QA/Linkverse` (the app) and this repo (the website and web library).

---

## Table of contents

1. [LinkVerse at a glance](#1-linkverse-at-a-glance)
2. [Getting started: onboarding and accounts](#2-getting-started-onboarding-and-accounts)
3. [Ways to save a link (save flows)](#3-ways-to-save-a-link-save-flows)
4. [What happens to a link when you save it](#4-what-happens-to-a-link-when-you-save-it)
5. [Organizing and finding links](#5-organizing-and-finding-links)
6. [Resurface: read-it-later reminders](#6-resurface-read-it-later-reminders)
7. [Dead-link monitoring](#7-dead-link-monitoring)
8. [Sync and using multiple devices](#8-sync-and-using-multiple-devices)
9. [Web library, Pro and billing](#9-web-library-pro-and-billing)
10. [Settings reference](#10-settings-reference)
11. [Privacy and security](#11-privacy-and-security)
12. [Website update recommendations](#12-website-update-recommendations)
13. [Appendix: source file map](#13-appendix-source-file-map)

---

## 1. LinkVerse at a glance

**LinkVerse is a personal library for links saved from anywhere.** You share a link to LinkVerse from any app, and it:
- builds a clean preview (title, image, site, platform);
- removes tracking junk from the URL;
- stops you saving the same link twice;
- files the link into collections and tags.

After that, it **keeps your library alive**:
- It checks your links in the background and warns you when a page dies.
- It reminds you to come back to what you saved, on a spaced-repetition schedule.

Everything works **offline and without an account**. Signing in adds **real-time sync** across phones and the web library.

### Feature summary

| Feature | What it does | Where in the app | On the website today? |
|---|---|---|---|
| Quick Save from the share sheet | Save from any app without fully opening LinkVerse | System share sheet, then **Quick Save** | ✅ ("mobile share") |
| Add Link | Paste or type a URL, with instant preview | Library, then the **+** button | ⚠️ implied |
| Bookmark import | Import bookmarks HTML from Chrome, Firefox, Safari, Brave, Pocket, Raindrop or Instapaper | Settings, then **Import data** | ✅ (Chrome, Firefox and Safari only) |
| Export | Export the whole library as a JSON file | Settings, then **Export data** | ❌ |
| Rich previews | Title, description, image, favicon, author, platform | Automatic | ✅ |
| Platform detection | About 40 platforms recognised (YouTube, Spotify, X, Reddit, GitHub…) | Automatic | ⚠️ brief mention |
| Tracking-parameter cleaning | Removes `utm_*`, `fbclid`, `gclid`, `igsh`, `si`… | Automatic | ❌ |
| Short-link expansion | Follows bit.ly, t.co, youtu.be, amzn.to… to the real page | Automatic | ❌ |
| Duplicate protection | Never stores the same link twice, even across devices | Automatic | ❌ |
| Collections | Group links into collections; four starter collections are included | **Collections** tab | ✅ |
| Tags | Free-form tags, with suggestions from tags you already use | Save screens, filters | ✅ |
| Pin and Archive | Keep links close, or move them out of the way | Row menu, link detail | ✅ |
| Full-text search | Instant, word-prefix search across title, URL, domain and tags, with filters | **Search** tab | ✅ |
| Resurface reminders | Spaced reminders (1 → 3 → 7 → 14 → 30 → 60 → 90 days), with Snooze, Done, Skip | Save screens, **Resurface** screen, notifications | ✅ (simplified) |
| Dead-link monitoring | Daily background health check, plus an alert when links die | **Dead Links** screen, notifications | ✅ |
| Works without an account | Full app offline and signed out; your links move into your account when you sign in | Onboarding, then **Skip for now** | ❌ |
| Cross-device sync | Real-time sync between phones and the web library | Automatic when signed in | ✅ |
| Sync status and active sessions | See every device's sync health; sign out other devices remotely | Settings (signed in) | ⚠️ sessions only, in the FAQ |
| Web library | Browse, edit and bulk-manage your library in a browser | `/linkverse/dashboard` | ❌ never mentioned |
| Themes | Light, Dark or System | Settings, then **Appearance** | ✅ |
| Crash-report opt-out | Anonymous, scrubbed crash reports that you can switch off | Settings, then **Monitoring** | ❌ |

---

## 2. Getting started: onboarding and accounts

### How to use it

1. Open LinkVerse. An 8-slide tour introduces the app:
   1. Welcome
   2. Save from anywhere
   3. Collections and tags
   4. Browse your collections
   5. Search anything
   6. Resurface reminders
   7. Dead link checker
   8. Your data stays yours
2. On the last page you can **create an account**, **sign in**, or tap **Skip for now**. The whole app works without an account.
3. You can sign in later from **Settings**, using the card "Sign in for cloud sync & notifications".

### How it works

- **Sign-in method:** email and password only, through Supabase Auth. There is no Google, Apple or magic-link sign-in in the app.
- **Password rules** (checked live while you sign up):
  - at least 12 characters;
  - at least one uppercase letter, one lowercase letter and one number.
- **Email confirmation:** if the project requires it, the app shows "Check your email". The confirmation link opens `/linkverse/auth/confirmed` on the website.
- **Forgot password:** opens `/linkverse/reset-password` on the website.
- **Separate local library per account:**
  - Signed out, links live in a guest library on the device.
  - Each account gets its own library file.
  - When you sign in, your guest links are **merged into your account**. Duplicates are skipped, and the merged links upload on the next sync.
- **Sign out** only signs out *this* device. Your other devices stay signed in.
- **Account deletion:** not available in the app today.

```mermaid
flowchart TD
    A["Open LinkVerse"] --> B{"Onboarding completed before?"}
    B -- Yes --> L["Library tab"]
    B -- No --> O["8-slide tour<br/>(swipe / Next / Skip)"]
    O --> P["Auth page"]
    P --> Q{"Choice"}
    Q -- "Create account" --> S1["Email + strong password<br/>(12+ chars, Aa, 0-9)"]
    S1 --> S2{"Email confirmation required?"}
    S2 -- Yes --> S3["'Check your email'<br/>confirm, then sign in"]
    S2 -- No --> SI
    Q -- "Sign in" --> SI["Signed in"]
    S3 --> SI
    SI --> M["Guest links merged into account<br/>push token registered<br/>sync starts"]
    M --> L
    Q -- "Skip for now" --> G["Guest mode<br/>(everything local, no sync)"]
    G --> L
```

---

## 3. Ways to save a link (save flows)

There are **five ways into the library**. Four of them save one link at a time, and all four use the same save screen (**Quick Save** or **Add Link**). The fifth, **Import**, saves many links in one go.

| # | Entry point | Platform | Screen used |
|---|---|---|---|
| 1 | **Share sheet** from any app (browser, YouTube, X, Instagram…) | Android | Quick Save (floating, standalone) |
| 2 | **Share extension** | iOS | Quick Save (inside the app) |
| 3 | **+ button** in the Library: type a URL or tap **Paste** | Both | Add Link |
| 4 | **Deep link** `linkverse://add?url=…`, or tapping a "save failed" notification | Both | Add Link, with the URL filled in |
| 5 | **Import** a bookmarks HTML file | Both | Import |

### 3.0 Overview: every save path

```mermaid
flowchart LR
    subgraph Entry["Entry points"]
        E1["Android share sheet"]
        E2["iOS share extension"]
        E3["+ Add Link<br/>(type / Paste)"]
        E4["Deep link<br/>linkverse://add?url="]
        E5["Import bookmarks<br/>HTML file"]
    end

    E1 --> QS["Quick Save screen"]
    E2 --> QS
    E3 --> AL["Add Link screen"]
    E4 --> AL
    E5 --> IM["Import screen"]

    QS --> P["URL pipeline<br/>extract - clean - expand - safety - dedupe - preview"]
    AL --> P
    IM --> P

    P --> DB[("On-device library<br/>(SQLite)")]
    DB --> OB["Sync outbox"]
    OB -->|"signed in"| CLOUD[("LinkVerse cloud<br/>(Supabase)")]
    CLOUD --> OTHER["Your other phones<br/>+ web library"]
    DB --> N["Reminder scheduled<br/>(if chosen)"]
```

### 3.1 Options you can set when saving

Quick Save and Add Link offer the same options:

| Option | Details |
|---|---|
| **Collection** | Choose from your collections, or tap **+ New** to create one on the spot. Your **Default collection** (set in Settings) is pre-selected. |
| **Tags** | Type, then press comma, space or Enter to add a tag. Tags become lowercase and can use only `a-z`, `0-9` and `-`. Up to 6 suggestions come from tags you already use, plus a "Create 'tag'" chip. Backspace in the empty field removes the last tag. |
| **Remind me** | **Tomorrow**, **1 week** or **1 month**, or **Just keep it** (no reminders). The pre-selected choice comes from **Settings, then Default reminder**. |
| **Ignore this link** | Leaves the link out of dead-link checks. Useful for intranet, private or login-only pages. |

Neither save screen lets you edit the title or add notes. The web library can edit titles and tags.

### 3.2 Quick Save (Android share sheet and iOS share extension)

**How to use it:**
1. In any app, tap **Share**, then **LinkVerse**.
2. A small Quick Save card appears with a preview straight away.
3. Optionally pick a collection, tags and a reminder.
4. Tap **Save Link**. The card confirms "Link saved!" and closes itself. On Android you're back in the app you shared from.

**Why it feels instant:**
- **Save is enabled straight away.** The first preview is built from the URL itself: a readable title from the URL path (e.g. `/my-great-post` becomes "My Great Post") and the site's icon.
- The full preview (real title, image, description, platform) loads in the background. If you save before it arrives, the saved link is **updated automatically** once it does.
- On Android, Quick Save runs as its own lightweight window. The app keeps a background process warm, so the card opens fast.

```mermaid
flowchart TD
    A["User taps Share - LinkVerse"] --> B["Quick Save card opens<br/>(Android: floating window)"]
    B --> C{"Shared text arrives<br/>within 8 s?"}
    C -- No --> X["Close silently"]
    C -- Yes --> D{"Contains a URL?<br/>(first URL only)"}
    D -- No --> X
    D -- Yes --> E{"Valid http(s) URL?"}
    E -- No --> EI["'Invalid URL' shown<br/>user closes"]
    E -- Yes --> F{"http:// or private/<br/>localhost address?"}
    F -- Yes --> F1["No preview fetch<br/>title = domain"]
    F -- No --> G["Clean URL<br/>(strip trackers, https)"]
    G --> H{"Already in library?"}
    F1 --> H
    H -- Yes --> DUP["'This link is already saved'<br/>auto-close after 1.2 s"]
    H -- No --> I["Instant preview<br/>(title from URL, site icon)<br/>SAVE ENABLED"]
    I --> J["Background: full analysis<br/>(expand short link, fetch<br/>page + oEmbed)"]
    J --> K{"Resolved URL is a<br/>different saved link?"}
    K -- "Yes, not saved yet" --> DUP
    K -- No --> K2["Preview upgraded<br/>(real title, image, platform)"]
    I --> U["User picks collection,<br/>tags, reminder, Ignore"]
    U --> S["Tap Save Link"]
    S --> T{"Insert succeeds?<br/>(DB-level duplicate check)"}
    T -- Duplicate --> T1["'This link already exists'"]
    T -- Error --> T2["'Failed to save link'"]
    T -- OK --> V["'Link saved!'<br/>schedule reminder<br/>trigger sync"]
    V --> W["Auto-close<br/>(Android: back to source app)"]
    K2 -. "if already saved" .-> Z["Saved link updated<br/>with full preview"]
```

**Details:**

| Behaviour | Value |
|---|---|
| Wait for the shared text before giving up | 8 s |
| Auto-close after saving | 0.7 s (share window) / 0.25 s (in-app) |
| Auto-close when the link is a duplicate | 1.2 s |
| Links saved from one share | **Only the first URL** in the shared text |
| Dead link (404/410) | Saved anyway, marked **Dead** |
| Login-only page (401/403/429) | Saved, status **Unknown** |

### 3.3 Add Link (in-app **+** button)

**How to use it:**
1. In the Library, tap **+**.
2. Type or paste a URL, or tap **Paste** to take it from your clipboard. Text around the URL is ignored; LinkVerse finds the link inside it.
3. The preview appears after a short pause (0.8 s).
4. Choose your options and tap **Save**.

**How it differs from Quick Save:** Add Link waits for the full analysis before showing the preview. It also blocks dead links unless you tick **Ignore this link**.

```mermaid
flowchart TD
    A["Tap + in Library"] --> B["Type URL / tap Paste /<br/>arrive via deep link"]
    B --> C{"Valid URL?<br/>(adds https:// if missing,<br/>extracts URL from text)"}
    C -- No --> C1["'Please enter a valid URL'"]
    C -- Yes --> D["Wait 0.8 s after typing stops"]
    D --> E{"http:// or private address?"}
    E -- Yes --> E1["Simple preview, no fetch<br/>title = domain"]
    E -- No --> F["Full analysis<br/>(clean, expand, fetch, oEmbed)"]
    F --> G{"Original or final URL<br/>already saved?"}
    E1 --> G
    G -- Yes --> G1["'This link already exists<br/>in your collection'<br/>go back after 1.5 s"]
    G -- No --> H{"Page status"}
    H -- "404 / 410 dead" --> H1{"'Ignore this link' ticked?"}
    H1 -- No --> H2["Blocked: 'This link appears to be dead'"]
    H1 -- Yes --> P
    H -- "401/403/429" --> H3["Warning: 'Page requires login -<br/>saving anyway'"]
    H3 --> P
    H -- OK --> P["Preview card shown"]
    P --> Q["Pick collection, tags,<br/>reminder - tap Save"]
    Q --> R["Saved locally - reminder<br/>scheduled - sync triggered"]
```

### 3.4 Deep link and notification shortcuts

- `linkverse://add?url=<link>` (or `com.save.linkverse://add?url=…`) opens **Add Link** with the URL filled in. If onboarding isn't finished, the user goes to onboarding instead and the URL is lost.
- Tapping a **"save failed"** notification opens Add Link with that URL filled in, so you can retry. A **"duplicate"** notification opens the existing link.

### 3.5 Import bookmarks

**How to use it:**
1. Export your bookmarks as an **HTML bookmarks file** from Chrome, Firefox, Safari, Brave, Pocket, Raindrop or Instapaper.
2. In LinkVerse, go to **Settings, then Data, then Import data**, and pick the file.
3. Review the summary: how many links were found, unread vs. archived, the date range, and the number of tags.
4. Choose a collection to import into, then tap **Import**.
5. Keep the app open while it runs (the screen stays awake and a progress bar shows). At the end you'll see **Imported / Already in library / Skipped**.

**How it works:**
- Handles the standard Netscape bookmark HTML format.
- **Kept from the file:**
  - the original saved date (`time_added`);
  - tags (`tags="a,b"`);
  - archived status: Pocket's **Archive** section is imported as Archived, everything else as Unread.
- **Not kept:** browser folders. They don't become collections; everything goes into the one collection you choose. CSV, JSON and plain URL lists are not supported yet.
- Every link goes through the full pipeline (cleaning, safety check, preview, duplicate check), **6 links at a time**. The estimated time is about 2.5 s per batch of 6.
- **Reminders are off** for imported links.
- Unsafe or invalid URLs are **skipped**. Links you already have are counted as **duplicates**.

```mermaid
flowchart TD
    A["Settings - Import data"] --> B["Pick .html bookmarks file"]
    B --> C["Parse: links, dates, tags,<br/>Archive section"]
    C --> D{"Any links found?"}
    D -- No --> D1["'No links were found'"]
    D -- Yes --> E["Preview: count, unread/archived,<br/>date range, tags, ETA<br/>choose target collection"]
    E --> F["Import - 6 links in parallel<br/>(screen kept awake)"]
    F --> G{"Per link"}
    G -- "invalid / unsafe" --> S["Skipped"]
    G -- "already saved" --> DU["Duplicate"]
    G -- ok --> OK["Imported with original date,<br/>tags, unread/archived,<br/>no reminders"]
    S --> SUM["Summary screen"]
    DU --> SUM
    OK --> SUM
    OK --> SY["Queued for cloud sync"]
```

---

## 4. What happens to a link when you save it

Every save path runs the same pipeline. This is the technology behind the claim "**clean, rich, de-duplicated links, automatically**".

```mermaid
flowchart TD
    A["Shared text / typed text"] --> B["1. Extract first URL"]
    B --> C["2. Validate (http/https)"]
    C --> D["3. Clean<br/>strip ~45 tracking params<br/>upgrade http to https<br/>normalize"]
    D --> E{"4. Short link?<br/>(bit.ly, t.co, youtu.be ...)"}
    E -- Yes --> E1["Expand to real URL<br/>(keep original too)"]
    E -- No --> F
    E1 --> F["5. Safety check<br/>block localhost / private IPs"]
    F --> G["6. Duplicate check<br/>(original + final URL)"]
    G --> H["7. Fetch preview in parallel"]
    H --> H1["Web page<br/>(OpenGraph, Twitter cards,<br/>JSON-LD, title tag)"]
    H --> H2["oEmbed API<br/>(YouTube, Spotify, X, ...)"]
    H1 --> I["8. Merge best data<br/>reject placeholder titles<br/>pick best icon + image"]
    H2 --> I
    I --> J["9. Status<br/>OK / Dead / Unknown"]
    J --> K[("Saved on device")]
```

### 4.1 URL cleaning (privacy and tidiness)

- **Tracking parameters removed**, among others:
  - `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `utm_adgroup`
  - `gclid`, `gbraid`, `wbraid`, `gad_source`, `gad_campaignid`
  - `fbclid`, `fb_action_ids`, `fb_source`, `fb_ref`
  - `twclid`, `twitter_ref`, `li_fat_id`, `ttclid`, `pin_id`, `igsh`, `si`, `share_id`, `ref`, `referrer`, `src`
  - Flipkart's `lid`, `fm`, `_refId`, `_appId`
- `http://` links are upgraded to `https://`.
- The URL is normalised, but the parameters the page needs are kept.
- For duplicate checks, LinkVerse also builds a "canonical key". It ignores `www.`, the trailing slash, `#fragment` and the order of parameters. So `https://www.site.com/a/?b=1&a=2` and `site.com/a?a=2&b=1` count as the same link.

### 4.2 Short-link expansion

Known shorteners are followed to the real destination, and **both** URLs are kept:
- bit.ly, t.co, tinyurl.com, ow.ly, rebrand.ly, short.io, buff.ly, goo.gl, cutt.ly, wp.me
- amzn.to, amzn.in, a.co, dl.flipkart.com, fkrt.co
- youtu.be (expanded instantly, without a network call)
- vm.tiktok.com, vt.tiktok.com, instagr.am, fb.me, m.me, redd.it, pin.it

### 4.3 Rich previews

- LinkVerse fetches the page's `<head>` (up to 512 KB) and asks the platform's **oEmbed** API **at the same time**. The first good answer wins; the other gets 0.6 s more to add missing fields.
- **Title order:** oEmbed, then `og:title`, then `twitter:title`, then `<title>`, then a title made from the URL path.
- **Placeholder titles are ignored:** Cloudflare's "Just a moment…", "Threads • Log in", or a title that is only the platform name (e.g. "YouTube").
- **Images:**
  - YouTube thumbnails are upgraded to max resolution.
  - Signed CDN image links that expire are rejected, so previews don't break later.
- **Favicon:** the best icon the site declares (Apple touch icon first); otherwise Google's favicon service.
- **Getting past bot blocks:**
  - On Android, requests use a real Chrome network stack.
  - Sites that only serve full pages to link-preview crawlers get the matching crawler identity: Facebook, Instagram, Threads and WhatsApp use `facebookexternalhit`; X/Twitter uses `Twitterbot`; LinkedIn uses `LinkedInBot`; Slack uses `Slackbot`; Flipkart uses `Googlebot`.
- **Caching:** previews are cached for 1 h in memory and 24 h on the device.

### 4.4 Supported platforms

- **With embed data (oEmbed):** YouTube, Vimeo, TikTok, Twitch, Dailymotion, Wistia, Spotify, SoundCloud, Mixcloud, Bandcamp, X/Twitter, Reddit, Instagram, Pinterest, Tumblr, CodePen, Loom, Speaker Deck, WordPress.com, SlideShare, Issuu, DeviantArt, Flickr, Giphy, Dribbble, Kickstarter.
- **Recognised and labelled:** Netflix, Facebook, LinkedIn, Discord, Slack, GitHub, Stack Overflow, DEV, Hacker News, Figma, Medium, Behance, Wikipedia, Amazon (8 country stores), Google, Notion.

### 4.5 Link status

| Server response | Status shown | Meaning |
|---|---|---|
| 2xx / 3xx | **Alive** | Page works |
| 404, 410 | **Dead** | Page is gone |
| 401, 403, 429 | **Unknown** | Needs login, blocks bots, or rate limited |
| 5xx, timeout, offline | **Unknown** | Couldn't reach the page right now |

### 4.6 Safety

- Links to `localhost`, private networks (10.x, 192.168.x, 172.16–31.x, 100.64.x, link-local) and private IPv6 ranges are **never fetched**. This protects the device and your home network.
- You can still *save* these links; they just don't get a preview.
- Redirects to private addresses are blocked too.

### 4.7 Offline saving

- Saving **always works offline**. The link is stored with a simple preview (title from the URL, site icon) and status Unknown.
- It uploads the next time the device is online and signed in.

---

## 5. Organizing and finding links

### 5.1 Library (home tab)

- Three views, reached by tapping or swiping:
  - **All**: everything not archived
  - **Pinned**
  - **Archive**
- Links are grouped under **Today / Yesterday / This week / Earlier**, newest first. More load as you scroll, 60 at a time.
- **Each row shows:**
  - the site icon (or a coloured letter);
  - the title;
  - a status dot (alive / dead / unknown);
  - the domain and save time;
  - tags;
  - a pin ribbon if pinned.
- **Row actions:**
  - open in browser;
  - **⋮** menu: **Pin/Unpin, Archive, Share, Delete** (Delete asks for confirmation).
- A **sync indicator** in the header shows synced, syncing or error. Tap it to sync now.
- Tap **+** to add a link.

### 5.2 Collections

- **Stats bar** at the top: Total links · Pinned · Lists (collections) · Dead.
- **My Collections:** a two-column grid of cards with name and link count, plus a **New collection** card.
- **Starter collections** for new libraries: *Reading queue*, *Research vault*, *Design files*, *Inbox*.
- **Inside a collection (⋮ menu):**
  - **Rename**;
  - **Select & move**: tick several links and move them to another collection;
  - **Delete**: its links are kept and become uncategorised.
- **Smart filters:** **Dead Links** and **Resurface**.
- Collections are flat (no nesting). A link belongs to at most one collection. Tags work across collections.
- **Default collection** (Settings) is pre-selected on every save.

### 5.3 Search

- **Full-text search** across **title, URL, domain and tags**:
  - every word is matched as a prefix ("reac nat" finds "React Native");
  - results are ordered by relevance, then newest first;
  - results update as you type.
- **Filters:** **Tag**, **Collection** and **Domain**. Each is a searchable pick-list, and they can be combined. You can filter without typing anything to browse, for example, "everything from youtube.com tagged *recipes*".
- Search includes archived links.
- **Recent searches:** the last 8 are remembered. Tap one to re-run it, or tap *Clear all*.

### 5.4 Link detail

Tap any link to open its detail page:
- A large preview image, or a gradient if there's none. Below it: the title, the URL, and an **Open in browser** button.
- **Actions:**
  - **Pin**, **Share**, **Archive/Unarchive**, **Delete**;
  - while a reminder is active: **Snooze** and **Done**;
  - after finishing: **Re-queue** to start reminders again.
- **Description** with basic formatting (bold, italic, lists, links), collapsed to about 5 lines with **Show more**.
- **Properties:**
  - status (Alive / Dead / Unknown, with the reason) and an Ignored badge;
  - tags, collection, author;
  - when it was saved;
  - when it was last checked.

---

## 6. Resurface: read-it-later reminders

### How to use it

- When saving, choose **Remind me: Tomorrow / 1 week / 1 month**, or **Just keep it**.
- At **9:00 local time** on that day you get a **"Time to read"** notification with the link's title. Tap it to open the link.
- The **Resurface** screen (Collections, then Smart filters) lists **Today's Picks**. For each link, choose:
  - **Done**: read it; stop reminding;
  - **Snooze**: remind me later, at the next step in the schedule;
  - **Skip**: never remind me about this one.
- In link detail, **Re-queue** restarts reminders for a link you've finished.

### How it works

- **Spaced schedule:** 1 → 3 → 7 → 14 → 30 → 60 → 90 days. The starting step depends on your choice: Tomorrow = 1 day, 1 week = 7 days, 1 month = 30 days.
- **Snooze** moves to the next step. After the 90-day step the link is "all caught up".
- **Missed reminders:** overdue links are moved forward automatically when you open the Resurface screen, so you never face a pile of missed ones.
- **Today's Picks ranking** favours links that:
  - have never been resurfaced (+50);
  - are older (+2 per day, up to +60);
  - are still unread (+20);
  - haven't been shown for a while (+10 per day, up to +40).
- **Never resurfaced:** archived links, dead links (unless ignored), and links marked read or skipped.
- **Turning reminders off and on:**
  - Settings, then **Resurface reminders** off: cancels all scheduled reminders.
  - Turning it back on reschedules up to 60 pending ones.

```mermaid
stateDiagram-v2
    [*] --> Scheduled: Saved with "Remind me"
    [*] --> NoReminder: Saved with "Just keep it" / imported
    Scheduled --> Due: 9:00 on due date (notification)
    Due --> Scheduled: Snooze (next interval 1-3-7-14-30-60-90 d)
    Due --> Done: Done (marked read)
    Due --> Skipped: Skip
    Due --> Scheduled: Overdue - auto-snoozed
    Scheduled --> CaughtUp: Snoozed past 90 days
    Done --> Scheduled: Re-queue (restart at 1 day)
    CaughtUp --> Scheduled: Re-queue
```

---

## 7. Dead-link monitoring

### How to use it

- LinkVerse checks your saved links **in the background, about once a day**. When a page disappears, you get a notification: **"Links went dead — N links you saved are no longer reachable."**
- Open **Dead Links** (from the notification, or Collections, then Smart filters) to see every broken link. For each one:
  - **Fix URL** opens its detail page;
  - **Archive** marks it ignored and removes it from the list;
  - **Delete** removes it.
  - **Delete all** clears them in one go.
- To leave out links that can't be checked (intranet, login-only), tick **Ignore this link** when saving.
- Switch checks and alerts in **Settings, then Monitoring**:
  - **Health checks**;
  - **Dead link alerts**.

### How it works

- The operating system runs the background task at most once a day, at a time it chooses. Each run:
  1. syncs first;
  2. gets a 25-second budget.
- **Which links are checked:** only links **not checked in the last 7 days** and not ignored, in random order. Checks run in **batches of 5**, with growing pauses between batches to be gentle on sites.
- **Which links count as dead:** only a **404 or 410** response.
  - Login walls, bot blocks, rate limits, server errors and timeouts do **not** count; these links stay *Unknown*.
  - This avoids false alarms.
- Links to private or unsafe addresses are marked ignored automatically.
- Turning **Health checks** off also turns off Resurface reminders.

```mermaid
flowchart TD
    A["OS wakes background task<br/>(~daily)"] --> B["Sync with cloud"]
    B --> C{"Health checks on?"}
    C -- No --> Z["Stop"]
    C -- Yes --> D["Pick links not checked in 7 days<br/>and not ignored (random order)"]
    D --> E["Check 5 at a time<br/>(backoff between batches, 25 s budget)"]
    E --> F{"Response"}
    F -- "404 / 410" --> G["Mark Dead"]
    F -- "2xx / 3xx" --> H["Mark Alive"]
    F -- "401/403/429/5xx/timeout" --> I["Mark Unknown"]
    F -- "unsafe / private URL" --> J["Mark Ignored"]
    G --> K{"New dead links and<br/>alerts on?"}
    K -- Yes --> L["Notification: 'Links went dead'<br/>tap - Dead Links screen"]
```

---

## 8. Sync and using multiple devices

### How to use it

- Sign in with the same account on every phone, and open the **web library** in any browser.
- Links, collections, tags, pins, archive state and reminder progress stay **in sync in real time**.
- The cloud icon in the Library header shows the sync state. Tap it to sync now.
- **Settings, then Sync status** lists every device and whether it's *Up to date* (synced in the last 15 min) or *May be behind*.
- **Settings, then Active sessions** lists every signed-in device and browser, with IP address and last activity. You can **sign out any other session remotely**.

### How it works

**Offline first.**
- Every change is written to the on-device database first, so the app never waits for the network.
- Each change is also added to an **outbox** (a local queue of changes waiting to upload).
- Sync uploads the outbox and downloads changes from other devices.

**When sync runs:**

| Trigger | Timing |
|---|---|
| You save or edit anything | Within about 0.8 s (quick edits are grouped); saving also syncs immediately |
| App comes to the foreground | Immediately |
| A change arrives from another device (real-time channel) | Immediately |
| Silent push from the server (when another device changes something) | Immediately, even if the app is backgrounded |
| Safety-net timer | Every 5 min (every 45 s if the real-time channel is down) |
| Daily background task | About once a day |
| Tapping the sync icon | Immediately |
| Sign-in | Full sync |

**How each sync works:**
1. **Pull** changes in pages of 200.
2. **Remove duplicates** by URL.
3. **Push** the outbox: collections first, then links.
4. Report a heartbeat for the Sync status screen.

**Conflicts:**
- **The most recent edit wins.** Every change carries an edit timestamp, corrected for your phone's clock drift against the server clock.
- If two edits have exactly the same time, a delete wins.

**Deletes:**
- Deletes are "soft", so they reach every device.
- The phone forgets its own delete marker 90 days after it has uploaded.

**Duplicates across devices:**
- If two devices save the same page, the copies are merged automatically.
- The oldest save is kept, and tags, collection, pin and reminder are combined onto it.

**What syncs:**
- **Synced:** links and collections.
- **Stays on the device:** settings, preview cache, scheduled notifications.

```mermaid
sequenceDiagram
    participant P as Phone A
    participant C as LinkVerse Cloud
    participant B as Phone B
    participant W as Web library
    P->>P: Save link (local DB + outbox)
    P->>C: sync_push (batch)
    C-->>P: Current server rows (confirm)
    C-)B: Silent push "sync" + realtime event
    C-)W: Realtime event
    B->>C: sync_pull (since cursor)
    C-->>B: New/changed rows
    B->>B: Apply (latest edit wins) + dedupe
    W->>C: sync_pull
    C-->>W: New/changed rows
```

---

## 9. Web library, Pro and billing

### 9.1 Web library (`/linkverse/dashboard`)

Sign in on the website to reach a full browser version of your library. It uses the same data and sync as the app.

- **Views:** All / Unread / Pinned / Archived / Broken.
- **Layout:** sort options; grid or list layout.
- **Editing:**
  - edit title and tags;
  - pin, archive, and change read/unread;
  - move to a collection;
  - set a reminder (reminders themselves are delivered by the mobile app).
- **Bulk actions:** select many links, then move, tag, archive, delete or restore them; "Open all in tabs".
- **Collections:** create, rename, recolour, reorder, delete.
- **Tags:** rename and delete.
- **Command palette** and keyboard shortcuts.
- **Export:** JSON, CSV or bookmarks HTML. **Import:** JSON.
- **Account:**
  - Pro badge;
  - active sessions, with sign-out;
  - manage subscription and payment history.
- **Not available on the web yet:** saving new links (use the app or the browser extension); dead-link checks.

### 9.2 Pro and billing

- **Nothing in the app is limited or locked today.** All features are free. Pro status is only read and displayed ("Your subscription is active").
- **Get Pro** (Settings, then Billing) opens the website pricing page, **already signed in**:

```mermaid
flowchart LR
    A["App: Settings - Get Pro"] --> B{"Signed in?"}
    B -- No --> B1["'Sign in required'"]
    B -- Yes --> C["App calls create-handoff<br/>(one-time sign-in token)"]
    C --> D["Browser opens<br/>/linkverse/auth/handoff?token_hash=...&next=/linkverse/pricing"]
    D --> E["Website verifies token<br/>sets session cookie"]
    E --> F["Pricing page"]
    F --> G["Paddle checkout"]
    G --> H["Paddle webhook - customers /<br/>subscriptions tables"]
    H --> I["App sees Pro status<br/>in real time"]
    G --> J["Success page<br/>'Return to LinkVerse app'"]
```

- **Managing a subscription** (website): `/linkverse/dashboard/subscriptions` shows plan, next payment, payment method and cancellation. `/linkverse/dashboard/payments` shows payment history.

---

## 10. Settings reference

| Section | Setting | Default | What it does |
|---|---|---|---|
| Account | Sign in / account card | – | Email of the signed-in account, or "Sign in for cloud sync & notifications" |
| Preferences | Language | English | Only English is available today |
| Preferences | Appearance | System | Light / Dark / System |
| Preferences | Default collection | None | Pre-selected collection for Quick Save and Add Link |
| Monitoring | Health checks | On | Daily background dead-link checks (turning it off also stops reminders) |
| Monitoring | Dead link alerts | On | Notification when links go dead |
| Monitoring | Resurface reminders | On | "Time to read" notifications |
| Monitoring | Anonymous crash reports | On | Scrubbed crash reports (Sentry); switch off to send nothing |
| Save defaults | Default reminder | Tomorrow | Tomorrow / 1 week / 1 month / None |
| Save defaults | Ignore private URLs by default | Off | *(Stored but not yet used by the app)* |
| Data | Export data | – | JSON file. Android saves it to Downloads; iOS opens the share sheet |
| Data | Import data | – | Bookmarks HTML import (see §3.5) |
| Billing | Get Pro / Subscription | – | Opens the website pricing page, already signed in |
| Signed in | Active sessions | – | Devices and browsers signed in; remote sign-out |
| Signed in | Sync status | – | Each device's last sync |
| Signed in | Sign out | – | Signs out this device only |

---

## 11. Privacy and security

These claims are accurate and can go on the website:

- **Your links are private to you.** Every row in the cloud database is protected by row-level security, so only your account can read or write it.
- **Your sign-in is stored in the phone's secure storage** (Keychain on iOS, Keystore on Android).
- **Trackers are removed** from links before they're stored.
- **Safe previews.** LinkVerse never fetches private-network or localhost addresses, which protects your home network.
- **Crash reports are anonymous and optional.** Links, tokens, cookies and IP addresses are removed before sending. You can switch them off entirely.
- **Works without an account.** Nothing leaves the device until you sign in.
- **Sign out other devices** from Active sessions.
- **Export your data** at any time: JSON in the app; JSON, CSV or HTML on the web.

**Do not claim:**
- **End-to-end encryption.** The server can read link data.
- **An encrypted local database.** The phone's operating system protects the app's files, but the database itself isn't encrypted.
- **Account or data deletion from the app.** There isn't one yet.

---

## 12. Website update recommendations

### 12.1 New or expanded sections for the landing page

1. **"Save from anywhere, in two taps"**: show the Quick Save flow (share, card, save, back to your app). Stress that the preview is instant and the card closes itself.
2. **"Clean links, automatically"**: tracking-parameter removal, short-link expansion, duplicate protection. Easy to show with a before/after URL:
   `https://youtu.be/abc?si=XYZ` becomes `https://www.youtube.com/watch?v=abc`
3. **"Smart spaced reminders"**: say more than "tomorrow / week / month". Explain the 1 → 3 → 7 → 14 → 30 → 60 → 90-day schedule, Today's Picks, and Snooze / Done / Skip.
4. **"Honest dead-link alerts"**: a daily background check that flags only truly gone pages (404/410), with no false alarms from login walls.
5. **"No account needed"**: works fully offline and signed out; sign in later and nothing is lost.
6. **"Your library on the web"**: the web library isn't mentioned anywhere today. Show bulk actions, the command palette, and CSV/HTML export.
7. **"Works with the apps you use"**: expand the platforms section with the roughly 40 recognised platforms (§4.4).
8. **"Bring your bookmarks"**: list every supported import source: Chrome, Firefox, Safari, **Brave, Pocket, Raindrop, Instapaper**.
9. **A "How it works" flow** using the §3.0 diagram (save, clean, preview, organise, resurface, sync).

### 12.2 Accuracy gaps to fix on the website

| Website says | Reality in code | Suggested fix |
|---|---|---|
| Pro is "coming soon" (FAQ, pricing heading, README) | Pro tier is **live at $0** with a working Subscribe button (`src/constants/pricing-tier.ts`) | Decide on one: hide Pro, or launch it properly |
| Pro features: "Higher sync limits", "Priority link enrichment", "Advanced automation" | **Nothing is limited or locked** in the app | Remove these, or build them |
| Links flagged "dead, moved, or behind a login" | Statuses are only Alive / Dead / Unknown; only 404/410 count as dead | "Flags pages that have disappeared" |
| "Export or delete your data at any time" | Export exists; **no account or data deletion** | Add a deletion flow, or reword |
| Reminders: "tomorrow / next week / next month" | Spaced schedule of 7 steps, plus Snooze / Done / Skip | Expand the copy (see 12.1 #3) |
| Import "from Chrome, Firefox, Safari" | Also Brave, Pocket, Raindrop, Instapaper (bookmarks HTML) | List them all |
| Store buttons | Point to store home pages, not LinkVerse listings (`src/constants/links.ts`, `footer.tsx`) | Use the real listing URLs |
| Onboarding slide: "Links are stored locally" | True signed out; synced to the cloud once signed in | Reword in the app |

### 12.3 App behaviour to know before writing copy (bugs and limits found)

- **iOS share extension:** the native extension (expo-sharing) and the JS handler (react-native-receive-sharing-intent) use **different libraries**. Test on a device before advertising iOS sharing. The iOS path also accepts only `https://` links.
- **Only the first URL** in shared text is saved. Don't claim "save multiple links at once" from the share sheet.
- **Android "minimize after save" in the in-app flow does nothing.** There's no native `MinimizeApp` module. The standalone share card closes correctly.
- **`linkverse://add` deep link** checks `path === '/add'`, which may never match (`add` is parsed as the host). Test it.
- **The Dead Links help text** says 5xx and timeouts count as dead, and mentions a Wayback Machine button and long-press multi-select. None of these match the code. "Last checked 2 hours ago" is hard-coded.
- **The "Pro" badge** in the Settings account card shows for every signed-in user.
- **"Ignore private URLs by default"** is saved but never used.
- **The Dead Links "Archive" button** actually marks a link *Ignored*, not archived.
- **Language picker** has only English.
- **Titles, notes and tags can't be edited in the app.** Titles and tags can be edited in the web library. There are no notes anywhere.
- **Import** ignores the Default collection and doesn't turn folders into collections.
- **Website:**
  - The checkout success page links to `linkverse://checkout-complete`, which the app doesn't handle.
  - Some web-library links lack the `/linkverse` prefix: `/login`, `/pricing`, `/dashboard/subscriptions`, `/dashboard/payments`.
  - The `next` parameter in `/auth/handoff` and `/auth/callback` is not validated (a possible open redirect).

---

## 13. Appendix: source file map

| Area | App files (`Linkverse/`) |
|---|---|
| Share entry (Android) | `android/.../ShareDialogActivity.kt`, `modules/share-module/`, `app/quicksaveEntry.tsx` |
| Share entry (iOS) and deep links | `ios/expo-sharing-extension/`, `utils/shareHandler.ts` |
| Quick Save | `app/quicksave.tsx` |
| Add Link | `app/addlink.tsx` |
| Import / Export | `app/import.tsx`, `utils/bookmarkParser.ts`, `utils/importLinks.ts`, `utils/exportLinks.ts` |
| URL pipeline | `utils/urlExtractor.ts`, `utils/urlCleaner.ts`, `utils/urlResolver.ts`, `utils/urlSafety.ts` |
| Previews | `utils/analyzeLink.ts`, `utils/linkPreview.ts`, `utils/oEmbed.ts`, `utils/platformRegistry.ts`, `utils/placeholderTitles.ts`, `utils/imageValidator.ts`, `modules/browser-fetch/` |
| Local DB | `utils/db.ts`, `utils/cache.ts` |
| Screens | `app/(tabs)/index.tsx`, `search.tsx`, `collections.tsx`, `profile.tsx`, `app/collection/[id].tsx`, `app/links/[id].tsx` |
| Resurface | `utils/resurfaceEngine.ts`, `utils/notificationScheduler.ts`, `app/resurface.tsx` |
| Dead links | `utils/backgroundLinkChecker.ts`, `utils/linkCheckerScheduler.ts`, `app/deadlinks.tsx` |
| Sync | `utils/sync/syncEngine.ts`, `utils/sync/contract.ts`, `components/SyncProvider.tsx`, `utils/clockSkew.ts`, `supabase/migrations/` |
| Auth / sessions | `app/onboarding.tsx`, `app/auth.tsx`, `components/ActiveSessions.tsx`, `components/SyncStatus.tsx`, `utils/pushTokens.ts` |
| Billing | `utils/paddle.ts`, `components/SubscriptionProvider.tsx`, `supabase/functions/create-handoff/` |

| Area | Website files (this repo) |
|---|---|
| Landing page sections | `src/components/home/*` (hero, differentiators, feature-grid, how-it-works, platforms, pricing, faq, cta-band) |
| Pricing data | `src/constants/pricing-tier.ts` |
| Web library | `src/app/linkverse/(library)/dashboard/`, `src/library/` |
| Auth handoff | `src/app/linkverse/(site)/auth/handoff/route.ts` |
| Billing dashboard | `src/app/linkverse/(site)/dashboard/` |
