---
title: "Keeping a solo Davao events map alive at $0/month with a Telegram bot"
date: "2026-12-26"
description: "Why I built LaagDVO to break out of institutional admin UI, and how I kept it from going stale with a $0/month 10-source scraper, Gemini Vision, and one-tap Telegram approvals."
tags: ["laagdvo", "automation", "supabase", "ai"]
draft: false
---

After months of building institutional, operations-heavy screens for JP Connect and OWWA, I wanted to build something completely different. I started [laagdvo.me](https://laagdvo.me) as a solo side project to try a map-first, more playful interface for finding weekend markets, runs, and gigs around Davao City and Samal.

It is still a new project with a small audience, and I hit the usual solo directory problem right away: local events here are scattered across separate Facebook pages, Instagram posts, TikTok clips, running sites, and ticketing links. If you have to hunt down flyers and copy dates by hand every evening, a side project dies fast.

Instead of letting it go stale, I built LaagDVO Scout to automate the boring part. It runs for $0/month on Supabase Edge Functions (Deno and grammY) and a daily GitHub Actions cron job, sending ready-to-review event cards straight to my Telegram.

![LaagDVO live events map and directory for Davao City and Samal](/projects/laagdvo-preview.webp "LaagDVO live events map for Davao City and Samal, kept stocked by the daily Scout ingestion pipeline.")

## Three entry points and a 9:00 AM daily run

LaagDVO Scout is split across three Supabase Edge Functions, one scheduled GitHub Actions workflow, and a local backup script:

- `telegram-ingest/index.ts` handles the grammY webhook, locked down with `X-Telegram-Bot-Api-Secret-Token` and a hard-coded admin `chat.id` check.
- `daily-discover/index.ts` exposes a `CRON_SECRET` Bearer endpoint triggered every morning at 9:00 AM PHT (`0 1 * * *` UTC) by `daily-discover.yml`.
- `ingest-social/index.ts` accepts normalized posts from a local Pop!_OS Playwright watcher (`watch.mjs`) if cloud scraping credits ever run out.

Manual moderation works from the same Telegram chat. I can forward a poster photo, type an event name to search the web, or reply to any bot card with a new image to attach or swap its poster.

![LaagDVO Scout Telegram bot /start interactive menu](/blog/laagdvo-scout-start.webp "The /start menu inside Telegram showing quick actions for discovery, poster ingestion, and manual event lookup.")

## Fanning out across 10 sources in parallel

When `/discover` or the 9:00 AM cron fires, `discoverDavaoEventsWithGemini` runs 10 upstream collectors concurrently with `Promise.allSettled` inside `EdgeRuntime.waitUntil`. If one provider is slow or rate limited, the rest of the batch still finishes.

Three structured feeds cost zero credits because they parse directly without an API broker: Eventbrite Davao via HTML `application/ld+json` Event blocks, PinoyFitness via its WordPress REST endpoint (`/wp-json/wp/v2/pf_event`), and Takbo.ph via `/wp-json/wp/v2/posts`.

The remaining seven collectors stay inside free tiers and monthly free credits:

- SerpApi `google_events` (three queries parsed deterministically in TypeScript) for concerts, conventions, SMX expos, and city festivals.
- SerpApi organic search scoped to `site:allevents.in/davao/` to read city-wide listings that sit behind Cloudflare 403 blocks.
- Apify scrapers capped at 2 GB RAM (within the $5/month free credit) watching 10 Davao Facebook pages, 5 Instagram handles, and local TikTok tags like `#davaoevents` and `#davaocityevents`.
- Tavily search covering Philippine ticketing platforms (Veent, Ticketmelon, RaceRoster, SMTickets, Ticket2Me) plus public social URLs outside my watched page list.

## Splitting structured parsing from Gemini Vision

Early tests hit two walls right away. Asking a lite model to convert 30 or more structured Google Events in one JSON response caused output truncation. On the social side, many Davao Facebook and Instagram posts put the date, venue, and fee inside the poster graphic with a two-word caption like "See you!".

Splitting the pipeline by data shape fixed both:

1. Structured Eventbrite JSON-LD and Google Events rows are parsed in TypeScript (`Asia/Manila`, `+08:00`) first. One lightweight `gemini-3.5-flash-lite` pass only classifies categories and rewrites descriptions into plain prose.
2. Unstructured text feeds (PinoyFitness, Takbo.ph, social captions, AllEvents snippets, Tavily results) go through a single schema-constrained Gemini extraction call.
3. Short or teaser Facebook and Instagram posts with attached graphics enter a quota-capped Vision pass that downloads up to 3 unseen poster images (4 KB to 1.5 MB) and reads dates, venues, and fees straight from the pixels in one batched multimodal call.

Keeping the extraction to one structured pass, one text pass, and one batched Vision pass keeps the whole daily run well inside free-tier RPM and RPD limits.

![Forwarding a TikTok screenshot to LaagDVO Scout to pull full event details from Facebook](/blog/laagdvo-scout-tiktok-to-fb.webp "Forwarding a TikTok event screenshot to LaagDVO Scout: the Vision pass reads the flyer and looks up the matching Facebook post for full event details.")

## Geo-pinning, Davao bounds, and poster cleanup

Before anything touches Postgres, every candidate passes through deterministic post-processing.

Venue coordinates match first against 34 curated Davao City and Samal venues (`davao-venues.json`, synced with `venues.ts`). Anything outside that list falls back to OpenStreetMap Nominatim bounded inside `DAVAO_BOUNDS`.

Eventbrite's radius search also tends to leak neighboring Davao del Norte and Davao del Sur municipalities into Davao results. `isOutsideDavaoAndSamal()` filters out Tagum, Panabo, Digos, Santo Tomas, Mati, Bansalan, Carmen, and Maco, alongside a spam filter for fake academic conferences.

For images, `tryFetchAndUploadPoster()` pulls the social thumbnail, Eventbrite image, or page `og:image`, checks the MIME type and size (up to 2 MB), and uploads it to the public `event-posters` Supabase Storage bucket.

## Interval-overlap deduplication and one-tap approvals

Ongoing month-long events, like holiday carnivals scraped mid-run with `start_at = today`, used to slip past exact-date checks and re-enter the queue every morning.

`findDuplicateEvent()` now checks pending, published, and rejected rows by exact `source_url` and by `[start_at, end_at]` interval overlap (±3 days) paired with normalized token-Jaccard title matching.

Each surviving candidate lands in Telegram with Publish, Keep Pending, Reject, and Edit in Admin inline buttons. Tapping Reject marks the row as `rejected` so future cron runs skip it, and deletes its uploaded file from Supabase Storage so rejected posters never pile up.

![LaagDVO Scout Telegram approval card with attached poster and one-tap Publish and Reject buttons](/blog/laagdvo-scout-poster-card.webp "A queued event card in Telegram with the uploaded poster attached and one-tap Publish, Keep Pending, Reject, and Edit in Admin buttons.")
