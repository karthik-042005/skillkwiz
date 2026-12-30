# SkillKwiz assessment checklist

Deliver a public, working website and share the hosted URL with Manjula. Check each box only after testing the change. Phases 1, 2 and 3 passed local verification on 30 December 2026. 12 of 12 requirements are complete.

## Before editing

1. Open [Manjula’s assessment email](https://mail.google.com/mail/u/0/#all/1a2c30db812dc1e7). Save the attached SVG and logo instructions. Use the screenshots to identify the affected sections, blue links and forms.
2. Compare the four banners on the [shared deployment](https://skillkwizz-website.vercel.app/) with the copy on [SkillKwiz](https://skillkwiz.com/). Record each slide’s image, heading, description and button text in order. If the live sites have changed, check the original screenshots before replacing content.
3. Run `npm run dev` and open the local URL printed in the terminal. Capture the current homepage, About and Services pages at mobile and desktop widths for comparison.

## Phase 1 — Branding and banners

- [x] **1. Show the full logo.** In `components/site-header.tsx`, update both references to `/images/logo.png` using the supplied SVG and branding instructions. Verify that the symbol and SkillKwiz name appear together once, remain readable and link home on mobile and desktop.
- [x] **2. Display four slides.** Start with `components/letter-carousel.tsx`, which the homepage renders in `app/page.tsx`. Pair each image with the corresponding slide. Test next, previous, autoplay and wraparound from slide 4 to 1. Confirm that no blank frame or placeholder appears.
- [x] **3. Match the banner text.** Compare every heading, description and button label with the reference, including spelling, capitalization and punctuation. Review all four slides individually.
- [x] **4. Prevent header overlap.** Check `components/site-header.tsx`, `app/globals.css` and each page’s hero container. Reserve space for the header and scale images proportionally. Verify that the header covers no text, controls or important image details after resizing or scrolling.

### Phase 1 verification — 30 December 2026

The original domain did not resolve. The user approved the [shared Vercel deployment](https://skillkwizz-website.vercel.app/) as the heading reference for slides 1–3. Slide 4 follows the library heading in Manjula’s logo screenshot. The shared carousel has headings only, with no slide descriptions or calls to action. The existing Get Started link remains in the video section below.

| Order | Supplied image | Verified heading |
| --- | --- | --- |
| 1 | Drivers License.jpg | Skill Assessment |
| 2 | Pick - Laptop.jpg | Quiz Excellence |
| 3 | Secure Center.jpg | Learning Journey |
| 4 | Skill Library.jpg | The World’s Largest Skill Assessment Library |

Slides 2–4 use smaller WebP copies. The original files are unchanged.

- Captured the starting layouts and reviewed the updated header on Home, About, Services and Blog. At 320, 375, 768 and 1440 CSS pixels each page had one header logo, no header overlap and no horizontal page overflow.
- Tested the logo link back to Home at mobile and desktop widths, navigation, mobile menu expansion and Escape. Checked layout after resizing and scrolling.
- Verified all four image and heading pairs, previous, next, slide indicators, pause, play, autoplay and wraparound. Tested keyboard activation and reduced motion. All 55 sampled frames of the mobile 4-to-1 transition contained a loaded slide image.
- Passed standalone TypeScript checking and an isolated production build using the same source files and installed dependencies. Tested with `npm run start`. No console errors or warnings appeared during the production browser checks. Next.js skips linting and built-in type checks in this project. The final submission checks below remain pending.

## Phase 2 — Motion, media and layout

- [x] **5. Fix animation visibility.** Review the scroll stages and intersection observer in `app/page.tsx`, then inspect the animated sections shown in the email. Scroll slowly, quickly and backwards. All images should become visible without clipping, flicker or lingering transparent states. Show the content when reduced motion is enabled.
- [x] **6. Fix video playback and preview.** In `app/about/page.tsx`, test `public/images/aboutpage/about_video.mp4` with controls. Compare `about_video.png` against the footage and replace it with a clear frame from the video if needed. Verify the poster before playback, then play, pause, seek and replay. Also check muted inline playback of `public/images/homepage/banner_video.mp4` on Home and About.
- [x] **7. Replace the assessment image.** Locate the image shown in the signup screenshot, starting in `components/login-section.tsx`. Use a lighter illustration that fits the existing design. Confirm the form stays readable and the illustration scales without stretching.
- [x] **8. Reduce excess spacing.** Compare the gaps marked in the screenshots with the rendered pages. Adjust section padding, margins and fixed heights locally. Check that the change preserves scroll animations and leaves room for form errors on small screens.

### Phase 2 verification — 30 December 2026

- **Motion.** Compared the two animated sections with Manjula’s screenshots. All nine Home entrance targets appeared during slow, fast and reverse scrolling. The four skills photos and three benefit cards retained separate, visible areas. Reduced motion paused both background videos and loaded static versions of the GIFs. Normal motion resumed when the preference changed back.
- **Video.** The previous poster included a painted play button. The new poster comes from 00:19 in `about_video.mp4`. Checked the poster against that frame and tested the play button, pause, seek, end and replay at 375 and 1440 CSS pixels. Confirmed byte-range delivery and muted inline background playback on both pages.
- **Illustration.** Replaced the assessment graphic beside the Home sign-in form with a light illustration from 01:30 in the supplied footage. Verified image proportions and tested space for a temporary two-line validation message. Signup and submission behavior remain in Phase 3.
- **Spacing.** At 375 pixels the gap between the call-center image and the yellow heading decreased from 645 to 16 pixels. At 1440 pixels the gap above Who We Are decreased from 238 to 40 pixels. All five testimonials kept the sign-in form at the same vertical position at 320, 375, 768 and 1440 pixels.
- **Local verification.** Standalone TypeScript, isolated production build and local production server passed. Checked Home and About at 320, 375, 768, 1024 and 1440 CSS pixels in Chromium with no page overflow. Rechecked the Phase 1 carousel and navigation. Checks used browser viewport emulation. Deployment and final submission remain pending.

## Phase 3 — Signup, forms and downloads

- [x] **9. Make Sign Up work.** Replaced the placeholder flow with employee and employer registration, server-side validation, hashed passwords, sign-in, sign-out and duplicate-email handling. Both roles registered and logged in successfully. Accounts persisted across a page reload in local SQLite storage.
- [x] **10. Enable blue file links.** The three blue Blog links download the sample reading PDFs in `public/downloads/`. Clicked each link and verified the saved file is a readable PDF.
- [x] **11. Show the thank-you popup.** Successful registration, scheduling and employer assessment requests show one confirmation. Password mismatch, duplicate email, wrong password, repeated time slot and missing required resume each leave the relevant form open and show or trigger validation feedback.
- [x] **12. Download a sample report.** View Report downloads the fictional candidate sample as `skillkwiz-demo-report.pdf`. Verified the file opens as a readable PDF.

### Phase 3 verification — 30 December 2026

- Registered and logged in as both employee and employer. Confirmed password mismatch, duplicate email, wrong role/password and short server-side password submissions are rejected. Confirmed login session survives reload and sign-out clears it.
- Submitted a valid future employee assessment slot and saw the confirmation dialog. A duplicate slot was rejected with an inline error. The employer request required a resume; a valid PDF submission showed the confirmation dialog.
- Clicked all three blue Blog links and the employer View Report link in the production browser. The downloads had the expected filenames and `%PDF-` headers; the report and reading PDFs were opened and inspected.
- Checked Services and Blog at 320, 375, 768 and 1440 CSS pixels. No positive horizontal overflow was found. Checked resume-required behavior at mobile width. Direct API checks rejected a short password with HTTP 400 and a request without the same-origin header with HTTP 403.
- Standalone TypeScript checking passed. An isolated `npm run build` passed, and the production server was started for the browser checks. Node 24 reports that its built-in SQLite module is experimental.
- Accounts and submissions are stored locally in SQLite under `.skillkwiz/accounts.sqlite` by default. `SKILLKWIZ_DATA_DIR` can select another directory. A deployment needs durable storage or a managed database; the default local filesystem is not suitable for reliable persistence on an ephemeral serverless host.

## Final checks and submission

- [x] Test Home, About, Services and Blog at mobile, tablet and desktop widths. Check navigation, horizontal overflow, keyboard access and all four slides.
- [x] Run an isolated `npm run build` and start the production build locally. Repeat the signup, confirmation, video and download tests on the production build.
- [ ] Deploy the Next.js project to a public host such as Vercel. Open the deployed URL in a private window without signing in. Check for missing assets, browser errors and broken downloads.
- [ ] Review each email screenshot against the hosted site. Record any remaining limitations below and reply to Manjula with the working URL.

| Submission record | Result |
| --- | --- |
| Hosted URL | Not deployed (per instruction) |
| Production build | Passed locally; deployment not run |
| Mobile and desktop checks | Passed locally |
| Demo features or known limitations | Local SQLite storage; use durable storage or a managed database before deployment. Node 24 `node:sqlite` is experimental. |

## Final audit — 30 December 2026

- Reviewed all 12 requirements against the supplied screenshots and the approved reference wording. All 12 remain implemented and checked.
- The existing navbar structure and branding were preserved: Home, About Us, Services and Blog remain the same links, with the existing desktop spacing and mobile menu behavior. No new sections, colors or product features were added during the audit.
- Rechecked the four carousel images/headings, scroll animation visibility, reduced-motion handling, About video poster and controls, muted banner video, signup flows, sample downloads and confirmation dialogs. No unrequested visual changes were identified.
- Reviewed the changed application files and generated assets. The four files in `public/downloads/` are the only new downloadable assets; temporary preview PNGs are not present. The SQLite store and service API are required by the approved Phase 3 signup and submission requirements.
- The project's normal `npm run build` passed after allowing the configured Google Inter font fetch. The build produced the Home, About, Blog, Services and dynamic `/api/services` routes. The first sandboxed attempt failed before compilation because the font fetch was blocked by the environment, not because of a source error.

### PostgreSQL migration plan before Vercel deployment

1. Provision Vercel Postgres, Neon or another managed PostgreSQL database and configure a pooled `DATABASE_URL` as a server-only environment variable.
2. Replace `node:sqlite` in `lib/service-store.ts` with a PostgreSQL adapter using a supported serverless connection pool and parameterized queries. Keep the existing tables and constraints for `accounts`, `sessions`, `submissions` and `login_failures`.
3. Add a versioned migration for the schema, including indexes on account email, session digest/expiry and submission account/slot. Migrate existing SQLite rows once if local demo accounts need to be retained; do not copy passwords outside the secured database migration.
4. Keep password hashing, token digesting, validation, same-origin checks and HttpOnly cookies unchanged. Add connection retry/timeout handling and verify concurrent requests against the pooled database.
5. Set `SKILLKWIZ_DATA_DIR` aside for local development, run the complete production browser checks against a staging database, then configure Vercel environment variables for Preview and Production separately.

Deployment remains intentionally pending. The current local SQLite implementation is suitable for local review only; Vercel deployment should wait until this migration is complete.

### PostgreSQL migration verification — 30 December 2026

- Added `@neondatabase/serverless`, `npm run db:check:neon` and `npm run db:migrate:neon`.
- Read-only Neon connectivity passed using `DATABASE_URL` from `.env` without exposing its value.
- The non-destructive migration created the PostgreSQL tables and copied 4 accounts, 8 sessions, 1 submission and 0 login-failure rows. The original `.skillkwiz/accounts.sqlite` file remains unchanged.
- TypeScript checking and the normal `npm run build` passed after the migration tooling was added.
- Runtime cutover is complete: `lib/service-store.ts` now uses async Neon queries and `app/api/services/route.ts` awaits all account, session and submission operations. The original SQLite file remains untouched as a local backup. No deployment was performed.
