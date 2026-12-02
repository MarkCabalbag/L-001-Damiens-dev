# Product

<!-- impeccable:product-schema 1 -->

> Inferred from the Extraction Report (`extracted/REPORT.md`) and the build brief, not from an interview. Every fact below is from the client's current site.

## Platform

web

## Stack

Astro (static output), TypeScript, plain CSS with design tokens, GSAP + ScrollTrigger + Lenis, Fontsource fonts, deployed to Cloudflare Workers static assets. Fixed by the build brief.

## Users

- Homeowners in Brisbane and Moreton Bay (north Brisbane, Clontarf area) with a leak, blockage, hot water fault or a repair to book. Many arrive stressed and on a phone, and want to ring someone.
- Businesses, property managers, landlords and building supervisors who need commercial maintenance, backflow testing, trade waste programs and roof or plumbing reports.

## Product Purpose

Damien's Plumbing is a locally operated, family-owned plumbing business: repairs and maintenance, trenchless pipe repairs, high-pressure drain clearing, drain camera inspections and fault locating, leak detection, roof inspections and reports, commercial plumbing, backflow testing and hot water units. The website exists to get a visitor to ring 07 3283 5689 or request a quote.

## Positioning

An owner with 35+ years of experience and a business running since 2005, still run locally, who "gets to the problem and fixes it" (a customer review) rather than applying band-aids. The evidence is real job photos, not stock.

## Operating Context

- Hours: Mon-Fri 7:00 am - 4:00 pm, Sat 9:00 am - 12:00 pm, Sun closed. After-hours emergency service for existing customers.
- Based in Clontarf QLD 4019. Travels to customers across Brisbane and Moreton Bay. No public street address.
- Quotes supplied before work starts and changes are confirmed before going ahead.

## Capabilities and Constraints

- Primary action: call 07 3283 5689. Secondary: request a quote. Second phone 0412 813 096.
- Licensed and insured (stated on their site). Member of the Master Plumbers Association of Queensland.
- Undecided / unconfirmed (TODO with client, see REPORT section 4): licence number, ABN, owner name, trading hours discrepancy (3 pm vs 4 pm), whether new customers can use the after-hours line, suburb list.

## Brand Commitments

- Name: "Damien's Plumbing". Logo is the existing red and charcoal wordmark with a pipe frame and flame-drop mark. It must not be redrawn or recoloured except a white reversal of the charcoal parts for dark backgrounds.
- Brand colours: red #E03F40, charcoal #525252.
- Voice: plain, practical, tradie-direct. Australian English.

## Evidence on Hand

- 19 good real job photos in `src/assets/photos/` (trenches, valves, backflow devices, drain interiors, commercial kitchens, hot water units).
- 5 real reviews, reproduced verbatim from their site (including "Damian" and "Thanks Robin").
- Absent and never to be fabricated: owner or team photos and names, licence numbers, ABN, ratings or review counts, prices, customer numbers, awards, suburb list.

## Product Principles

1. Ring first. The phone number and the quote request are visible and working at all times.
2. Show real work. Only the client's own job photos; no stock, no invented people.
3. State only what the client's site states. Resolve contradictions conservatively, never creatively.
4. Plain words over trade jargon and filler. Specific services, suburbs, hours.
5. Built to be quick on a phone, one hand, in a hurry.

## Accessibility & Inclusion

WCAG 2.2 AA. Visible focus, full keyboard use, 44px tap targets, honest alt text written from what each photo shows, all motion off under reduced motion.

## Design Direction (build brief)

- Archetype A2 Bold Industrial, Motion M2 Standard, scroll effects SC4 (job-photo horizontal track) and SC8 (pipe line drawn down the "why choose us" points).
- Anti-references (the five most recent Design Cards in the Design Log): none yet. This is the first entry.
- Honesty rules: use only the Extraction Report and EXTRA FACTS. No invented years, numbers, licences, awards, reviews, team names, prices, hours or areas. No "demo / sample / coming soon" text.
