# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Everyday Windows 10/11 home users. Their WiFi feels slow or drops out. They do not know if the router, the ISP or the time of day is the cause. They want a plain answer, not network jargon. They arrive from a GitHub link, a search or a share, and they decide in one visit if the app is safe and worth a download.

## Product Purpose

WiFi Health Monitor is a free, open-source Windows desktop app. It watches the WiFi connection all day and turns it into a health score, a history and a short forecast. The landing page exists to make a non-technical visitor download it with confidence. Success is a click on the download link to the GitHub release.

## Positioning

One app is the whole WiFi health check: live signal and health score, scheduled and on-demand speed tests, device scanning, history with ISP-throttling evidence and best download times, and short-term forecasts. Everything runs locally on the user's own PC.

## Operating Context

- The user downloads a self-contained build (the .NET runtime is bundled) from GitHub Releases. There is no installer, no account and no sign-up.
- The app starts to monitor at launch. Health data refreshes about every 30 seconds. Automatic speed tests run hourly through the Ookla Speedtest CLI, and the user can run one on demand.
- Data stays in a local SQLite database. There are no cloud uploads, no telemetry and no tracking.
- Forecasts start in a statistical mode and switch to ML.NET after about 500 data points.

## Capabilities and Constraints

- Windows 10/11 (64-bit) only. It uses Windows APIs (netsh, wmic). Mac and Linux are not supported, and no date is promised.
- Monitoring is passive and does not slow the connection. Only speed tests use bandwidth.
- Features: live signal strength and health score; latency tracking; speed tests; network device scanning with vendor identification and new-device alerts; historical analytics (ISP performance, stability, best/worst download hours, throttling patterns); signal-drop and slowdown forecasts; tips (weak signal, 5GHz, channel, security).
- Current release: v2.0.0, December 2025. The repo has no LICENSE file, so the page makes no licence claim (owner decision, 2026-10-15). Download target: `https://github.com/temiye18/wifi-health-monitor/releases/tag/v2.0.0`. Source: `https://github.com/temiye18/wifi-health-monitor`.
- Open: the download size. The old page says "225MB" in one place. Confirm before the page states a size.

## Brand Commitments

- Name: "WiFi Health Monitor".
- Existing tagline: "Stop guessing. Start knowing."
- Voice: plain, direct, a little dry. Speak to a home user, not a network engineer.
- Standing preference (2026-10-15): the owner wants a conventional, premium product landing page, not a themed or neo-brutal world. The quality bar is Linear, Stripe/Vercel, Apple product pages and Raycast. Dark theme (changed from light on 2026-10-15 at the owner's request), no gradient colours. Premium type, generous spacing, smooth motion.
- Content source: `C:\Users\xps\Documents\Projects\YEAR_2025\VIBE_CODE\WiFiHealthMonitor\LANDINGPAGE.md` (the owner's content brief). Its copy is binding; its old design notes (Inter, Lucide, card grids) are superseded.

## Evidence on Hand

- App screenshots in `public/`: `overview.png`, `analytics1.png`, `analytics2.png`, `prediction_1.png`, `prediction_2.png`, `speedtest.png`.
- Measured forecast accuracy: statistical mode 30–75%, ML.NET mode 60–85%. Accuracy depends on how consistent the network is.
- There are no testimonials, user counts, star counts, press or reviews. Do not invent any.

## Product Principles

1. Answer the home user's question first ("why is my WiFi bad?"). Put the technical detail one layer down.
2. Show the real app. Screenshots are the proof; do not fake data or metrics.
3. Trust is earned by facts: local data, open source, no account.
4. Never overclaim the forecasts. Always state accuracy as a range that depends on the network.
5. One clear action: download for Windows.
