# Changelog — MaxFace Dental Care rebuild

All notable changes on the `nextjs-rebuild` branch. One entry per commit.

## [Unreleased]

### Add early orthodontic check (age 7) blog post, English + Bangla
- New bilingual post: "Does Your Child Need Braces? Why the First Orthodontic
  Check Should Happen Around Age 7" (Orthodontics) — why age 7, bite and
  crowding warning signs, how early loss of decayed milk teeth causes crooked
  adult teeth, what early (phase 1) treatment can and can't do, space
  maintainers and expanders, and how to prepare for the first visit
- Covers Bangladesh-specific context: waiting until after SSC, the "milk teeth
  will fall anyway" belief, pharmacy-side extractions, sweet biscuits and
  sugary cha between meals, street cricket injuries to protruding front teeth,
  and planning visits around winter and Eid holidays; cites the American
  Association of Orthodontists age-7 recommendation and the 2018 Cochrane
  review on early treatment of prominent upper front teeth
- Added to `lib/blog.ts` (English) and `lib/blog-bn.ts` (Bangla), linked via
  `BN_BY_SLUG` in `lib/i18n/posts.ts`; both `/en/blog/` and `/bn/blog/`
  routes build and sitemap.xml picks it up automatically

### Add mouthwash and chlorhexidine guide blog post, English + Bangla
- New bilingual post: "Mouthwash: Do You Really Need It? Which Type, When to
  Use It, and the Chlorhexidine Mistake" (Preventive Care) — what mouthwash can
  and can't do, cosmetic vs fluoride vs chlorhexidine vs alcohol-free rinses,
  chlorhexidine side effects from long-term daily use, correct timing and
  technique, children under 6, and signs a rinse is masking a real problem
- Covers Bangladesh-specific context: over-the-counter pharmacy rinses,
  masking cigarette/paan/zarda smell before office, post-extraction
  chlorhexidine kept going for months, staining worsened by cha and paan,
  Ramadan rinsing after iftar, and summer dehydration; cites the 2017 Cochrane
  chlorhexidine mouthrinse review, NHS advice on not rinsing straight after
  brushing, and ADA advice on mouthwash for children under 6
- Added to `lib/blog.ts` (English) and `lib/blog-bn.ts` (Bangla), linked via
  `BN_BY_SLUG` in `lib/i18n/posts.ts`; both `/en/blog/` and `/bn/blog/`
  routes build and sitemap.xml picks it up automatically

### Add gum boil (recurring "pimple" on the gum) blog post, English + Bangla
- New bilingual post: "A "Pimple" on Your Gum That Keeps Coming Back? What a
  Gum Boil Is Really Telling You" (Endodontics) — what a sinus tract/parulis
  is, signs it comes from a dead or infected tooth, why popping it and
  antibiotics don't cure it, how the culprit tooth is found and treated (root
  canal, crown, extraction, milk-tooth pulp care), and same-day warning signs
- Covers Bangladesh-specific context: pain-only dental visits, needle pricking
  and salt/clove/garlic/turmeric remedies, pharmacy antibiotic half-courses,
  dark milk teeth after falls, and non-healing sores in paan/zarda/gul users;
  cites the 2021 International Endodontic Journal meta-analysis on apical
  periodontitis prevalence and the ADA 2019 dental pain/swelling guideline
- Added to `lib/blog.ts` (English) and `lib/blog-bn.ts` (Bangla), linked via
  `BN_BY_SLUG` in `lib/i18n/posts.ts`; both `/en/blog/` and `/bn/blog/`
  routes build and sitemap.xml picks it up automatically

### Add asthma inhaler mouth care blog post, English + Bangla
- New bilingual post: "Using an Asthma Inhaler? The Simple Habit That Protects
  Your Mouth and Teeth" (Oral Health) — oral thrush, hoarse voice and dry mouth
  from inhalers, the rinse-gargle-spit routine and spacers, care for young
  children on nebulisers, never stopping a preventer, and what to tell the
  dentist (ibuprofen/aspirin sensitivity, bringing the reliever)
- Covers Bangladesh-specific context: Dhaka's winter smog and brick kilns, the
  "inhaler is addictive / last resort" belief, sweet cough syrups at night,
  sweet cha and lozenges; cites the WHO asthma fact sheet (about 262 million
  people in 2019), NHS steroid-inhaler advice and GINA guidance
- Added to `lib/blog.ts` (English) and `lib/blog-bn.ts` (Bangla), linked via
  `BN_BY_SLUG` in `lib/i18n/posts.ts`; both `/en/blog/` and `/bn/blog/`
  routes build and sitemap.xml picks it up automatically

### Add salivary stone (mealtime jaw swelling) blog post, English + Bangla
- New bilingual post: "Swelling Under the Jaw Every Time You Eat? It Could Be a
  Salivary Stone" (Oral Surgery) — what a salivary stone is, telling it apart
  from a tooth infection, mumps, a swollen lymph node or a growth, safe home
  steps, emergency warning signs, and how stones are found and removed
- Covers Bangladesh-specific context: biryani and achar as triggers, chun-holud
  paste, pharmacy antibiotics, khilal, dengue and ibuprofen, the MR vaccine not
  covering mumps, and paan/zarda/gul; cites NHS and MedlinePlus home-care advice
  and published reviews (about 80–90% of stones form in the gland under the jaw)
- Added to `lib/blog.ts` (English) and `lib/blog-bn.ts` (Bangla), linked via
  `BN_BY_SLUG` in `lib/i18n/posts.ts`; both `/en/blog/` and `/bn/blog/`
  routes build and sitemap.xml picks it up automatically

### Add home-on-leave dental treatment planning blog post for workers abroad, English + Bangla
- New bilingual post: "Home on Leave from Abroad? How to Plan Your Dental
  Treatment Before You Fly Back" (Patient Guide) — why dental problems grow
  while working abroad, tooth pain on flights (barodontalgia), what can be
  finished in one trip vs. what needs months (crowns, dentures, implants,
  braces), booking the first week not the last, and what to sort out before
  the return flight
- Covers Bangladesh-specific context: probashi workers in the Gulf, Malaysia
  and Singapore, the Eid rush at chambers, heat, sweet cha and energy drinks,
  and gul/zarda/paan; cites BMET's recent figures of over a million workers
  going abroad per year
- Added to `lib/blog.ts` (English) and `lib/blog-bn.ts` (Bangla), linked via
  `BN_BY_SLUG` in `lib/i18n/posts.ts`; both `/en/blog/` and `/bn/blog/`
  routes build and sitemap.xml picks it up automatically

### Add winter cracked lips, mouth corners and cold sores blog post, English + Bangla
- New bilingual post: "Winter Lips: Cracked Mouth Corners, Cold Sores, and
  When It's More Than Dry Weather" (Oral Health) — telling chapped lips,
  angular cheilitis and cold sores apart, why winter and loose dentures make
  them worse, stopping cold sore spread (especially to newborns), safe home
  care, and when a non-healing lip sore needs a check
- Covers Bangladesh-specific context: Poush-Magh dry winds, jorthosa after
  fever, anaemia and diabetes as hidden causes, paan chun burns, mustard oil
  and ghee on lips, pharmacy steroid "mixed" creams, tok achar on open
  cracks; cites the WHO herpes simplex fact sheet (about two in three people
  under 50 carry HSV-1) and uses plain medical consensus elsewhere
- Added to `lib/blog.ts` (English) and `lib/blog-bn.ts` (Bangla), linked via
  `BN_BY_SLUG` in `lib/i18n/posts.ts`; both `/en/blog/` and `/bn/blog/`
  routes build and sitemap.xml picks it up automatically

### Add bleeding gums during dengue blog post, English + Bangla
- New bilingual post: "Bleeding Gums During Dengue: A Warning Sign, and How to
  Care for Your Mouth" (Gum Care) — why low platelets make gums bleed, which
  bleeding signs mean go to the doctor the same day, gentle mouth care during
  dengue, avoiding NSAID painkillers for toothache, postponing dental work,
  and a gum check-up after recovery
- Covers Bangladesh-specific context: Dhaka's monsoon-to-autumn dengue season,
  pharmacy ibuprofen/diclofenac/aspirin habits, ORS, daab water, glucose water
  and sweet cha, khilal, paan/supari/zarda/gul; cites the IFRC Bangladesh 2023
  dengue response report (321,179 admissions, 1,705 deaths) and WHO/CDC dengue
  warning signs and NSAID advice
- Added to `lib/blog.ts` (English) and `lib/blog-bn.ts` (Bangla), linked via
  `BN_BY_SLUG` in `lib/i18n/posts.ts`; both `/en/blog/` and `/bn/blog/`
  routes build and sitemap.xml picks it up automatically

### Add dental care before chemo and radiotherapy blog post, English + Bangla
- New bilingual post: "Starting Chemo or Radiotherapy? Why a Dental Check-Up
  Should Come First" (Oral Health) — why chemo and head and neck radiation
  harm the mouth, what the pre-treatment dental visit covers, gentle daily
  mouth care during treatment, and the lifelong osteoradionecrosis and
  bone-medicine jaw risks afterwards
- Covers Bangladesh-specific context: oncology serials and district-to-Dhaka
  travel, paan/zarda/gul-linked head and neck cancer, jhal bhorta, tok achar
  and sweet cha during mouth sores, Dhaka heat and load-shedding, kabiraji
  remedies and roadside extractions; cites the NIDCR two-week advice and the
  NCI PDQ summary on oral complications of cancer therapy
- Added to `lib/blog.ts` (English) and `lib/blog-bn.ts` (Bangla), linked via
  `BN_BY_SLUG` in `lib/i18n/posts.ts`; both `/en/blog/` and `/bn/blog/`
  routes build and sitemap.xml picks it up automatically

### Add elderly parents' dental care blog post, English + Bangla
- New bilingual post: "Caring for Your Elderly Parent's Teeth: What Bangladeshi
  Families Often Miss" (Oral Health) — why tooth loss isn't automatic with age,
  root decay, medicine-related dry mouth and gum swelling, how to help a parent
  brush safely, dentures, warning signs and planning the visit
- Covers Bangladesh-specific context: the "boyosh hoyeche" belief, soft rice
  diets, paan/zarda/gul and sweet cha, family caregiving and Dhaka traffic;
  cites the WHO oral health fact sheet, the 2022 census via The Daily Star, a
  2013 Bangladeshi village study (International Medical Journal), a 2002
  Japanese nursing-home trial, the 2022 Cochrane review and the American
  College of Prosthodontists denture guidelines
- Added to `lib/blog.ts` (English) and `lib/blog-bn.ts` (Bangla), linked via
  `BN_BY_SLUG` in `lib/i18n/posts.ts`; both `/en/blog/` and `/bn/blog/`
  routes build and sitemap.xml picks it up automatically

### Add heart disease, high BP and blood thinners dental safety blog post, English + Bangla
- New bilingual post: "Heart Patient, High BP or on Blood Thinners? How to Get
  Dental Treatment Safely" (Patient Guide) — what to tell the dentist and why
  to bring the prescription file, why not to stop aspirin/clopidogrel/warfarin
  or newer blood thinners on your own, taking BP tablets on treatment day and
  the adrenaline-in-anaesthetic myth, when treatment is postponed, antibiotic
  cover only for high-risk heart patients, and how BP medicines like
  amlodipine affect the gums
- Covers Bangladesh-specific context: relatives' advice to stop Ecosprin
  before an extraction, stents at Dhaka heart hospitals, rheumatic heart
  disease and valve patients on warfarin, skipping BP tablets "to be safe",
  and leftover antibiotic strips; cites the SDCEP anticoagulant/antiplatelet
  guideline and American Heart Association guidance (endocarditis
  prophylaxis, 2012 gum disease–heart disease statement) rather than invented
  figures
- Added to `lib/blog.ts` (English) and `lib/blog-bn.ts` (Bangla), linked via
  `BN_BY_SLUG` in `lib/i18n/posts.ts`; both `/en/blog/` and `/bn/blog/`
  routes build and sitemap.xml picks it up automatically

### Add food stuck between teeth, toothpicks and flossing blog post, English + Bangla
- New bilingual post: "Food Stuck Between Teeth After Biryani and Beef?
  Toothpicks, Floss and When the Gap Needs a Dentist" (Gum Care) — explains
  why food impaction keeps happening in the same spot (open contacts, cavities
  between teeth, broken fillings, drifting teeth, gum recession), what trapped
  food does to teeth and gums, why toothpicks and pins cause harm, safer
  interdental cleaning options, and when to book a dental visit
- Covers Bangladesh-specific context: kacchi, tehari and Eid beef, restaurant
  counter toothpicks (khilal), safety pins, matchsticks and hairpins used as
  picks, and ilish fish bones in the throat as a hospital emergency; cites the
  2019 Cochrane interdental cleaning review (with its low-certainty caveat)
  and ADA advice rather than invented figures
- Added to `lib/blog.ts` (English) and `lib/blog-bn.ts` (Bangla), linked via
  `BN_BY_SLUG` in `lib/i18n/posts.ts`; both `/en/blog/` and `/bn/blog/`
  routes build and sitemap.xml picks it up automatically

### Add baby teething fever myths and safe relief blog post, English + Bangla
- New bilingual post: "Baby Teething: Is the Fever Really From the Tooth? Safe
  Relief and Myths to Drop" (Paediatric Dentistry) — explains normal teething
  timing and signs, why high fever and diarrhoea are not teething symptoms and
  when to see a doctor instead, which remedies to avoid, what actually soothes
  sore gums, and starting tooth care from the first tooth
- Covers Bangladesh-specific context: "dant uthche" blamed for every illness,
  honey on the gums and "mukhe modhu" at birth, tabiz on a thread around the
  neck, gripe water, and dengue/diarrhoea season risks; cites the 2000
  Pediatrics teething study, FDA warnings on benzocaine gels, teething
  necklaces and homeopathic tablets, and AAP/AAPD guidance rather than
  invented figures
- Added to `lib/blog.ts` (English) and `lib/blog-bn.ts` (Bangla), linked via
  `BN_BY_SLUG` in `lib/i18n/posts.ts`; both `/en/blog/` and `/bn/blog/`
  routes build and sitemap.xml picks it up automatically

### Add miswak, charcoal and gul traditional teeth cleaning blog post, English + Bangla
- New bilingual post: "Miswak, Neem Datun, Charcoal and Gul: Which Traditional
  Teeth Cleaners Are Safe?" (Preventive Care) — explains how to use a miswak or
  neem datun properly and why it can't replace fluoride toothpaste, why coal,
  ash and salt wear enamel and gums, what to check on charcoal pastes and
  herbal tooth powders, and what belongs in a daily routine
- Covers Bangladesh-specific context: kayla/chhai teeth rubbing in villages,
  miswak after prayers, charcoal paste sold in Dhaka as a whitener, and gul
  (powdered tobacco) used as a "tooth powder"; cites the 2017 JADA charcoal
  dentifrice review, GATS 2017 smokeless tobacco use and the WHO's 2021
  Essential Medicines listing of fluoride toothpaste rather than invented
  figures
- Added to `lib/blog.ts` (English) and `lib/blog-bn.ts` (Bangla), linked via
  `BN_BY_SLUG` in `lib/i18n/posts.ts`; both `/en/blog/` and `/bn/blog/`
  routes build and sitemap.xml picks it up automatically

### Add antibiotics and painkillers for toothache blog post, English + Bangla
- New bilingual post: "Antibiotics and Painkillers for Toothache: Why the
  Pharmacy Strip Doesn't Fix the Tooth" (Patient Guide) — explains why pain
  returns after antibiotics (the infection lives inside the tooth), when
  antibiotics are actually needed, common self-medication mistakes, safe
  short-term painkiller use, and danger signs of a spreading infection
- Covers Bangladesh-specific context: buying antibiotics over the pharmacy
  counter without an exam, half-finished strips kept "for next time",
  sharing a relative's leftover tablets, and aspirin placed on the gum;
  cites the ADA 2019 guideline on antibiotics for dental pain and the WHO's
  antimicrobial resistance warning rather than invented figures
- Added to `lib/blog.ts` (English) and `lib/blog-bn.ts` (Bangla), linked via
  `BN_BY_SLUG` in `lib/i18n/posts.ts`; both `/en/blog/` and `/bn/blog/`
  routes build and sitemap.xml picks it up automatically

### Add tooth fillings blog post, English + Bangla
- New bilingual post: "Tooth Fillings Explained: Silver vs Tooth-Coloured,
  How Long They Last, and When to Replace Them" (Restorative Dentistry) —
  explains what a filling does, compares composite, amalgam and glass
  ionomer, lists signs an old filling needs checking, and aftercare
- Covers Bangladesh-specific context: the "filling weakens the tooth" myth,
  sweet cha and biscuit snacking, Bangladesh's membership of the Minamata
  Convention (amalgam phase-down), and avoiding supari/chanachur on a fresh
  amalgam; cites the WHO Global Oral Health Status Report 2022 and the 2020
  FDA amalgam guidance rather than invented figures
- Added to `lib/blog.ts` (English) and `lib/blog-bn.ts` (Bangla), linked via
  `BN_BY_SLUG` in `lib/i18n/posts.ts`; both `/en/blog/` and `/bn/blog/`
  routes build and sitemap.xml picks it up automatically

### Add thumb-sucking and mouth breathing blog post, English + Bangla
- New bilingual post: "Thumb-Sucking, Chusni and Mouth Breathing: Childhood
  Habits That Shape Your Child's Teeth" (Paediatric Dentistry) — explains when
  sucking habits are normal (AAPD: most children stop by ages 2–4), the signs
  they are affecting the bite (open bite, flared front teeth, crossbite), and
  gentle ways to help a child stop
- Covers Bangladesh-specific context: chusni dipped in honey, sugar or mishri
  water (with the WHO-backed warning against honey under 12 months), nani/dadi
  remedies like neem or karela on the thumb, and mouth breathing from blocked
  noses due to Dhaka dust, colds and monsoon allergies
- Added to `lib/blog.ts` (English) and `lib/blog-bn.ts` (Bangla), linked via
  `BN_BY_SLUG` in `lib/i18n/posts.ts`; both `/en/blog/` and `/bn/blog/`
  routes build and sitemap.xml picks it up automatically

### Add tooth erosion blog post, English + Bangla
- New bilingual post: "Tetul, Achar and Lemon Water: How Acidic Food Is
  Quietly Wearing Down Your Teeth" (Preventive Care) — explains how dental
  erosion differs from a cavity, the warning signs (sensitivity, yellowing,
  thin or chipped edges), and practical habits to protect enamel
- Covers Bangladesh-specific acid sources: fuchka/chotpoti tok, achar, lebu
  pani, soft drinks, street-cart amra/jolpai/kacha aam makha, and gastric
  reflux; uses general dental consensus (enamel's ~pH 5.5 critical point)
  rather than invented figures
- Added to `lib/blog.ts` (English) and `lib/blog-bn.ts` (Bangla), linked via
  `BN_BY_SLUG` in `lib/i18n/posts.ts`; both `/en/blog/` and `/bn/blog/`
  routes build and sitemap.xml picks it up automatically

### Add fissure sealants blog post, English + Bangla
- New bilingual post: "Pit and Fissure Sealants: The Cheap Step That Stops
  Most Kids' Molar Cavities" (Preventive Care) — explains why the deep pits
  and grooves on a child's first permanent molars decay early, what a
  sealant is, when to get one done (age 6 and age 12), and why sealing costs
  far less than the filling or extraction that follows if you wait
- Covers Bangladesh-specific context: school tiffin-box snacks (biscuits,
  chanachur, chocolate) trapped in molar grooves, parents mistaking a new
  permanent molar for a milk tooth, and cites the CDC finding that
  sealant-free children get almost three times more molar cavities
- Added to `lib/blog.ts` (English) and `lib/blog-bn.ts` (Bangla), linked via
  `BN_BY_SLUG` in `lib/i18n/posts.ts`; both `/en/blog/` and `/bn/blog/`
  routes build and sitemap.xml picks it up automatically

### Add dental bridge blog post, English + Bangla
- New bilingual post: "Lost a Tooth? Why a Dental Bridge Still Beats the DIY
  Gap in Bangladesh" (Restorative Dentistry) — explains why leaving a missing
  back tooth unreplaced lets neighbouring teeth tilt and the opposing tooth
  over-erupt, the three bridge types, and an honest bridge-vs-implant-vs-
  partial-denture cost/time comparison for Dhaka patients
- Covers Bangladesh-specific factors: local per-unit bridge pricing (৳15,000–
  35,000), why paan/supari/zarda chewing and skipping floss threaders under
  the pontic cause early abutment decay, cites the WHO 2022 Global Oral
  Health Status Report on untreated tooth loss
- Added to `lib/blog.ts` (English) and `lib/blog-bn.ts` (Bangla), linked via
  `BN_BY_SLUG` in `lib/i18n/posts.ts`; both `/en/blog/` and `/bn/blog/`
  routes build and sitemap.xml picks it up automatically

### Add sinus toothache vs cavity blog post, English + Bangla
- New bilingual post: "Sinus Toothache or Cavity? Why Monsoon Season
  Confuses the Two in Bangladesh" (Diagnostics) — explains how monsoon-season
  sinus infections cause pain in the upper back teeth that mimics a cavity,
  and how to tell the two apart before agreeing to any filling or root canal
- Covers Bangladesh-specific monsoon context: waterlogging, humidity swings
  between AC rooms and outdoor heat, and the seasonal rise in colds/sinus
  infections that drives more misdiagnosed "toothaches" into the chamber
- Added to `lib/blog.ts` (English) and `lib/blog-bn.ts` (Bangla), linked via
  `BN_BY_SLUG` in `lib/i18n/posts.ts`; both `/en/blog/` and `/bn/blog/`
  routes build and sitemap.xml picks it up automatically

### Add tooth extraction aftercare / dry socket blog post, English + Bangla
- New bilingual post: "After a Tooth Extraction: What to Do (and Avoid) to
  Prevent Dry Socket" (Oral Surgery) — explains the 24–72 hour clot-healing
  window, warning signs of dry socket (alveolar osteitis), and when to
  return to the chamber
- Covers Bangladesh-specific risk habits: paan/zarda/gul use right after
  extraction, gulping hot sweet cha, drinking through a straw, and heading
  straight into dusty rickshaw/motorbike traffic instead of resting
- Added to `lib/blog.ts` (English) and `lib/blog-bn.ts` (Bangla), linked via
  `BN_BY_SLUG` in `lib/i18n/posts.ts`; both `/en/blog/` and `/bn/blog/`
  routes build and sitemap.xml picks it up automatically

### Add teeth grinding (bruxism) blog post, English + Bangla
- New bilingual post: "Teeth Grinding at Night: How Exam Season and
  Deadline Stress Are Wearing Down Dhaka's Teeth" (TMJ & Jaw Care) —
  explains sleep vs awake bruxism, warning signs, and why exam pressure
  (SSC/HSC/admission tests), Dhaka traffic stress and late-night cha/paan
  make it worse locally
- Cites a 2013 Journal of Oral Rehabilitation systematic review on sleep
  bruxism prevalence; covers night guard treatment and stress management
- Linked in `BN_BY_SLUG` under `teeth-grinding-bruxism-stress-bangladesh`

### Add dental veneers blog post, English + Bangla
- New bilingual post: "Dental Veneers: What They Actually Fix, and Where
  the 'Smile Design' Trend Goes Wrong" (Cosmetic Dentistry), explaining
  what a veneer is, what it can and can't treat, and the composite vs
  porcelain trade-off (cost, staining, reversibility, longevity)
- Covers the rise of social-media-driven "smile design" packages that file
  down healthy teeth for a uniform veneer look without an actual exam, plus
  Bangladesh-specific care notes — not using front teeth to open bottles or
  crack shrimp/shutki shells, paan/zarda/gul staining and loosening veneer
  bonds, and night-guard use for grinding-related fractures
- Added to `lib/blog.ts` (English) and `lib/blog-bn.ts` (Bangla), linked via
  `BN_BY_SLUG` in `lib/i18n/posts.ts`; both `/en/blog/` and `/bn/blog/`
  routes build and sitemap.xml picks it up automatically

### Add orthodontic retainer blog post, English + Bangla
- New bilingual post: "Retainers After Braces: Why Stopping Early Undoes
  Your Treatment" (Orthodontics), explaining why teeth relapse without a
  retainer, the three main retainer types (fixed/bonded, removable clear,
  Hawley), and how to care for each
- Covers Bangladesh-specific reasons retention fails — wedding/exam-season
  stress causing missed wear, retainers lost wrapped in tissue at dawats,
  humid weather encouraging bacterial/fungal buildup on damp cases, and
  clear plastic warping from heat (hot cars, hot cha-temperature rinsing)
  — plus early warning signs of relapse
- Added to `lib/blog.ts` (English) and `lib/blog-bn.ts` (Bangla), linked via
  `BN_BY_SLUG` in `lib/i18n/posts.ts`; both `/en/blog/` and `/bn/blog/`
  routes build and sitemap.xml picks it up automatically

### Add dry mouth (xerostomia) blog post, English + Bangla
- New bilingual post: "Dry Mouth: Why It's More Than Just Thirst, and Why
  Your Cavities Are Increasing" (Oral Health), explaining why saliva loss
  removes teeth's natural protection and why patients on Bangladesh's most
  common medicine classes — blood pressure, diabetes, antihistamines — are
  often affected without realising it
- Covers Dhaka-specific drivers (mouth-breathing from dust/pollution,
  Ramadan/heat dehydration), why reaching for paan, zarda, or extra-sweet
  cha to relieve dryness backfires and accelerates gumline decay, warning
  signs, and a practical relief list (hydration habits, sugar-free gum,
  never self-adjusting prescribed medicine, high-fluoride toothpaste,
  more frequent check-ups)
- Added to `lib/blog.ts` (English) and `lib/blog-bn.ts` (Bangla), linked via
  `BN_BY_SLUG` in `lib/i18n/posts.ts`; both `/en/blog/` and `/bn/blog/`
  routes build and sitemap.xml picks it up automatically

### Add dental crowns blog post, English + Bangla
- New bilingual post: "Dental Crowns in Bangladesh: Types, Real Costs, and
  How Long They Actually Last" (Restorative Dentistry), explaining when a
  crown is actually needed vs. a filling, and an honest comparison of the
  three materials offered in Dhaka chambers — metal, PFM, and zirconia —
  with typical local price ranges for each
- Covers why a poorly fitted crown from an unlicensed technician traps
  decay under the margin, how supari/paan/zarda chewing and stress-driven
  bruxism shorten a crown's life, ADA guidance on realistic crown lifespan
  (5–15 years, often 20–30 with good care), and daily aftercare
- Added to `lib/blog.ts` (English) and `lib/blog-bn.ts` (Bangla), linked via
  `BN_BY_SLUG` in `lib/i18n/posts.ts`; both `/en/blog/` and `/bn/blog/`
  routes build and sitemap.xml picks it up automatically

### Add cracked tooth syndrome blog post, English + Bangla
- New bilingual post: "Cracked Tooth Syndrome: The Everyday Habits Silently
  Fracturing Bangladeshi Teeth" (Restorative Dentistry), covering local
  habits that fracture teeth — chewing ice from a water glass, biting
  supari instead of using a nut cutter, opening bottle caps with the
  teeth, students biting pens during exam stress — plus the classic
  "sharp pain on release of bite" symptom pattern and the diagnosis/
  treatment ladder from bonding to crown, root canal, or extraction
- Added to `lib/blog.ts` (English) and `lib/blog-bn.ts` (Bangla), linked via
  `BN_BY_SLUG` in `lib/i18n/posts.ts`; both `/en/blog/` and `/bn/blog/`
  routes build and sitemap.xml picks it up automatically

### Add Ramadan fasting and oral health blog post, English + Bangla
- New bilingual post: "Fasting in Ramadan and Your Teeth: A Dentist's Guide
  for Bangladeshi Patients" (Patient Guide), answering the two questions
  patients ask every Ramadan — does brushing break the fast, and why does
  breath get worse by afternoon — with plain dental facts, deferring actual
  fiqh rulings to religious guidance
- Covers when routine treatment (fillings, scaling, injections) is fine
  during fasting hours vs. when bleeding-risk procedures should wait for
  iftar, why a severe toothache/infection should never be delayed for Eid,
  and the iftar/suhoor cavity risk from khejur, piyaju and jilapi
- Added to `lib/blog.ts` (English) and `lib/blog-bn.ts` (Bangla), linked via
  `BN_BY_SLUG` in `lib/i18n/posts.ts`; both `/en/blog/` and `/bn/blog/`
  routes build and sitemap.xml picks it up automatically

### Add scaling (professional teeth cleaning) blog post, English + Bangla
- New bilingual post: "Scaling (Professional Teeth Cleaning): Myths vs
  Facts" (Preventive Care), debunking the widespread Bangladeshi belief
  that scaling loosens or thins teeth, explaining plaque vs. hardened
  tartar in plain terms, and citing the WHO 2022 Global Oral Health Status
  Report on gum disease prevalence
- Covers why paan, zarda, gul and sweetened cha speed up tartar buildup
  and staining, and how often scaling is needed for regular users
- Added to `lib/blog.ts` (English) and `lib/blog-bn.ts` (Bangla), linked via
  `BN_BY_SLUG` in `lib/i18n/posts.ts`; both `/en/blog/` and `/bn/blog/`
  routes build and sitemap.xml picks it up automatically

### Add jaw fracture / facial trauma blog post
- New post: "Jaw Fracture After a Road Accident: What to Do in the First
  Hour" (Oral Surgery), covering Dhaka road-accident context, first-aid
  steps before reaching a surgeon, why OMFS assessment and imaging matter,
  and what plating/wiring treatment and recovery involve
- Follows BLOG-GUIDELINES.md; sitemap.xml picks it up automatically

### Add recurring mouth ulcers blog post
- New post: "Mouth Ulcers That Keep Coming Back: Causes, Home Care and When
  to Worry" (General Dentistry), covering Bangladesh-specific triggers
  (jhal food, hot cha, paan/zarda, exam-season and Ramadan stress) and
  common nutritional deficiencies flagged by national nutrition surveys
- Distinguishes ordinary aphthous ulcers from warning-sign patterns (same
  spot every time, painless sores past two to three weeks) that need a
  dental exam rather than home remedies
- Follows BLOG-GUIDELINES.md; sitemap.xml picks it up automatically

### Add denture care and dental emergency first-aid blog posts
- New post: "Denture Care 101: Cleaning, Fit, and Knowing When to Replace
  Them" (Restorative Dentistry), citing the WHO Global Oral Health Status
  Report
- New post: "Dental Emergency First Aid: What to Do Before You Reach the
  Chamber" (Patient Guide), citing IADT tooth-avulsion replantation
  guidelines
- Both posts follow BLOG-GUIDELINES.md; sitemap.xml picks them up
  automatically, no manual sitemap edits needed

### Add blog post authoring guidelines
- New BLOG-GUIDELINES.md, included from CLAUDE.md, directing all future
  posts to: take a Bangladesh-specific angle, cite real data/research where
  possible, stay plain-language, use point-based lists where appropriate,
  end with a single clear takeaway, and always route the reader to Maxface
  Dental Care by name

### Update Google Business card link
- Hero's "Google Business Page" card now links to
  https://maps.app.goo.gl/iuEprZ4gZawq8gNEA instead of the previous
  share.google URL

### Skip the "5.0" frame in rating counter
- The cubic ease-out curve reached values that rounded to "5.0" a few
  frames before the animation actually finished, so the sequence briefly
  showed "5.0" before snapping to "5". Counter now clamps the displayed
  value to one decimal step short of the target (4.9) while still
  animating, so it reads "...4.8, 4.9, 5" with no "5.0" in between.

### Animate the rating number itself
- Add `from` and `snapToWholeAtEnd` to the shared Counter component so it can
  count up from a non-zero start and drop the trailing ".0" once it lands on
  a whole number
- Hero's Google Business rating now animates 1.0 → 1.1 → 1.2 … → 5 (over
  1.6s, triggered on scroll into view) instead of showing a static "5/5"

### Animated 5/5 stars on Google Business card
- New `StarRating` component: 5 stars pop in sequentially (1→5) with a
  staggered scale/rotate animation, triggered once when scrolled into view
  (IntersectionObserver, respects prefers-reduced-motion)
- Hero's Google Business card now shows 5/5 with this animation instead of
  static "★★★★★" text

### Bigger, better-centered rotating badge, linked to Maps
- Enlarge the "15+ Years Excellence" badge from 160px to 210px and increase
  the text-path radius/textLength to match, so the circular text hugs the
  ring evenly instead of leaving uneven gaps
- Badge is now a link to the clinic's Google Maps location
  (https://maps.app.goo.gl/XR74vcFzUs7QV8Jg6), opening in a new tab, with a
  hover lift/shadow effect

### Link Google Business card
- Hero's "Google Business Page" card now links out to the real Google
  Business profile (https://share.google/KvOTxHkh2qv7CQfyB) in a new tab
- Add a hover effect: lighter background, visible border, and a lift with
  shadow so the card reads as clickable

### Shorten hero to reduce blank space under CTA
- Reduce doctor photo height from 80vh to 66vh; since hero height follows
  the tallest column, this shrinks the whole hero and removes the large
  empty blue gap that had opened up below the "Make Appointment Now" button
  once the text content moved to the top

### Smaller header CTA
- Add a `size="sm"` variant to the shared ArrowButton and use it for the
  header's "Dr. Yoshita Mazumder" pill so it doesn't dominate the nav bar,
  without affecting the larger buttons elsewhere on the page

### Restore original background-image treatment for pixel-grid decoration
- Replace the small absolutely-positioned `<img>` decoration with the theme's
  original approach: hero-image-bg-prime.png as a CSS `background-image` on
  the image column itself (`background-position: bottom left 80px`,
  `no-repeat`, `background-size: cover`)

### Bigger hero text
- Increase hero H1 from 52px to 68px and the intro paragraph from 16px to 19px

### Center pixel-grid decoration behind head
- Re-anchor hero-image-bg-prime.png from the right edge (matching the
  right-aligned doctor photo) and enlarge it to 58% width so the checkered
  pattern sits directly behind her head/shoulders, matching the reference

### Move hero text block up
- Hero content column (avatar pill, heading, paragraph, CTAs) now aligns to
  the top of the row instead of the bottom, so it stays near the header
  instead of trailing the now much-taller doctor photo; the photo itself
  stays grounded at the hero's bottom edge

### Reposition hero pixel-grid decoration
- Move hero-image-bg-prime.png from a large full-height overlay behind the
  photo to a small translucent block beside the doctor's head/shoulder,
  matching its role as a decorative accent rather than a background fill

### Bigger hero doctor photo
- Increase the doctor photo (and its pixel-grid backdrop) from 62vh to 80vh;
  since the hero's height is driven by the tallest grid column, this also
  makes the blue hero section noticeably taller

### Even hero gutter
- Hero top margin now equals `--section-gutter`, matching the left/right
  margins exactly instead of a smaller custom value

### Tighten white gutters sitewide
- Reduce --section-gutter from 30px to 16px (affects every section's side
  margins consistently) and the hero's top margin from 14px to 8px

### Trim hero top gutter
- Reduce the hero's top white margin from 30px (--section-gutter) to 14px so
  it reads as a slim reveal rather than matching the full side gutter width

### Hero top gutter
- Add a top white margin above the hero equal to `--section-gutter`, matching
  the existing left/right gutters, so the hero box is framed on all four
  sides at rest (header shifts down in lockstep; still snaps flush to the
  browser's top edge once scrolled)

### Header: boxy-at-rest, pinned-on-scroll
- Header now has two states instead of always-fixed: at rest it's transparent
  and inset by the same gutter as the hero, so the nav visually sits inside
  the hero's rounded box (matches the reference screenshot exactly); past a
  40px scroll threshold it becomes `position: fixed`, attaches flush to the
  browser's top edge (square top corners), rounds only the bottom two
  corners, and gains a blurred dark background — while keeping the same
  left/right white gutters as every other section instead of going edge-to-edge

### Header/Hero refinements (per updated reference screenshot)
- Reduce section corner radius 40px → 24px sitewide to match the current design
- Header is now `position: fixed` (persistent on scroll) with a translucent
  backdrop-blur background and a slim white bottom border, replacing the
  scroll-away absolute header
- Shrink hero vertical padding/title size and cap the doctor photo to 62vh so
  it fits within the first viewport on load instead of overflowing below the fold

### Phase 4 — Functionality & SEO
- Appointment form and newsletter submit via WhatsApp deep link
  (wa.me/8801344473973 with a prefilled message) — no backend needed
- tel: links on all phone CTAs; nav/footer anchors wired to sections
- OpenGraph metadata, Dentist JSON-LD schema (address, hours, rating),
  local favicon, robots.txt + sitemap.xml

### Phase 5 — Performance & export
- `output: "export"` — fully static site in `maxface-app/out/`, deploys to any host
- Recompressed JPGs (q72) and pruned 25 unused images: public/images 8.5MB → 3.4MB
- GSAP dynamic-imported; no jQuery, no three.js; fonts self-hosted; zero external requests
- Production build + static export verified end-to-end in headless Chrome

### Phase 3 — Animations
- Preloader overlay (600ms fade like the theme, but capped ~1s, not load-gated)
- Magic cursor follower (rAF lerp, grows over interactive elements, desktop only)
- GSAP SplitText char reveal on all headings — original "style-3" parameters
  verbatim (x:50, back.out, stagger 0.02, trigger top 90%); dynamic-imported
- fadeInUp entrances on card grids (replaces Elementor elementor-invisible)
- Shiny-glass hover sweep CSS copied verbatim from theme style.css
- Rotating badge, counters, Swiper autoplay, compare sliders already live from
  Phase 2. All motion respects prefers-reduced-motion.
- Deliberate deviations: appointment parallax uses fixed background attachment
  instead of ekit JS parallax; the three.js WebGL distortion hover was dropped
  (~600KB for a subtle effect) in favor of the theme's own shiny-glass sweep

### Phase 2 — Sections (static, pixel-matched)
- Build all 11 sections as React components in `maxface-app/components/`:
  Header, Hero (+RotatingBadge), IntroBento (+Counter), WhyMaxface, Services,
  AboutDoctor, HowItWorks, BeforeAfter (+CompareSlider), Testimonials (Swiper),
  Appointment (WhatsApp form), Footer
- All content centralized in `lib/site.ts`; zero external URLs — every image local
- Replace placeholder "+91 - 123 456 789" with the clinic's real number; unify the
  appointment-section hours with the footer chamber hours (original contradicted itself)
- Counter, compare slider, tabs, and carousel re-implemented without jQuery

### Phase 1 — Scaffold
- Next.js 16 app in `maxface-app/` (TypeScript, App Router, CSS Modules)
- gsap + swiper from npm; Sora self-hosted via next/font
- 55 images localized into `public/images/` (incl. 12 previously hotlinked to the
  demo site); design tokens in `globals.css`

### Phase 0 — Baseline
- Add `docs/DESIGN.md`: full design + animation specification extracted from the
  Elementor scrape and `full page screenshot.png`
- Add `docs/reference/*.png`: screenshot section crops used for pixel-matching
- Add this CHANGELOG
