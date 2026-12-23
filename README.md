# Dr. Manish Jain — Callisto Plastic Surgery & Aesthetic Centre (Homepage)

Static luxury editorial homepage for **Dr. Manish Jain** (*MBBS, MS, MCh Plastic Surgery*) at **Callisto Plastic Surgery & Aesthetic Centre**, Durgapura, Jaipur.

## Design & Architecture

Blends the Midnight Navy (`#14243A`, primary), Champagne (`#E6D5B8`, secondary), Slate Blue (`#354A60`) and Soft Ivory (`#F7F5F0`) editorial aesthetic of `E:\callisto\new` with the conversion-focused structure of `E:\dr-johar` (Krtam Seal):

- **Top Utility Bar + Sticky Glassmorphic Header** with keyboard-accessible Procedures Mega Menu and Mobile Drawer, styled with self-hosted **Inter** typography.
- **Editorial Hero Slider + Credibility Stats Strip** featuring verified qualifications (`MCh, KGMU`, `6 Disciplines`, `RMC 24874`, direct desk phone).
- **Infinite Procedure Marquee** highlighting core surgical and non-surgical specialities.
- **Meet Dr. Manish Jain & Clinical Philosophy** with an architectural physician plaque, verified academic credentials, editorial quote, and three clinical pillars.
- **Tabbed Procedures Directory** (`Surgical` | `Non-Surgical` | `Hair & Reconstructive`) where clicking any procedure row pre-selects the consultation form interest.
- **4-Step Patient Care Journey**, **Clinic Experience Carousel**, **Filterable Gallery + Accessible Lightbox**, **Patient Education Guides (`<dialog>`)**, **Sticky FAQ + WhatsApp Card**, and **Embedded Durgapura Map + Consultation Form**.

## Procedure Pages

- **Facelift**: `face/facelift.html` (canonical `/face/facelift`). Detailed patient guide covering candidacy, techniques, surgery day, incisions, recovery timeline, risks, preparation, alternatives, cost factors and FAQs, with `MedicalProcedure`, `FAQPage` and `BreadcrumbList` schema. Asset and page links use `../` relative paths. Use it as the template for other `/face/*` procedure pages.

## Condition Pages

- **Hair Loss**: `conditions/hair-loss.html` (canonical `/conditions/hair-loss`). Problem-first guide covering types and causes, signs and staging (Norwood / Ludwig), diagnosis steps, medical and surgical treatment options (FUE, FUT, combined) and FAQs, with `MedicalCondition`, `FAQPage` and `BreadcrumbList` schema. Uses `../` relative paths and the sticky "On this page" bar. Use it as the template for other `/conditions/*` pages.

## Run Locally

```powershell
cd E:\dr-manish
python -m http.server 8095
```

Then visit `http://127.0.0.1:8095/`.

## Pre-Launch Checklist

- **Dr. Manish Jain Portrait**: Replace `.surgeon-plaque` in `index.html` with an approved portrait `<img>` once provided by the clinic.
- **Clinic Photography**: Replace representative atmosphere visuals (`assets/images/atmosphere-*`) with official Callisto clinic photographs when ready.
- **Form Endpoint**: Set `data-endpoint="https://..."` on `#consult-form` in `index.html` to connect a backend JSON `POST` endpoint. When empty, submissions clearly explain the enquiry was not transmitted automatically and offer direct call or pre-filled WhatsApp handoff.
