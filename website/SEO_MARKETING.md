# AUTO MAVEN search and marketing handoff — December 22, 2026

## Implemented
- Present-tense active body and paint services; existing visual design/contact details retained.
- Unique page titles, descriptions, canonical URLs, Open Graph and Twitter previews.
- Consistent www.automaven.ca canonical host and existing XML sitemap.
- Organization and WebSite JSON-LD plus Service and BreadcrumbList on relevant pages.
- Public robots.txt permits search crawlers, explicitly including OAI-SearchBot; API paths excluded.
- Authenticated ChatGPT Site remains private/noindex. It is not the search acquisition destination.
- Consent-based GA4 (`G-8NBP6F1ZL3`) with one global Google tag, automatic page views and separate `phone_click` and `whatsapp_click` events. WhatsApp form handoff counts as contact intent only; no form fields, VINs, message text or link query values are included in these custom events.

## Facts requiring owner confirmation
The owner confirmed on December 22, 2026 that 582 Rivermede Rd, Vaughan, ON L4K 2H5 accepts vehicles for repair. Customer-facing copy and AutoRepair structured data reflect this. Unit number, opening hours and the operating legal entity remain unconfirmed; do not invent them. No hours, ratings, credentials, insurer relationships, warranty, turnaround, prices or repair-location coordinates were invented.

## External setup still required
1. Verify www.automaven.ca in Google Search Console and Bing Webmaster Tools. Submit https://www.automaven.ca/sitemap.xml and inspect the home, body, paint, contact and estimate URLs. Verification code fields exist in app/site-config.ts but are blank; do not claim account verification or sitemap submission is complete.
2. Confirm/claim the actual Google Business Profile. Use the verified customer-facing repair address, accurate category and hours. Match website/phone details; add genuine shop photos and request honest reviews from actual customers without incentives. Add verified profile/social URLs to schema only after checking ownership.
3. In the GA4 web stream, enable Enhanced Measurement page loads and browser-history changes; disable enhanced form-interaction and automatic outbound-link tracking. Do not add manual page views. Validate using Tag Assistant/DebugView. The current public form only opens WhatsApp or the visitor’s email app and has no server-confirmed submission, so no `generate_lead` is sent. Actual conversions require an independently confirmed intake mechanism, not a page visit, link click, validation or app launch.
4. Measure organic impressions/clicks and qualified inquiries weekly. Record a baseline before judging changes; no ranking or AI inclusion is guaranteed.

## Practical campaign plan (not launched)
- Use /auto-body-repair for collision, dent and bumper campaigns; /paint-services for painting/refinishing; /estimate for photo-review CTAs.
- After address/service coverage is confirmed, target the real service area, not invented branches or thin city doorway pages.
- Suggested tracking URL: https://www.automaven.ca/estimate?utm_source=instagram&utm_medium=organic_social&utm_campaign=repair_photos. Use equivalent source values for flyers or dealer outreach; never put customer details in URLs. Automatic GA4 page views can support campaign attribution. Do not put customer details in page URLs.
- Ad/post wording: "Body damage or paint scratches? Send AUTO MAVEN clear photos and vehicle details for a preliminary repair estimate. Call (416) 786-8958. Final scope is confirmed after inspection." No discount or free-service promises added.
- Replace illustrative gallery images with consented, genuine before/after projects as supplied. Keep demonstration labels on every remaining AI/stock example. Add real repair scope and photos rather than fabricated reviews or case studies.
- Paid ads, social posts, emails and directory edits were not sent or launched.

## References
https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
https://developers.openai.com/api/docs/bots
https://nextjs.org/docs/app/api-reference/functions/generate-metadata
AI discovery relies on crawlable, accurate content. No special AI markup guarantees inclusion; llms.txt is not a Google ranking factor.
