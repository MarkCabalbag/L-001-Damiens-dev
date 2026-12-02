# Page copy (Phase D). Written before coding. Every fact traces to extracted/REPORT.md.

Service-page text lives in `src/config/client.ts` (facts, steps, FAQs). Everything else is below. Components read these strings from `src/config/copy.ts`, which mirrors this file.

## Voice
Plain, direct, tradie. Short sentences. Specific services and places. No filler openers.

## Global
- Primary button: "Call 07 3283 5689". Secondary: "Request a quote".
- Hours: Mon to Fri 7:00 am to 4:00 pm; Sat 9:00 am to 12:00 pm; Sun closed. "After-hours emergency service for existing customers."

## Home
**Hero**
- H1: Brisbane and Moreton Bay plumbers who fix it properly
- Sub: Repairs, blocked drains, leak detection, hot water and commercial maintenance. You get a quote before we start.
- Trust line: Licensed and insured. Member of the Master Plumbers Association of Queensland.

**Trust bar:** 35+ years of the owner's experience · Since 2005 in business · Licensed and insured plumbers · Master Plumbers Association of Queensland member · Brisbane and Moreton Bay, homes and businesses

**Services**
- H2: Nine plumbing services for homes and businesses
- Intro: Pick a service to see what is involved.
- Each row: name + one sentence + link (from client.ts).

**Why choose us**
- H2: What you get when you call us
- Four points (client.ts `whyChoose`).

**About (B4)**
- Kicker: About us
- Statement: client.ts `about.statement`
- Link: More about the business

**Gallery**
- H2: On the job
- Intro: Photos from our own jobs: trenches, valves, drains, kitchens and hot water.
- Link: See all job photos

**Reviews**
- H2: What customers say
- Five reviews, verbatim.

**Areas / location**
- H2: Based in Clontarf. Working across Brisbane and Moreton Bay.
- Body: We travel to homes and businesses in both regions. Not sure we cover your suburb? Ring and ask.
- Links: Service areas · Google Maps listing

**Enquiry form**
- H2: Request a quote
- Sub: Tell us what is wrong and we will get back to you. Or just ring.
- Fields: Name, Phone, Email, Suburb, Service needed, Message, Best time to contact.
- Button: Send my quote request
- After send: "Your email app has opened. Just press send." (pre-launch)

**Final CTA (C1):** Got a plumbing problem? Ring 07 3283 5689. · Mon to Fri 7 am to 4 pm, Sat 9 am to 12 pm.

## Services index (/services/)
- H1: Plumbing services in Brisbane and Moreton Bay
- Lead: Homes and businesses, from a leaking tap to a trade waste program.

## Service pages
H1, lead, facts, steps and FAQs from client.ts. CTA block: "Need {service name lower-case}? Call 07 3283 5689" + "Request a quote". Form at the bottom.

## About (/about/)
- H1: A local, family-owned plumbing business
- Statement and paragraphs from client.ts `about`. List: "What we do" from `about.offered`.
- Membership line: Member of the Master Plumbers Association of Queensland.

## Contact (/contact/)
- H1: Contact Damien's Plumbing
- Phone, other phone, email, based in Clontarf QLD 4019, hours, after-hours note, form.

## Service areas (/service-areas/)
- H1: Plumbing across Brisbane and Moreton Bay
- Body: Damien's Plumbing is based in the Moreton Bay region and works in both Brisbane and Moreton Bay suburbs, for homes and businesses. If you are not sure we cover your area, ring 07 3283 5689.

## Gallery (/gallery/)
- H1: Job photos
- Intro: Photos from our own jobs.

## Privacy (/privacy/)
Short policy: what the form collects, that it is used only to reply to the enquiry, no analytics or tracking cookies, contact the business to ask for details to be removed.

## 404
- H1: That page isn't here
- Body: Try the home page, or ring us on 07 3283 5689.
- Button: Call 07 3283 5689
