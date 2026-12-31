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

- **Rhinoplasty**: `face/rhinoplasty.html` (canonical `/face/rhinoplasty`). Detailed patient guide covering aesthetic and functional septorhinoplasty, open vs closed approaches, incisions, recovery timeline, risks, preparation, profile alternatives and FAQs.
- **Facelift**: `face/facelift.html` (canonical `/face/facelift`). Detailed patient guide covering candidacy, techniques, surgery day, incisions, recovery timeline, risks, preparation, alternatives, cost factors and FAQs, with `MedicalProcedure`, `FAQPage` and `BreadcrumbList` schema. Asset and page links use `../` relative paths. Use it as the template for other `/face/*` procedure pages.
- **Neck Lift**: `face/neck-lift.html` (canonical `/face/neck-lift`). Detailed patient guide covering platysmaplasty, submental liposuction, cervicoplasty, recovery timeline, risks, preparation, combinations and FAQs.
- **Blepharoplasty**: `face/blepharoplasty.html` (canonical `/face/blepharoplasty`). Detailed patient guide covering upper and lower eyelid surgery, transconjunctival vs subciliary approaches, recovery timeline, risks, preparation, combinations and FAQs.
- **Brow Lift**: `face/brow-lift.html` (canonical `/face/brow-lift`). Detailed patient guide covering temporal/lateral, endoscopic and direct forehead approaches, recovery timeline, risks, preparation, combinations and FAQs.
- **Otoplasty**: `face/otoplasty.html` (canonical `/face/otoplasty`). Detailed patient guide covering prominent ear pinning and cartilage reshaping, behind-ear scars, headband care, recovery timeline, risks, combinations and FAQs.
- **Earlobe Repair**: `face/earlobe-repair.html` (canonical `/face/earlobe-repair`). Detailed patient guide covering split/elongated piercing and stretched gauge lobe repair, local anaesthesia day-care sequence, stitch removal, safe re-piercing window, keloid precautions and FAQs.
- **Dimple Creation**: `face/dimple-creation.html` (canonical `/face/dimple-creation`). Detailed patient guide covering intraoral scarless cheek and chin dimpleplasty, dynamic vs static transition timeline, oral care, cheek-thickness assessment and FAQs.
- **Chin Surgery**: `face/chin-surgery.html` (canonical `/face/chin-surgery`). Detailed patient guide covering anatomical chin implants vs sliding genioplasty and chin reduction, occlusion screening, recovery timeline, risks, combinations and FAQs.
- **Buccal Fat Removal**: `face/buccal-fat-removal.html` (canonical `/face/buccal-fat-removal`). Detailed patient guide covering conservative intraoral bichectomy, masseter vs buccal differentiation, long-term ageing foresight, recovery timeline, risks and FAQs.
- **Facial Fat Grafting**: `face/facial-fat-grafting.html` (canonical `/face/facial-fat-grafting`). Detailed patient guide covering microfat and nanofat transfer, graft survival expectations, donor preparation, recovery timeline, risks, combinations and FAQs.
- **Lip Surgery**: `face/lip-surgery.html` (canonical `/face/lip-surgery`). Detailed patient guide covering subnasal bullhorn lip lift, surgical lip reduction, corner mouth lift, scar placement, recovery timeline, filler comparisons and FAQs.

### Breast & Chest (`/breast/*`)

- **Breast Augmentation**: `breast/breast-augmentation.html` (canonical `/breast/breast-augmentation`). Detailed patient guide covering chest-width sizing, dual-plane and composite cohesive gel implants, inframammary scars, recovery timeline, device surveillance and FAQs.
- **Breast Lift**: `breast/breast-lift.html` (canonical `/breast/breast-lift`). Detailed patient guide covering ptosis grading, periareolar vs lollipop vs anchor patterns, mastopexy with or without implants, recovery timeline, risks and FAQs.
- **Breast Reduction**: `breast/breast-reduction.html` (canonical `/breast/breast-reduction`). Detailed patient guide covering symptomatic macromastia relief, superomedial vs inferior pedicles, histopathology screening, recovery timeline, risks and FAQs.
- **Fat Transfer Breast Augmentation**: `breast/breast-fat-transfer.html` (canonical `/breast/breast-fat-transfer`). Detailed patient guide covering implant-free autologous breast lipofilling, ½–1 cup gain, donor liposuction, graft survival, recovery timeline and FAQs.
- **Breast Reconstruction**: `breast/breast-reconstruction.html` (canonical `/breast/breast-reconstruction`). Detailed patient guide covering immediate vs delayed oncology-coordinated rebuilds, DIEP/LD flaps vs tissue expanders and implants, radiation impact, symmetry balancing and FAQs.
- **Gynecomastia**: `breast/gynecomastia.html` (canonical `/breast/gynecomastia`). Detailed patient guide covering Simon Grade I–III male chest reduction, VASER liposuction + sub-areolar gland excision, compression vest recovery and FAQs.

### Body Contouring (`/body/*`)

- **Liposuction**: `body/liposuction.html` (canonical `/body/liposuction`). Detailed patient guide covering tumescent and power-assisted (PAL) body contouring, aspirate safety limits, skin-recoil candidacy, compression recovery and FAQs.
- **VASER Liposuction**: `body/vaser-liposuction.html` (canonical `/body/vaser-liposuction`). Detailed patient guide covering 3rd-generation ultrasonic emulsification, fibrous zones (chest, flanks, back), high-definition etching, thermal safety and FAQs.
- **Tummy Tuck**: `body/tummy-tuck.html` (canonical `/body/tummy-tuck`). Detailed patient guide covering full, extended, mini and fleur-de-lis abdominoplasty, diastasis recti plication, DVT prophylaxis, drainless/drain care and FAQs.
- **Mommy Makeover**: `body/mommy-makeover.html` (canonical `/body/mommy-makeover`). Detailed patient guide covering customised post-pregnancy breast and abdominal combinations, single-stage theatre duration ceilings, childcare planning and FAQs.
- **Arm Lift**: `body/arm-lift.html` (canonical `/body/arm-lift`). Detailed patient guide covering short-scar axillary vs standard medial vs extended brachioplasty, superficial nerve protection, compression sleeves and FAQs.
- **Thigh Lift**: `body/thigh-lift.html` (canonical `/body/thigh-lift`). Detailed patient guide covering horizontal groin vs vertical medial vs lateral thighplasty, Colles' fascia anchoring, groin wound hygiene and FAQs.
- **Buttock Augmentation**: `body/buttock-augmentation.html` (canonical `/body/buttock-augmentation`). Detailed patient guide covering 360° donor liposuction with autologous gluteal fat grafting (BBL), strict subcutaneous-only safety plane, sitting off-loading and FAQs.
- **Body Contouring**: `body/body-contouring.html` (canonical `/body/body-contouring`). Detailed patient guide covering post-weight loss 360° lower body lift, fleur-de-lis abdominoplasty, nutritional screening, staging logic and FAQs.

### Skin & Non-Surgical (`/skin/*`)

- **Botox**: `skin/botox.html` (canonical `/skin/botox`). Detailed patient guide covering neuromodulator dosing for forehead, frown, crow's feet, masseter jawline slimming and hyperhidrosis, day-14 onset and FAQs.
- **Dermal Fillers**: `skin/fillers.html` (canonical `/skin/fillers`). Detailed patient guide covering hyaluronic acid structural support vs lip/under-eye placement, blunt micro-cannula vascular safety, hyaluronidase reversibility and FAQs.
- **Chemical Peels**: `skin/chemical-peels.html` (canonical `/skin/chemical-peels`). Detailed patient guide covering buffered AHA, BHA and pigment peels calibrated for Indian phototypes III–V, melasma support, SPF 50+ aftercare and FAQs.
- **Laser Hair Removal**: `skin/laser-hair-removal.html` (canonical `/skin/laser-hair-removal`). Detailed patient guide covering 810 nm/1064 nm medical hair reduction, shaving vs waxing rules, PCOD expectations, fine fuzz caution and FAQs.
- **Tattoo Removal**: `skin/tattoo-removal.html` (canonical `/skin/tattoo-removal`). Detailed patient guide covering Q-switched 1064/532 nm pigment clearance, 6–8 week intervals, ink colour caveats, surgical excision alternative and FAQs.
- **Skin Tag and Mole Removal**: `skin/skin-tag-mole-removal.html` (canonical `/skin/skin-tag-mole-removal`). Detailed patient guide covering stitchless RF ablation vs full elliptical surgical excision, biopsy screening, healing crusts and FAQs.

### Reconstructive (`/reconstructive/*`)

- **Scar Revision**: `reconstructive/scar-revision.html` (canonical `/reconstructive/scar-revision`). Detailed patient guide covering excision and layered closure, Z-plasty/W-plasty, laser and injections, 12-month scar maturation, silicone care and FAQs.
- **Keloid Treatment**: `reconstructive/keloid.html` (canonical `/reconstructive/keloid`). Detailed patient guide covering keloid vs hypertrophic scars, intralesional injections, excision with adjuvant therapy, pressure earrings, recurrence monitoring and FAQs.
- **Burns Management**: `reconstructive/burns.html` (canonical `/reconstructive/burns`). Detailed patient guide covering burn first aid, grafting indications, contracture release, splints and pressure garments, 12–24 month scar maturation and FAQs.
- **Hand Surgery**: `reconstructive/hand-surgery.html` (canonical `/reconstructive/hand-surgery`). Detailed patient guide covering tendon and nerve repair, carpal tunnel and trigger finger release, urgent-injury advice, hand therapy timeline and FAQs.
- **Microsurgery**: `reconstructive/microsurgery.html` (canonical `/reconstructive/microsurgery`). Detailed patient guide covering free flap vs graft, soft tissue, muscle and bone flaps, vessel and nerve repair, 48–72 hour monitoring and FAQs.
- **Post-Cancer Reconstruction**: `reconstructive/post-cancer-reconstruction.html` (canonical `/reconstructive/post-cancer-reconstruction`). Detailed patient guide covering head, neck, skin and soft tissue repair, immediate vs delayed timing, local/regional/free flaps, radiotherapy coordination and FAQs.
- **Trauma Surgery**: `reconstructive/trauma.html` (canonical `/reconstructive/trauma`). Detailed patient guide covering facial fractures, layered wound repair, emergency and animal-bite guidance, nasal fracture timing, scar follow-up and FAQs.
- **Wounds and Skin Grafts**: `reconstructive/wounds-skin-grafts.html` (canonical `/reconstructive/wounds-skin-grafts`). Detailed patient guide covering chronic and diabetic wound causes, wound-bed preparation, split vs full-thickness grafts, flap cover, donor site care and FAQs.

### Hair Restoration (`/hair/*`)

- **Hair Transplant**: `hair/hair-transplant.html` (canonical `/hair/hair-transplant`). Detailed patient guide covering suitability, donor limits, FUE vs FUT, hairline design, shedding and 12–18 month growth timeline and FAQs.
- **FUE Hair Transplant**: `hair/fue.html` (canonical `/hair/fue`). Detailed patient guide covering individual extraction, donor mapping and overharvesting limits, dot scars, recovery, FUE vs FUT and FAQs.
- **FUT Hair Transplant**: `hair/fut.html` (canonical `/hair/fut`). Detailed patient guide covering strip method, linear scar and hairstyle fit, graft dissection, donor wound care, FUT vs FUE and FAQs.
- **Combined FUE and FUT**: `hair/fue-fut-combined.html` (canonical `/hair/fue-fut-combined`). Detailed patient guide covering advanced hair loss coverage, dual donor harvesting, staging, lifetime graft budget, two scar types and FAQs.

### Intimate Care (`/intimate/*`)

- **Vaginal Rejuvenation**: `intimate/vaginal-rejuvenation.html` (canonical `/intimate/vaginal-rejuvenation`). Detailed patient guide covering confidential assessment, pelvic floor and medical care first, vaginoplasty, perineoplasty and labiaplasty, energy-device cautions and FAQs.
- **Penile Surgery**: `intimate/penile-surgery.html` (canonical `/intimate/penile-surgery`). Detailed patient guide covering confidential assessment, foreskin and scar concerns, buried penis repair, evidence and risks of enlargement, urology referral and FAQs.

## Patient Guide Pages

- **Patients from Outside Jaipur**: `patients-from-outside-jaipur.html` (canonical `/patients-from-outside-jaipur`). Remote discussion, in-person examination, length of stay, safe travel, follow-up and FAQs.

## Condition Pages

- **Hair Loss**: `conditions/hair-loss.html` (canonical `/conditions/hair-loss`). Problem-first guide covering types and causes, signs and staging (Norwood / Ludwig), diagnosis steps, medical and surgical treatment options (FUE, FUT, combined) and FAQs, with `MedicalCondition`, `FAQPage` and `BreadcrumbList` schema. Uses `../` relative paths and the sticky "On this page" bar. Use it as the template for other `/conditions/*` pages.
- **Male Breast Enlargement**: `conditions/male-breast-enlargement.html` (canonical `/conditions/male-breast-enlargement`). Problem-first guide covering types and causes, warning signs, diagnosis steps, matched treatment options and FAQs.
- **Droopy Eyelids**: `conditions/droopy-eyelids.html` (canonical `/conditions/droopy-eyelids`). Problem-first guide covering types and causes, warning signs, diagnosis steps, matched treatment options and FAQs.
- **Loose Belly Skin**: `conditions/loose-belly-skin.html` (canonical `/conditions/loose-belly-skin`). Problem-first guide covering types and causes, warning signs, diagnosis steps, matched treatment options and FAQs.
- **Stubborn Fat**: `conditions/stubborn-fat.html` (canonical `/conditions/stubborn-fat`). Problem-first guide covering types and causes, warning signs, diagnosis steps, matched treatment options and FAQs.
- **Sagging Breasts**: `conditions/sagging-breasts.html` (canonical `/conditions/sagging-breasts`). Problem-first guide covering types and causes, warning signs, diagnosis steps, matched treatment options and FAQs.
- **Heavy Breasts**: `conditions/heavy-breasts.html` (canonical `/conditions/heavy-breasts`). Problem-first guide covering types and causes, warning signs, diagnosis steps, matched treatment options and FAQs.
- **Scars & Keloids**: `conditions/scars-keloids.html` (canonical `/conditions/scars-keloids`). Problem-first guide covering types and causes, warning signs, diagnosis steps, matched treatment options and FAQs.
- **Facial Ageing**: `conditions/facial-ageing.html` (canonical `/conditions/facial-ageing`). Problem-first guide covering types and causes, warning signs, diagnosis steps, matched treatment options and FAQs.
- **Nose Problems**: `conditions/nose-problems.html` (canonical `/conditions/nose-problems`). Problem-first guide covering types and causes, warning signs, diagnosis steps, matched treatment options and FAQs.
- **Burn Scars**: `conditions/burn-scars.html` (canonical `/conditions/burn-scars`). Problem-first guide covering types and causes, warning signs, diagnosis steps, matched treatment options and FAQs.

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
