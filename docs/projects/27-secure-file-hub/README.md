# 27. Secure File Hub (LWS Hardening)

Level: Advanced. Time: 3h. API v67. Branch: `project/27-secure-file-hub`.
Prereq: projects 9 (downloads), 20 (PDF content).

Business scenario A1/A3: a hub for quote PDFs plus telemetry exports with an
audit mindset.
Persona: finance approver + ops analyst.

## What you build

`secureFileHub` on user-mode `FileHubService`: file upload, `blob:`
downloads, `textContent`-only previews (no `innerHTML`), no
MutationObserver, LWS ESLint rules enforced, and a documented Trusted Mode
boundary for the one chart widget (shared with project 23).

## Concepts

| Concept                            | Where you meet it                         |
| ---------------------------------- | ----------------------------------------- |
| LWS ESLint rules                   | Author-time proof of clean patterns       |
| `blob:` downloads                  | The only v67-safe download path           |
| `lwc:dom="manual"` + `textContent` | Previews without `innerHTML`              |
| User-mode file reads               | Sharing-respecting ContentDocument access |

## Setup

Deploy the bundle plus `FileHubService.cls`; run `npm run lint` and confirm
the LWC security rules pass with zero suppressions.

## Tasks

- [ ] Upload files to the hub with progress feedback.
- [ ] Download via `blob:` URLs with correct MIME.
- [ ] Preview text content without `innerHTML`.
- [ ] Walk the penetration checklist below and pass every item.

## Penetration checklist

- [ ] No `innerHTML`, `outerHTML`, or `insertAdjacentHTML` in the bundle.
- [ ] No `data:` URIs anywhere in the download path.
- [ ] No MutationObserver; reactivity via tracked state only.
- [ ] `npm run lint` clean with the LWC preset (no new suppressions).
- [ ] Apex reads/writes run in user mode with sharing.

## Acceptance

- Checklist passes; lint clean; downloads and previews work.
- Jest covers upload, download, and sanitize paths.

## Stretch goals

- Add virus-scan status polling per file.
- Add an audit log of downloads.

## Demo

Record upload-to-download as `images/demo/level-3-secure-file-hub.gif`
(placeholder until then).
