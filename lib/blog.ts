/** Blog content. Edit here, not in components. */

export type BlogSection = {
  heading?: string;
  paragraphs?: string[];
  list?: string[];
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string; // ISO date, rendered on the article page
  readTime: string;
  image: string;
  imageAlt: string;
  intro: string[];
  sections: BlogSection[];
  takeaway: string;
  /** Content language; Bangla posts get lang="bn" markup + the Bangla font. */
  lang?: "en" | "bn";
};

export const posts: BlogPost[] = [
  {
    slug: "importance-of-regular-dental-checkups",
    title: "The Importance of Regular Dental Check-Ups Explained",
    excerpt:
      "Most dental problems in Bangladesh are caught late — when the tooth already hurts. A six-monthly check-up costs far less than the treatment you avoid.",
    category: "Preventive Care",
    date: "2026-06-28",
    readTime: "5 min read",
    image: "/images/blog/checkups.jpg",
    imageAlt: "Dentist reviewing a dental X-ray with a patient in the chair",
    intro: [
      "In Bangladesh, most people visit a dentist only when a tooth starts to hurt. By that point, a small cavity that could have been fixed with a simple filling has often grown into deep decay needing a root canal — or worse, an extraction.",
      "A routine check-up every six months breaks this cycle. It is quick, painless, and one of the cheapest appointments you will ever book at a dental chamber.",
    ],
    sections: [
      {
        heading: "What actually happens at a check-up",
        paragraphs: [
          "A check-up is not a treatment — it is an inspection. Your dentist examines every tooth surface for early decay, checks your gums for bleeding and pocketing, looks at old fillings and crowns, and screens the soft tissues of your mouth for anything unusual, including early signs of oral cancer.",
          "If something looks suspicious below the surface, a small X-ray confirms what is happening inside the tooth or bone. Many hidden problems — decay between teeth, infection at a root tip, an impacted wisdom tooth — only show up on X-ray.",
        ],
      },
      {
        heading: "Why 'wait until it hurts' is expensive",
        paragraphs: [
          "Tooth decay is silent in its early stages. Pain usually starts only after the decay reaches the nerve — and at that stage the options are root canal treatment or extraction, both of which cost several times more than a filling.",
        ],
        list: [
          "Early decay → small filling: one short visit, minimal cost.",
          "Deep decay reaching the nerve → root canal + crown: multiple visits, significantly higher cost.",
          "Neglected infection → extraction + replacement (bridge or implant): the most expensive path of all.",
        ],
      },
      {
        heading: "Check-ups protect more than your teeth",
        paragraphs: [
          "Gum disease has well-established links with diabetes and heart disease — both very common in Bangladesh. Bleeding gums are never normal; they are the first stage of periodontal disease, and it is fully reversible if caught early.",
          "Regular visits also mean your dentist screens your tongue, cheeks and palate for early signs of oral cancer — especially important if you or family members use paan, supari (betel nut), zarda or tobacco.",
        ],
      },
      {
        heading: "How often should you go?",
        paragraphs: [
          "For most adults and children, every six months is ideal. If you have diabetes, gum disease, braces, or you smoke, your dentist may advise every three to four months.",
        ],
      },
    ],
    takeaway:
      "Prevention is always cheaper than cure. Book a check-up before something hurts — your teeth, your health and your wallet will thank you.",
  },
  {
    slug: "root-canal-treatment-myths-vs-reality",
    title: "Root Canal Treatment: Myths vs Reality in Dhaka",
    excerpt:
      "\"Root canal mane onek betha\" — the most common fear we hear. Modern root canal treatment is done under anaesthesia and feels much like getting a filling.",
    category: "Endodontics",
    date: "2026-06-14",
    readTime: "6 min read",
    image: "/images/blog/root-canal.jpg",
    imageAlt: "Modern dental treatment room with dental chair and equipment",
    intro: [
      "Few dental treatments carry as much fear in Bangladesh as the root canal. Patients often delay for months — living on painkillers — because a relative or neighbour told them it is unbearably painful.",
      "The reality: a root canal removes the pain, it doesn't cause it. With modern local anaesthesia and rotary instruments, most patients say the procedure felt no worse than a filling.",
    ],
    sections: [
      {
        heading: "What a root canal actually is",
        paragraphs: [
          "Inside every tooth is a soft tissue called the pulp — nerves and blood vessels. When deep decay or a crack lets bacteria reach the pulp, it becomes infected. That is the throbbing, sleep-destroying pain patients describe.",
          "Root canal treatment (RCT) removes the infected pulp, disinfects the canals inside the roots, and seals them. The tooth stays in your mouth and keeps working — you just lose the infection, not the tooth.",
        ],
      },
      {
        heading: "Common myths, corrected",
        list: [
          "Myth: RCT is extremely painful. Reality: it is performed under local anaesthesia; the pain you feel beforehand is the infection, not the treatment.",
          "Myth: Extraction is the simpler, cheaper choice. Reality: pulling the tooth creates a gap that later needs a bridge or implant — costlier and more invasive than saving the tooth now.",
          "Myth: RCT needs many visits. Reality: many cases finish in one or two visits with modern techniques.",
          "Myth: A root canal tooth is dead and useless. Reality: with a crown on top, a treated tooth can chew normally for decades.",
        ],
      },
      {
        heading: "Why the crown matters",
        paragraphs: [
          "After RCT the tooth becomes more brittle, because the blood supply is gone. A cap (crown) protects it from cracking under chewing pressure. Skipping the crown to save money is the most common reason a successfully treated tooth later fractures and must be extracted anyway.",
        ],
      },
      {
        heading: "When you should suspect you need one",
        list: [
          "Throbbing toothache that wakes you at night",
          "Lingering sensitivity to hot or cold that lasts after the trigger is removed",
          "Pain when biting or chewing on one tooth",
          "A pimple-like boil on the gum near a tooth",
          "A tooth turning grey or dark",
        ],
      },
    ],
    takeaway:
      "Don't let a myth cost you a tooth. If you have a toothache that keeps returning, get it examined early — the sooner an infected tooth is treated, the easier and cheaper the treatment.",
  },
  {
    slug: "braces-vs-clear-aligners",
    title: "Braces vs Clear Aligners: Which Is Right for Your Smile?",
    excerpt:
      "Crooked teeth are not just cosmetic — they trap food and are harder to clean. Here is an honest comparison of braces and aligners for patients in Bangladesh.",
    category: "Orthodontics",
    date: "2026-05-30",
    readTime: "6 min read",
    image: "/images/blog/aligners.jpg",
    imageAlt: "Person placing a clear aligner onto their teeth",
    intro: [
      "More adults in Dhaka are straightening their teeth than ever before — for confidence at work, for wedding photos, and increasingly because they understand that well-aligned teeth are easier to keep clean and healthy.",
      "The two main options are fixed braces and removable clear aligners. Both work; they suit different cases, budgets and lifestyles.",
    ],
    sections: [
      {
        heading: "Why alignment matters beyond looks",
        paragraphs: [
          "Crowded, overlapping teeth create tight corners that a toothbrush cannot reach. Food and plaque accumulate there, leading to cavities and gum disease. Poorly meeting teeth can also cause uneven wear and jaw joint (TMJ) pain over time.",
        ],
      },
      {
        heading: "Fixed braces: the reliable workhorse",
        paragraphs: [
          "Metal or ceramic brackets bonded to the teeth, connected by wires that your orthodontist adjusts every few weeks. Braces handle everything — severe crowding, rotated teeth, bite correction — and because they are fixed, they work 24 hours a day whether you remember them or not.",
        ],
        list: [
          "Best for: complex cases, teenagers, anyone who might forget to wear a removable appliance",
          "Downsides: visible (ceramic is subtler), food restrictions, extra effort to brush around brackets",
          "Typical treatment time: 18–30 months depending on the case",
        ],
      },
      {
        heading: "Clear aligners: nearly invisible, but discipline required",
        paragraphs: [
          "A series of transparent, removable trays that move teeth step by step. You wear each set for one to two weeks, at least 20–22 hours per day, removing them only to eat and brush.",
          "The honest catch: aligners only work while they are on your teeth. Patients who keep 'forgetting' to wear them see their treatment stall and their cost rise.",
        ],
        list: [
          "Best for: mild-to-moderate crowding or spacing, professionals who don't want visible braces",
          "Advantages: nearly invisible, removable for eating, easier cleaning, fewer emergency visits",
          "Downsides: higher cost in most Dhaka clinics, demands strict daily discipline, not suitable for every complex case",
        ],
      },
      {
        heading: "What about cost in Bangladesh?",
        paragraphs: [
          "Conventional metal braces remain the most affordable option, ceramic braces cost more, and clear aligner systems are usually the most expensive. The right choice depends on your diagnosis — a proper orthodontic assessment with X-rays comes first, and a good clinician will tell you plainly if the cheaper option will serve you equally well.",
        ],
      },
    ],
    takeaway:
      "There is no universally 'better' option — there is the right option for your teeth, your discipline and your budget. Start with an assessment, not a decision.",
  },
  {
    slug: "wisdom-tooth-pain-when-to-remove",
    title: "Wisdom Tooth Pain: When Removal Is the Right Call",
    excerpt:
      "Not every wisdom tooth needs to come out — but an impacted one that keeps getting infected will not fix itself. Learn the signs that it's time.",
    category: "Oral Surgery",
    date: "2026-05-12",
    readTime: "5 min read",
    image: "/images/blog/wisdom-tooth.jpg",
    imageAlt: "Panoramic dental X-ray showing all teeth including wisdom teeth",
    intro: [
      "Wisdom teeth (third molars) usually erupt between ages 17 and 25 — and in many mouths, there simply isn't room for them. A tooth that comes through crooked or gets stuck halfway (impacted) becomes a recurring source of pain and infection.",
      "As an Oral & Maxillofacial Surgery practice, wisdom tooth problems are among the most common complaints we see at MaxFace Dental Care.",
    ],
    sections: [
      {
        heading: "Signs your wisdom tooth is in trouble",
        list: [
          "Pain or swelling at the very back of your jaw, often coming and going",
          "Swollen, red gum flap over a partially erupted tooth (pericoronitis) — often with bad taste or bad breath",
          "Difficulty opening your mouth fully or pain on swallowing",
          "Food constantly packing behind your last molar",
          "Pressure or decay damaging the healthy tooth in front of it",
        ],
      },
      {
        heading: "Why 'wait and see' often fails",
        paragraphs: [
          "An impacted wisdom tooth does not straighten itself out. Each infection around it tends to be worse than the last, and antibiotics only calm the episode — they don't remove the cause. Meanwhile, a tilted wisdom tooth can silently decay the second molar next to it, turning a one-tooth problem into a two-tooth problem.",
          "A panoramic X-ray (OPG) shows exactly how the tooth is positioned against the nerve canal and the neighbouring tooth, and lets the surgeon plan a safe removal.",
        ],
      },
      {
        heading: "What removal is actually like",
        paragraphs: [
          "Simple extractions take minutes under local anaesthesia. Impacted teeth need a minor surgical procedure — still routinely done in the dental chair by an oral surgeon. Expect some swelling for two to three days, managed with prescribed medication and cold compresses.",
        ],
        list: [
          "First 24 hours: bite on gauze, no rinsing or spitting, cold compress outside the cheek",
          "Eat soft, cool foods — avoid hot drinks, straws and smoking (they dislodge the healing clot)",
          "From day two: gentle warm salt-water rinses after meals",
          "Most people return to work or classes within a day or two",
        ],
      },
      {
        heading: "When a wisdom tooth can stay",
        paragraphs: [
          "A fully erupted, upright wisdom tooth that you can clean properly and that bites correctly against its partner can absolutely stay. Removal is a clinical decision, not a routine — which is why an examination and X-ray come first.",
        ],
      },
    ],
    takeaway:
      "Recurring pain at the back of your jaw deserves an X-ray, not another strip of painkillers. Early assessment makes removal — if needed — simpler and safer.",
  },
  {
    slug: "paan-betel-nut-oral-cancer-bangladesh",
    title: "Paan, Supari & Zarda: The Oral Cancer Risk Bangladesh Can't Ignore",
    excerpt:
      "Bangladesh has one of the highest oral cancer rates in the world, driven largely by betel quid and smokeless tobacco. Early detection saves lives.",
    category: "Oral Health",
    date: "2026-04-25",
    readTime: "7 min read",
    image: "/images/blog/oral-cancer.jpg",
    imageAlt: "Dentist examining dental X-ray films on a light box",
    intro: [
      "Chewing paan with supari (betel nut) and zarda (chewing tobacco) is woven into daily life across Bangladesh — offered at weddings, shared after meals, sold at every street corner. What is far less talked about: betel quid and smokeless tobacco are Group 1 carcinogens, and Bangladesh consistently ranks among the countries with the highest oral cancer burden in the world.",
      "As an oral & maxillofacial surgery practice, we see the consequences at every stage — from early white patches that are fully treatable, to advanced cancers that require major surgery. The difference between those two outcomes is usually just time.",
    ],
    sections: [
      {
        heading: "Why paan and supari are so harmful",
        paragraphs: [
          "Betel nut itself — even without tobacco — damages the cells lining the mouth and causes oral submucous fibrosis, a condition where the cheeks progressively stiffen until opening the mouth becomes difficult. It is potentially cancerous and largely irreversible.",
          "Add zarda or sadapata (tobacco leaf) and slaked lime (chun), and the chemical assault multiplies. The spot where the quid habitually rests — usually the cheek pouch or lower gum — is exactly where lesions most often develop.",
        ],
      },
      {
        heading: "Warning signs you must never ignore",
        list: [
          "A white or red patch anywhere in the mouth that doesn't heal within two weeks",
          "A mouth ulcer lasting more than two weeks, especially if painless",
          "Gradual difficulty opening the mouth or a burning sensation with spicy food",
          "A lump or thickening in the cheek, tongue, or neck",
          "Numbness of the lip or tongue, or unexplained loose teeth",
        ],
        paragraphs: [
          "Painless is not the same as harmless. Early oral cancers often don't hurt at all — which is why they get ignored until they are advanced.",
        ],
      },
      {
        heading: "Early detection changes everything",
        paragraphs: [
          "Caught early, oral cancer treatment is far simpler and survival rates are dramatically better. A screening takes your dentist two minutes during any routine check-up: a systematic look at your tongue, the floor of the mouth, cheeks, gums and palate.",
          "If you chew paan, supari or gutka — or smoke biri/cigarettes — make that screening a fixed part of your six-monthly dental visit, and ask your dentist to check specifically.",
        ],
      },
      {
        heading: "Quitting: hard, but your mouth recovers",
        paragraphs: [
          "The habit is social and chemical, so quitting is genuinely difficult — but risk starts falling as soon as you stop, and pre-cancerous changes can stabilise or regress. Replace the after-meal quid with plain mouth freshener (elachi, fennel), enlist family support, and if stiffness or patches have already appeared, get them examined before quitting alone reassures you.",
        ],
      },
    ],
    takeaway:
      "If you or someone in your family chews paan or uses tobacco, book an oral screening — it takes two minutes and it can save a life. Any mouth ulcer or patch lasting more than two weeks needs a professional opinion, full stop.",
  },
  {
    slug: "dental-implants-permanent-solution-missing-teeth",
    title: "Dental Implants: A Permanent Answer to Missing Teeth",
    excerpt:
      "A missing tooth is more than a gap in your smile — neighbouring teeth drift, bone shrinks, chewing weakens. Implants replace the root, not just the tooth.",
    category: "Restorative Dentistry",
    date: "2026-04-08",
    readTime: "6 min read",
    image: "/images/blog/implants.jpg",
    imageAlt: "Dental model showing an implant between natural teeth",
    intro: [
      "Losing a tooth — to decay, gum disease or an accident — sets off a chain reaction most people don't expect. The teeth beside the gap slowly tilt into it, the opposing tooth over-erupts, and the jawbone under the gap begins to shrink because it no longer receives chewing stimulation.",
      "A dental implant is the only replacement that addresses all of this, because it replaces the missing root itself.",
    ],
    sections: [
      {
        heading: "How an implant works",
        paragraphs: [
          "An implant is a small titanium screw placed into the jawbone where the root used to be. Over two to four months the bone fuses to the titanium surface — a process called osseointegration. A crown is then fixed on top, giving you a tooth that looks, feels and chews like your own.",
          "Titanium is completely biocompatible; it has been used in orthopaedic and dental surgery for decades.",
        ],
      },
      {
        heading: "Implant vs bridge vs removable denture",
        list: [
          "Implant: does not touch neighbouring teeth, preserves bone, lasts decades with good hygiene — highest upfront cost, best long-term value.",
          "Bridge: faster and cheaper initially, but requires grinding down two healthy neighbouring teeth to serve as supports, and the bone under the gap continues to shrink.",
          "Removable partial denture: lowest cost, but least comfortable, must be removed nightly, and accelerates bone loss over time.",
        ],
      },
      {
        heading: "Am I a candidate?",
        paragraphs: [
          "Most healthy adults are. What we assess first: the amount and quality of bone at the site (a CBCT 3D scan shows this precisely), gum health, and medical factors. Well-controlled diabetes is usually fine; uncontrolled diabetes and heavy smoking significantly raise failure risk and must be addressed first.",
          "If bone has already shrunk — common when a tooth has been missing for years — bone grafting can rebuild the site. This is routine for an oral & maxillofacial surgeon.",
        ],
      },
      {
        heading: "What the process looks like",
        list: [
          "Visit 1: examination, 3D scan, treatment plan and cost discussion",
          "Visit 2: implant placement — a minor surgical procedure under local anaesthesia, usually 30–60 minutes per implant",
          "Healing period: 2–4 months while bone fuses to the implant",
          "Final visits: impression and fitting of the permanent crown",
        ],
      },
      {
        heading: "Caring for an implant",
        paragraphs: [
          "Implants cannot decay, but the gum around them can get infected (peri-implantitis) just like around natural teeth. Daily brushing, cleaning between teeth, and six-monthly professional check-ups protect your investment for decades.",
        ],
      },
    ],
    takeaway:
      "The best time to plan a replacement is soon after losing the tooth, before bone shrinks. If you've been hiding a gap for years, it's still worth an assessment — grafting techniques can usually make an implant possible.",
  },
  {
    slug: "oral-hygiene-routine-family-bangladesh",
    title: "Brushing Right: A Daily Oral Hygiene Routine for the Whole Family",
    excerpt:
      "Most of us brush twice a day — and still get cavities. Technique, timing and what you do between brushings matter more than the toothpaste brand.",
    category: "Preventive Care",
    date: "2026-03-22",
    readTime: "5 min read",
    image: "/images/blog/hygiene.jpg",
    imageAlt: "Toothbrushes in a glass jar on a clean bathroom counter",
    intro: [
      "Ask anyone in Dhaka if they brush their teeth and the answer is yes. Ask how long, with what motion, and what they do after the evening meal — and the picture explains why cavities and bleeding gums remain so common.",
      "Good oral hygiene is a technique, not a product. Here is the routine we teach every family at MaxFace Dental Care.",
    ],
    sections: [
      {
        heading: "The twice-daily non-negotiables",
        list: [
          "Brush two full minutes, morning and — most importantly — last thing before bed. Nothing to eat or drink except water afterwards.",
          "Use a soft-bristled brush and a pea-sized amount of fluoride toothpaste. Hard bristles and aggressive scrubbing wear away enamel and gums.",
          "Angle the bristles 45° toward the gum line and use small circular strokes — not wide horizontal sawing.",
          "Spit out the foam, but don't rinse with lots of water — leaving a trace of fluoride on the teeth keeps protecting them.",
          "Clean between teeth once daily with floss or interdental brushes. The toothbrush physically cannot reach these surfaces — where most adult cavities start.",
        ],
      },
      {
        heading: "The habits that quietly cause decay",
        paragraphs: [
          "It isn't only how much sugar you eat — it's how often. Every sip of sweet cha, every biscuit, every sip of a soft drink restarts a 30-minute acid attack on your enamel. Six small snacks do far more damage than one dessert eaten with a meal.",
        ],
        list: [
          "Sweet milk tea sipped across the whole afternoon — the classic office habit",
          "Biscuits, chanachur and cake between meals",
          "Sugary drinks and juices, especially sipped slowly",
          "Falling asleep without brushing after a late dinner or dawat",
        ],
      },
      {
        heading: "Children: start earlier than you think",
        paragraphs: [
          "Begin brushing as soon as the first baby tooth appears, using a rice-grain smear of fluoride toothpaste (pea-sized from age three). A parent should brush or supervise until about age eight — children simply don't have the dexterity before then.",
          "Never put a baby to bed with a bottle of milk or sweetened liquid; it causes the rapid 'bottle caries' we so often see in toddlers. And baby teeth matter: they hold space for permanent teeth and infections in them hurt just as much.",
        ],
      },
      {
        heading: "What about miswak, mouthwash and whitening pastes?",
        paragraphs: [
          "Miswak used properly has genuine cleaning benefit, but it cannot reach between teeth — pair it with, don't replace, a fluoride routine. Mouthwash is an optional extra, never a substitute for brushing. Aggressively abrasive 'whitening' pastes can wear enamel; if you want a brighter smile, ask about professional options instead.",
        ],
      },
    ],
    takeaway:
      "Two minutes, twice a day, with the right technique — plus cleaning between teeth and limiting how often sugar touches your teeth. That simple routine prevents the majority of dental disease we treat.",
  },
  {
    slug: "bleeding-gums-diabetes-gum-disease",
    title: "Bleeding Gums & Diabetes: A Two-Way Street You Should Know About",
    excerpt:
      "Bangladesh has millions living with diabetes — and gum disease makes blood sugar harder to control, while high sugar makes gums worse. Here's how to break the loop.",
    category: "Gum Care",
    date: "2026-03-05",
    readTime: "6 min read",
    image: "/images/blog/gum-care.jpg",
    imageAlt: "Dentist holding periodontal examination instruments",
    intro: [
      "If your gums bleed when you brush, that is not a sign you brushed 'too hard' — it is the earliest sign of gum disease. And if you or a family member has diabetes, that bleeding deserves double attention, because the two conditions feed each other.",
      "With diabetes now affecting a huge share of adults in Bangladesh, this connection is one of the most important — and least discussed — topics in our chambers.",
    ],
    sections: [
      {
        heading: "From bleeding gums to loose teeth: how gum disease progresses",
        paragraphs: [
          "It starts with plaque — the soft white film of bacteria that forms on teeth daily. Left along the gum line, it hardens into tartar (calculus), which brushing can no longer remove. The gums respond with inflammation: redness, swelling, bleeding. This stage — gingivitis — is fully reversible.",
          "Untreated, the inflammation spreads deeper and starts dissolving the bone that holds your teeth. This is periodontitis. Gums recede, teeth loosen and drift, and eventually teeth are lost — it remains a leading cause of tooth loss in adults, often with very little pain along the way.",
        ],
      },
      {
        heading: "The diabetes connection, in both directions",
        list: [
          "High blood sugar weakens the body's defence against gum bacteria and slows healing — so gum disease starts easier and progresses faster in diabetics.",
          "In the other direction, infected gums pour inflammatory chemicals into the bloodstream, which increases insulin resistance — making blood sugar harder to control.",
          "Studies show treating gum disease can measurably improve HbA1c. Your dentist is genuinely part of your diabetes care team.",
        ],
      },
      {
        heading: "Scaling: what it is and why it doesn't 'loosen' teeth",
        paragraphs: [
          "Professional cleaning (scaling) removes the hardened tartar with an ultrasonic instrument — the only way to remove it once formed. A persistent myth in Bangladesh says scaling makes teeth loose or creates gaps. The truth: teeth feel different afterwards because the cement-like tartar that was splinting them is gone, and the gaps were always there, hidden under swollen gums and deposits.",
          "For most adults a scaling every six to twelve months is enough; established periodontitis needs deeper cleaning and closer follow-up.",
        ],
      },
      {
        heading: "Your action plan",
        list: [
          "Bleeding gums for more than a week of proper brushing and flossing → book a dental visit",
          "Diagnosed with diabetes → tell your dentist, and have gum check-ups at least twice a year",
          "Keep blood sugar controlled — your gums will respond visibly",
          "Never skip the night-time brush, and clean between teeth daily",
        ],
      },
    ],
    takeaway:
      "Bleeding gums are a message, not a nuisance. Treat them early — especially if diabetes runs in your family — and you protect both your teeth and your overall health.",
  },
  {
    slug: "choosing-dental-clinic-dhaka-first-visit",
    title: "How to Choose a Good Dental Clinic in Dhaka — and What to Expect on Your First Visit",
    excerpt:
      "From BMDC registration to sterilisation practices, here's a practical checklist for choosing dental care in Bangladesh — plus what a first appointment involves.",
    category: "Patient Guide",
    date: "2026-02-02",
    readTime: "6 min read",
    image: "/images/blog/clinic-dhaka.jpg",
    imageAlt: "Clean, modern dental clinic treatment room",
    intro: [
      "Dental chambers in Dhaka range from internationally equipped clinics to a chair behind a pharmacy counter. For a treatment that involves your health, your face and often a real financial commitment, knowing how to tell the difference matters.",
      "Here is the checklist we would give our own family members — followed by a walkthrough of what a proper first visit looks like, for anyone who feels nervous about going.",
    ],
    sections: [
      {
        heading: "The non-negotiables",
        list: [
          "A BMDC-registered dentist (BDS degree) — ask, or check the BMDC online register. For surgery, implants or jaw problems, look for postgraduate qualifications such as MS/FCPS in the relevant specialty (e.g., Oral & Maxillofacial Surgery).",
          "Visible sterilisation practice: instruments opened from sealed autoclave pouches in front of you, fresh gloves for every patient, disinfected chair and surfaces.",
          "X-ray facilities in-house or nearby — diagnosis without imaging is guesswork for anything beyond a simple check-up.",
          "A written or clearly stated treatment plan with costs before treatment starts — not after.",
        ],
      },
      {
        heading: "Good signs and warning signs",
        paragraphs: [
          "Good signs: the dentist examines thoroughly before quoting anything, explains alternatives (including the cheaper one), doesn't pressure you, and welcomes questions. Reviews from real patients — on Google, not just Facebook likes — tell you a lot.",
          "Warning signs: prices that seem impossibly cheap (sterilisation and quality materials have real costs), 'package deals' pushed before an examination, reused gloves, and anyone offering to start a root canal or extraction within minutes of you sitting down without an X-ray.",
        ],
      },
      {
        heading: "What happens at a first visit",
        list: [
          "History: your complaint, medical conditions (tell your dentist about diabetes, blood pressure, blood thinners, pregnancy — it changes treatment planning), and medications",
          "Examination: every tooth, your gums, bite, jaw joints and the soft tissues of your mouth",
          "X-rays if needed — a small periapical film or a full-mouth OPG",
          "Discussion: what was found, your options, what each costs, and what order to do things in",
          "Usually a cleaning or the most urgent treatment can begin the same day — nothing happens without your agreement",
        ],
      },
      {
        heading: "Nervous? Say so.",
        paragraphs: [
          "Dental anxiety is extremely common and nothing to be embarrassed about. Tell the dentist at the start — a good clinician will explain each step before doing it, agree a 'raise your hand to pause' signal, and never rush you. The first visit is an examination and a conversation; you stay in control throughout.",
        ],
      },
    ],
    takeaway:
      "Choose the clinic the way you'd choose a surgeon, not the way you'd choose a salon: qualifications, sterilisation, honest diagnosis. A good first visit should leave you informed, not pressured.",
  },
  {
    slug: "teeth-whitening-dhaka-safe-vs-risky",
    title: "Teeth Whitening in Dhaka: Safe Options vs Risky Shortcuts",
    excerpt:
      "Charcoal powder, lemon-and-salt, roadside 'instant whitening' — Bangladesh is full of shortcuts that damage enamel. Here's what actually whitens teeth safely.",
    category: "Cosmetic Dentistry",
    date: "2026-07-12",
    readTime: "5 min read",
    image: "/images/blog/whitening.jpg",
    imageAlt: "Close-up of a bright, healthy smile after professional whitening",
    intro: [
      "Everyone wants a brighter smile for a wedding, a graduation photo, or simply confidence at work. In Dhaka you will find whitening offers everywhere — from charcoal toothpastes in the supermarket to 'instant whitening' at beauty parlours. Most of them share one problem: they either do nothing, or they whiten by scraping away your enamel.",
      "Enamel does not grow back. Before you try anything on your teeth, it is worth understanding how whitening actually works.",
    ],
    sections: [
      {
        heading: "How real whitening works",
        paragraphs: [
          "Professional whitening uses carbamide peroxide or hydrogen peroxide gel, which penetrates the enamel and breaks down the stain molecules inside the tooth. Decades of clinical studies — summarised in American Dental Association guidance — show that dentist-supervised peroxide whitening is both effective and safe for enamel when used correctly.",
          "That supervision matters: the dentist first confirms your teeth and gums are healthy (whitening over an untreated cavity or leaking filling is painful), protects the gums, and chooses a concentration appropriate for your teeth.",
        ],
      },
      {
        heading: "The shortcuts that damage teeth",
        list: [
          "Lemon, vinegar or any acid + salt: the acid softens enamel and the salt scrubs it off. Teeth look whiter briefly, then become yellower as the darker dentine underneath shows through — permanently.",
          "Charcoal and 'whitening' powders: abrasive scrubbing removes surface stain along with enamel. Studies have found no evidence charcoal whitens safely.",
          "Roadside or parlour 'instant whitening' with unknown chemicals and no gum protection: chemical burns of the gums are common.",
          "Overusing whitening strips bought online without a check-up first — painful if you have hidden decay or receded gums.",
        ],
      },
      {
        heading: "What we recommend at MaxFace",
        paragraphs: [
          "Start with a scaling and polishing — for many patients in Bangladesh, removing years of tea, paan and tobacco surface stain already brightens the smile dramatically at a fraction of the cost of whitening.",
          "If you want to go further, in-chamber professional whitening or a custom take-home tray gives a controlled, lasting result. For teeth darkened from the inside (after a root canal, for example), options like internal bleaching or veneers work better — a quick consultation will tell you which category you are in.",
        ],
      },
    ],
    takeaway:
      "Whitening is safe when a dentist confirms your mouth is healthy and uses the right materials — and damaging when it comes from acid, abrasives or unknown chemicals. Book a consultation before you spend on any whitening product; often a simple professional clean is all your smile needs.",
  },
  {
    slug: "milk-teeth-matter-child-dental-care-bangladesh",
    title: "Milk Teeth Matter: Why Your Child's First Teeth Deserve Real Care",
    excerpt:
      "'They'll fall out anyway' is the most expensive sentence in children's dentistry. Decayed milk teeth cause pain, infection and crooked permanent teeth.",
    category: "Paediatric Dentistry",
    date: "2026-07-05",
    readTime: "6 min read",
    image: "/images/blog/milk-teeth.jpg",
    imageAlt: "Smiling Bangladeshi child showing his milk teeth",
    intro: [
      "Ask any parent in Bangladesh about their child's দুধ দাঁত (milk teeth) and you will often hear the same thing: they will fall out anyway, so why treat them? It sounds logical — and it is wrong in almost every way that matters.",
      "The Global Burden of Disease study estimates that untreated decay in milk teeth affects over 500 million children worldwide, making it one of the most common chronic childhood conditions — more common than asthma. Bangladeshi children, raised on sweet biscuits, chocolates and sugary drinks, are firmly part of that statistic.",
    ],
    sections: [
      {
        heading: "What milk teeth actually do",
        list: [
          "They hold space for permanent teeth. Lose a milk tooth too early and the neighbours drift into the gap — the adult tooth then erupts crooked or gets stuck.",
          "They chew. A child with hurting teeth avoids proper food, and nutrition suffers during the most important growth years.",
          "They shape speech. Missing front teeth at age three or four affects how sounds are learned.",
          "Infection in a milk tooth can damage the permanent tooth bud developing right underneath it.",
        ],
      },
      {
        heading: "The Bangladeshi pattern we see every week",
        paragraphs: [
          "A child is given sweets or a bottle of sweet milk at bedtime. Small brown spots appear on the upper front teeth — early childhood caries. Nobody worries, because 'they are just milk teeth'. A year later the child is up at night with pain, cheeks swollen, and needs a pulpectomy (a child's root canal) or an extraction under a frightened child's tears — all of it preventable.",
          "Prevention is genuinely simple: brush twice daily with a rice-grain (under 3) or pea-sized (3+) amount of fluoride toothpaste, no bottle in bed, sweets with meals rather than grazing all day, and a first dental visit by the first birthday.",
        ],
      },
      {
        heading: "What a children's dental visit looks like at MaxFace",
        paragraphs: [
          "Early visits are short and friendly — a ride in the chair, counting teeth, a gentle polish. This builds a child who is comfortable at the dentist for life, instead of one whose first visit is an emergency in pain.",
          "For cavity-prone children we apply fissure sealants and fluoride varnish — quick, painless, evidence-backed protection. And when treatment is needed, paediatric techniques and patience make it a calm experience, not a traumatic one.",
        ],
      },
    ],
    takeaway:
      "Milk teeth guide nutrition, speech and the position of adult teeth — and they can hurt just as much as any tooth. Bring your child for a first check-up by age one, and never wait for a child to complain of pain. Book a gentle first visit today.",
  },
  {
    slug: "infant-tongue-tie-breastfeeding-bangladesh",
    title: "Tongue-Tie in Babies: The Hidden Reason Breastfeeding Hurts",
    excerpt:
      "When a baby can't latch, feeds for hours, or the mother is in pain — a short band of tissue under the tongue is often the cause. A minutes-long procedure can change everything.",
    category: "Paediatric Dentistry",
    date: "2026-06-20",
    readTime: "5 min read",
    image: "/images/blog/tongue-tie.jpg",
    imageAlt: "Bengali mother holding her infant close",
    intro: [
      "Some babies struggle at the breast from day one: shallow latch, clicking sounds, endless feeds that leave the baby unsatisfied and the mother with cracked, painful nipples. In Bangladesh the advice usually stops at 'try a different position' or 'switch to formula'. But in many of these babies, the real problem is anatomical — and fixable.",
      "Ankyloglossia, or tongue-tie, is a short, tight band of tissue (the lingual frenulum) tethering the tongue to the floor of the mouth. It restricts the tongue movements a baby needs to latch and suck effectively.",
    ],
    sections: [
      {
        heading: "Signs a baby may be tongue-tied",
        list: [
          "Shallow latch that keeps slipping off; clicking sounds while feeding",
          "Very long or constant feeds with poor weight gain",
          "Severe maternal nipple pain, cracks or repeated blocked ducts",
          "The tongue can't lift or poke out past the lower gum; its tip may look notched or heart-shaped",
          "In older children: difficulty with certain speech sounds or licking food from the lips",
        ],
      },
      {
        heading: "What the evidence says",
        paragraphs: [
          "A Cochrane systematic review of randomised trials found that releasing a significant tongue-tie (frenotomy) reduces maternal nipple pain and can improve breastfeeding effectiveness. International guidance is consistent: when a tongue-tie is genuinely restricting feeding, release is a safe and simple treatment.",
          "The procedure itself takes minutes. In young infants it is done with precision instruments, minimal or no anaesthesia, a drop or two of blood, and the baby can breastfeed immediately afterwards — which is itself part of the healing.",
        ],
      },
      {
        heading: "Why see an oral & maxillofacial surgeon",
        paragraphs: [
          "Not every visible frenulum needs cutting — over-diagnosis is real, and a proper assessment looks at function, not just appearance. As an oral & maxillofacial surgeon, Dr. Yoshita assesses whether the tie truly restricts movement, performs the release when indicated, and shows parents the simple after-care that prevents reattachment.",
          "If your baby's feeding struggles have no explanation, a ten-minute examination at our Malibagh chamber can rule tongue-tie in or out.",
        ],
      },
    ],
    takeaway:
      "Painful, ineffective breastfeeding is not something mothers should simply endure — tongue-tie is a common, fixable cause. If the signs sound familiar, book an assessment; the procedure, when needed, takes minutes and helps immediately.",
  },
  {
    slug: "smoking-gul-zarda-gum-disease-bangladesh",
    title: "Smoking, Gul & Zarda: What Tobacco Really Does Inside Your Mouth",
    excerpt:
      "Over a third of Bangladeshi adults use tobacco — and dentists see the damage first: hidden gum disease, stained teeth, failing implants and pre-cancerous patches.",
    category: "Oral Health",
    date: "2026-06-08",
    readTime: "6 min read",
    image: "/images/blog/tobacco.jpg",
    imageAlt: "Man smoking a cigarette",
    intro: [
      "The Global Adult Tobacco Survey (GATS) for Bangladesh found that more than one in three adults — tens of millions of people — use tobacco in some form: cigarettes and biri, but also the smokeless kinds our region is famous for: zarda in paan, gul rubbed on the gums, sadapata leaf.",
      "Lung damage gets the headlines. But a dentist can usually tell a tobacco user within seconds of looking in the mouth — and the earliest, most treatable warnings of serious disease appear there first.",
    ],
    sections: [
      {
        heading: "The damage you can't feel happening",
        paragraphs: [
          "Nicotine shrinks the blood vessels in your gums. That does two dangerous things at once: it starves the gums of the blood supply they need to fight infection, and it hides the main warning sign — bleeding. Research consistently shows smokers have roughly two to three times the risk of serious gum disease, yet their gums often look deceptively 'calm' while bone quietly disappears around the teeth.",
          "This is why heavy smokers can go from 'my gums never bleed' to loose teeth without ever noticing a problem in between. Tobacco users also heal slower after extractions, get painful dry sockets more often, and have significantly higher failure rates with dental implants.",
        ],
      },
      {
        heading: "Gul and zarda: the mouth pays directly",
        paragraphs: [
          "Smokeless tobacco sits against the gum and cheek for hours, delivering carcinogens directly to the tissue. White or red patches (leukoplakia and erythroplakia), a burning sensation, and progressive stiffening of the mouth are all warning signs — and Bangladesh sits in the world's highest-risk region for oral cancer largely because of these habits.",
          "Any white or red patch, non-healing ulcer, or lump lasting more than two weeks needs a professional examination — early oral cancer is very treatable; late oral cancer is devastating.",
        ],
      },
      {
        heading: "What your dentist can do",
        list: [
          "Screen the entire mouth for pre-cancerous change at every check-up — it takes two minutes",
          "Treat the gum disease tobacco has been hiding, with deep cleaning and maintenance",
          "Remove years of tar and stain with scaling and polishing — a visible fresh start that helps many patients commit to quitting",
          "Perform a biopsy of any suspicious patch — a small diagnostic procedure done in the chamber",
        ],
      },
    ],
    takeaway:
      "Tobacco hides its own evidence — gums that don't bleed can still be losing bone, and painless patches can be pre-cancerous. If you use cigarettes, gul or zarda in any amount, a twice-yearly oral screening is not optional. Book yours this week; it takes minutes and can save your life.",
  },
  {
    slug: "sugar-cha-soft-drinks-cavities-bangladesh",
    title: "Sweet Cha, Soft Drinks & Biscuits: How Bangladesh's Sugar Habit Feeds Cavities",
    excerpt:
      "It's not how much sugar you eat — it's how many times a day your teeth are attacked. The WHO limit is about six teaspoons; one cup of roadside cha can carry three.",
    category: "Preventive Care",
    date: "2026-05-25",
    readTime: "5 min read",
    image: "/images/blog/sugar-cha.jpg",
    imageAlt: "Tea stall in Bangladesh, where sweet cha is served all day",
    intro: [
      "Count an ordinary Dhaka day: sweet milk cha at breakfast, another cup mid-morning with biscuits, cola with lunch, cha again in the afternoon, something sweet after dinner. None of these feels like 'eating a lot of sugar' — and that is exactly the problem.",
      "Every time sugar enters your mouth, the bacteria in dental plaque convert it to acid, and for the next 20–30 minutes that acid dissolves minerals out of your enamel. Saliva repairs the damage — but only if you give it time. Sip and snack all day, and your teeth spend most of the day dissolving.",
    ],
    sections: [
      {
        heading: "The numbers worth knowing",
        list: [
          "The World Health Organization recommends keeping free sugars under 10% of daily energy — and under 5% (about 25 g, or six teaspoons) for real dental benefit.",
          "One cup of sweet condensed-milk cha can contain 2–3 teaspoons of sugar. Four cups a day and you've hit the limit before eating anything.",
          "A 250 ml glass of a soft drink carries roughly 26 g of sugar — a full day's ideal allowance in one glass.",
          "Tooth decay remains the single most common disease on earth (Global Burden of Disease study) — and it is almost entirely preventable.",
        ],
      },
      {
        heading: "It's the frequency, not just the amount",
        paragraphs: [
          "Ten sweets eaten at once cause one acid attack. The same ten sweets spread across the day cause ten separate attacks — far worse for your teeth even though the sugar total is identical. The single most effective change is not giving up sugar entirely; it is confining it to meal times and keeping the hours in between sugar-free.",
          "Practical swaps that work in a Bangladeshi routine: take cha with less or no sugar (taste adapts within two weeks), keep water or unsweetened cha between meals, finish meals with fruit rather than dessert biscuits, and never let children sip juice or sweet milk over long periods — especially at bedtime.",
        ],
      },
      {
        heading: "Defend the enamel you have",
        paragraphs: [
          "Brush twice daily with fluoride toothpaste — fluoride rebuilds the minerals acid removes — and brush before bed without fail, because saliva flow drops at night and leaves teeth undefended. A dental check-up twice a year catches the small, cheap-to-fix cavities that an all-day sugar habit creates before they become root canals.",
        ],
      },
    ],
    takeaway:
      "You don't need a sugar-free life — you need sugar-free hours. Keep sweets and sweet cha to mealtimes, brush with fluoride before bed, and let a check-up catch what slips through. If it's been more than six months since your last one, book it now.",
  },
  {
    slug: "jaw-pain-clicking-tmj-disorder-treatment",
    title: "Jaw Pain, Clicking & Locking: Understanding TMJ Disorder",
    excerpt:
      "A clicking jaw, morning headaches, pain while chewing — TMJ problems are common, mostly treatable without surgery, and widely misdiagnosed.",
    category: "TMJ & Jaw Care",
    date: "2026-05-10",
    readTime: "6 min read",
    image: "/images/blog/tmj.jpg",
    imageAlt: "Woman pressing a compress to her painful jaw",
    intro: [
      "The temporomandibular joint (TMJ) — just in front of each ear — is the most-used joint in your body. It moves every time you talk, chew, yawn or swallow. When it is unhappy, life becomes miserable in ways people rarely connect to the jaw: ear pain with a healthy ear, morning headaches, a click with every meal, or a jaw that suddenly won't open fully.",
      "Studies estimate that a significant share of adults — the U.S. National Institute of Dental and Craniofacial Research cites roughly 5–12% — experience TMJ-related disorders, with women affected more often than men. In our Dhaka practice, stress-related cases have grown visibly.",
    ],
    sections: [
      {
        heading: "Common causes",
        list: [
          "Bruxism — clenching or grinding your teeth, usually at night, often stress-driven. Most patients have no idea they do it; their partners do.",
          "A displaced cushioning disc inside the joint — the usual source of clicking and locking",
          "An uneven bite from missing back teeth, forcing the joint to work at a bad angle",
          "Arthritis of the joint, or old trauma to the jaw or chin",
          "Habits: constant gum chewing, nail biting, cradling a phone with the jaw",
        ],
      },
      {
        heading: "The good news: surgery is rarely needed",
        paragraphs: [
          "International consensus is clear that TMJ disorders should almost always be managed conservatively first — and most patients get better this way. Treatment typically combines a custom night guard (occlusal splint) to protect against grinding, jaw exercises and physiotherapy, a short course of soft diet and anti-inflammatories during flare-ups, stress management, and correcting bite problems such as replacing missing back teeth.",
          "As an oral & maxillofacial surgeon, Dr. Yoshita treats the full spectrum — which also means she can tell you honestly when your case is a simple muscle problem and when it genuinely needs advanced care. Persistent locking, worsening pain, or a changing bite deserve proper imaging and specialist assessment.",
        ],
      },
      {
        heading: "What you can do today",
        list: [
          "Notice daytime clenching: teeth should only touch when chewing — lips together, teeth apart is the resting position",
          "Soft diet during pain flares; cut food small, avoid very chewy items",
          "Warm compress on the joint, 10–15 minutes, twice daily",
          "Avoid extreme yawning and jaw-stretching party tricks",
          "If you wake with sore jaws or headaches, ask about a night guard — it protects both the joint and your tooth enamel",
        ],
      },
    ],
    takeaway:
      "A clicking, aching jaw is a medical problem with mostly simple solutions — not something to live with. If jaw pain, morning headaches or locking sound familiar, book a TMJ assessment with a specialist who treats the joint every week.",
  },
  {
    slug: "sensitive-teeth-cold-water-causes-relief",
    title: "Why Does Cold Water Make My Teeth Hurt? Sensitivity, Explained",
    excerpt:
      "That electric jolt from cold water or ice cream has a specific cause — exposed dentine — and a ladder of fixes that starts with the right toothpaste.",
    category: "General Dentistry",
    date: "2026-04-22",
    readTime: "5 min read",
    image: "/images/blog/sensitive-teeth.jpg",
    imageAlt: "Woman drinking a glass of cold water",
    intro: [
      "A sip of cold water, a spoon of ice cream, sometimes even a breath of winter air — and a sharp electric jolt shoots through a tooth. Dentine hypersensitivity is one of the most common complaints we hear in the chamber, and surveys in the dental literature suggest between one in ten and one in three adults live with it.",
      "The mechanism is simple: your enamel (or the gum that covers the root) has worn away somewhere, exposing dentine — a layer full of microscopic fluid-filled tubes that run straight to the nerve. Cold, sweet or acid makes that fluid move, and the nerve fires.",
    ],
    sections: [
      {
        heading: "How the protective layer gets lost",
        list: [
          "Brushing too hard with a stiff brush — extremely common in Bangladesh, where scrubbing harder is mistaken for cleaning better. It wears grooves in the teeth and pushes gums back off the roots.",
          "Acidic diet: soft drinks, lemon water, achar — frequent acid softens and thins enamel",
          "Gum disease and gum recession exposing root surfaces",
          "Night grinding (bruxism) flexing and chipping enamel at the gum line",
          "A cracked tooth or leaking old filling — this one masquerades as 'sensitivity' but needs actual treatment",
        ],
      },
      {
        heading: "The ladder of fixes",
        paragraphs: [
          "Start with desensitising toothpaste (potassium nitrate, stannous fluoride or similar — several brands are available in Bangladeshi pharmacies). Used twice daily for two to four weeks, these calm the nerve response or plug the exposed tubes; clinical trials consistently show meaningful relief. Switch to a soft brush and gentle circular strokes, and don't rinse the paste away after brushing — spit, don't rinse.",
          "If that isn't enough, in-chamber treatments work at the next level: fluoride varnish or desensitising agents painted onto the sensitive spots, a small tooth-coloured filling over exposed root grooves, or a night guard if grinding is the driver.",
        ],
      },
      {
        heading: "When sensitivity is a warning sign",
        paragraphs: [
          "Sensitivity that lingers for more than a few seconds after the trigger is removed, wakes you at night, or is localised to one tooth when biting is a different story — that pattern suggests deep decay, a crack, or a dying nerve, and it will not improve with toothpaste. Getting it examined early is the difference between a filling and a root canal.",
        ],
      },
    ],
    takeaway:
      "Short, sharp cold sensitivity is usually exposed dentine and responds to desensitising toothpaste and gentler brushing within weeks. Pain that lingers, throbs or focuses on one tooth is a warning — book an examination before a small problem becomes a big one.",
  },
  {
    slug: "pregnancy-oral-health-safe-dental-care",
    title: "Pregnancy & Your Teeth: Safe Dental Care for Expecting Mothers",
    excerpt:
      "Bleeding gums in pregnancy are common — and ignoring them is the real risk. What's safe, what's urgent, and why 'no dentist until delivery' is outdated advice.",
    category: "Women's Oral Health",
    date: "2026-04-05",
    readTime: "6 min read",
    image: "/images/blog/pregnancy.jpg",
    imageAlt: "Expecting mother standing outdoors",
    intro: [
      "In Bangladesh, many pregnant women are told to avoid the dentist entirely until after delivery — by family, and sometimes even by health workers. The result is nine months of untreated pain, spreading infection and bleeding gums, at exactly the time a woman's health matters most.",
      "Modern guidance from obstetric and dental bodies worldwide is the opposite: dental care is safe throughout pregnancy, and treating dental infection during pregnancy protects both mother and baby.",
    ],
    sections: [
      {
        heading: "Why gums change during pregnancy",
        paragraphs: [
          "Pregnancy hormones exaggerate the gums' response to plaque. The result — swollen, tender gums that bleed on brushing — is so common it has a name: pregnancy gingivitis, affecting well over half of expecting mothers according to CDC figures. Some women develop small benign gum lumps ('pregnancy epulis') that usually shrink after delivery.",
          "Bleeding gums are not something to wait out. Research has repeatedly found associations between serious gum disease and pregnancy complications such as preterm birth and low birth weight. While scientists still debate cause and effect, no one debates that treating gum disease in pregnancy is safe — so there is no reason to leave it.",
        ],
      },
      {
        heading: "What's safe, and when",
        list: [
          "Check-ups, cleanings and fillings: safe throughout pregnancy; the second trimester (months 4–6) is the most comfortable window",
          "Local anaesthesia (lidocaine): safe in normal doses — pregnant patients do not need to endure painful treatment",
          "Dental X-rays: with a lead apron, the dose to the baby is negligible; necessary X-rays should not be refused when infection is suspected",
          "Dental infection or swelling: treat urgently in ANY trimester — an untreated abscess is far more dangerous to a pregnancy than its treatment",
          "Purely cosmetic work (whitening, veneers): simply postpone until after delivery",
        ],
      },
      {
        heading: "A simple routine for nine months",
        paragraphs: [
          "Brush twice daily with fluoride toothpaste and clean between teeth; if morning sickness strikes, rinse with water or fluoride mouthwash after vomiting and wait 30 minutes before brushing, so you're not scrubbing acid-softened enamel. Snack smart — pregnancy grazing plus relaxed brushing is how many mothers gain two new cavities along with the baby.",
          "Tell us you are pregnant (and how far along) when you book — we plan positioning, timing and medications accordingly, and coordinate with your obstetrician when needed.",
        ],
      },
    ],
    takeaway:
      "Pregnancy is a reason to see your dentist, not to avoid one. Bleeding gums, pain or swelling during pregnancy deserve prompt, safe treatment — book a pregnancy-safe dental check-up and let us know how far along you are.",
  },
  {
    slug: "bad-breath-halitosis-causes-treatment",
    title: "Bad Breath (Halitosis): Real Causes and Fixes That Last",
    excerpt:
      "Mouthwash and supari only mask it. Around 90% of bad breath starts inside the mouth — which means your dentist can usually cure it, not just cover it.",
    category: "General Dentistry",
    date: "2026-03-18",
    readTime: "5 min read",
    image: "/images/blog/bad-breath.jpg",
    imageAlt: "Fresh mint leaves — the classic cover-up for bad breath",
    intro: [
      "Bad breath quietly damages careers, marriages and confidence — and most sufferers attack it the wrong way: mints, sprays, paan and supari after meals, mouthwash before going out. These mask the smell for minutes and change nothing.",
      "Studies of halitosis consistently find that in the vast majority of cases — often cited around 85–90% — the source is inside the mouth itself: bacteria breaking down food debris and dead cells into volatile sulphur compounds, the rotten-egg gases you can smell.",
    ],
    sections: [
      {
        heading: "Where the smell actually comes from",
        list: [
          "The back of the tongue — the single biggest source. Its rough surface holds a coating of bacteria and debris most people never clean.",
          "Gum disease — deep pockets around teeth are oxygen-poor incubators for the smelliest bacteria. Persistent bad breath plus bleeding gums almost always means periodontal disease.",
          "Food trapped around crooked teeth, under old bridges and inside deep cavities",
          "Dry mouth — saliva is the mouth's rinse cycle; less saliva (mouth breathing, some medicines, fasting hours) means more smell",
          "Less often: sinus and tonsil problems, acid reflux, uncontrolled diabetes — which is why breath that survives perfect oral care needs a medical look",
        ],
      },
      {
        heading: "The fix, step by step",
        paragraphs: [
          "Clean the tongue daily — a tongue scraper (available in any Dhaka pharmacy) or your brush, working as far back as comfortable. This single habit noticeably improves most cases within days.",
          "Then remove the reservoirs: professional scaling to clear plaque and tartar, treatment of any gum pockets, filling of open cavities, and cleaning under bridges. Combined with twice-daily brushing, cleaning between the teeth, and drinking water through the day, this treats the cause instead of renting a cover-up.",
          "Skip the supari habit — it doesn't clean anything, and areca nut carries its own serious cancer risk. Sugar-free gum after meals is a safer saliva-booster.",
        ],
      },
      {
        heading: "The test most people never do",
        paragraphs: [
          "You cannot reliably smell your own breath — the nose adapts. Lick the inside of your wrist, let it dry ten seconds, and smell; or simply ask us at your next check-up. We can identify the source in one examination, and telling a dentist about bad breath is about as embarrassing as telling a mechanic about a noise. We hear it every day, and it's fixable.",
        ],
      },
    ],
    takeaway:
      "Lasting fresh breath comes from removing the sources — tongue coating, gum pockets, trapped food, dry mouth — not masking the smell. If daily tongue cleaning and good brushing haven't fixed it in two weeks, book a check-up; the cause is almost always findable and treatable.",
  },
  {
    slug: "dental-xray-safety-digital-radiology",
    title: "Are Dental X-Rays Safe? What Digital Radiology Changed",
    excerpt:
      "A modern digital dental X-ray delivers less radiation than a day of ordinary life in Dhaka — and skipping a needed X-ray is the genuinely risky choice.",
    category: "Diagnostics",
    date: "2026-03-02",
    readTime: "5 min read",
    image: "/images/blog/xray.jpg",
    imageAlt: "Dental X-ray image showing teeth and jawbone",
    intro: [
      "Every week a patient asks us, politely and sensibly: 'Doctor, is the X-ray really necessary? Isn't radiation harmful?' It is a fair question — and the honest numbers surprise almost everyone who asks.",
      "You are exposed to natural background radiation every day of your life — from the sun, the ground, even the food you eat. A single modern intraoral dental X-ray delivers a dose comparable to less than one ordinary day of that background exposure.",
    ],
    sections: [
      {
        heading: "The numbers in perspective",
        list: [
          "A small intraoral (bitewing/periapical) X-ray: roughly 0.005 millisieverts — a fraction of one day's natural background radiation",
          "A panoramic OPG (the full-mouth sweep): still far less than a single flight from Dhaka to London exposes you to as a passenger",
          "Digital sensors — which we use at MaxFace — need dramatically less radiation than old photographic film; reductions of up to 70–80% are widely reported in the radiology literature",
          "Modern units focus a narrow beam at the jaw only, and a lead apron shields the rest of the body when indicated",
        ],
      },
      {
        heading: "What an X-ray sees that eyes cannot",
        paragraphs: [
          "More than half of every tooth is invisible to direct examination — hidden under gums, bone, or pressed against its neighbours. Decay between teeth, infection at a root tip, bone loss from gum disease, a cracked root, an impacted wisdom tooth's position against the nerve canal, cysts in the jaw: all of these are X-ray diagnoses.",
          "This is why 'no X-ray, just start treatment' is a warning sign at any clinic. Extracting a wisdom tooth without knowing its root shape, or doing a root canal without seeing the root anatomy, is guesswork performed inside your head.",
        ],
      },
      {
        heading: "Our approach at MaxFace",
        paragraphs: [
          "X-rays follow the international ALARA principle — As Low As Reasonably Achievable. We image when the picture will change the diagnosis or the treatment, never as routine revenue, and we explain what we see on the screen so you understand your own mouth. Tell us if you are pregnant; we postpone non-urgent imaging and shield appropriately when imaging is truly needed.",
          "Digital films are stored with your record, so follow-up visits can compare healing over time — and you can take your images with you at any time. They are yours.",
        ],
      },
    ],
    takeaway:
      "A justified digital dental X-ray carries a vanishingly small dose — and finds the problems that cause real harm when missed. If a tooth has been aching and you've been avoiding the clinic out of X-ray fear, book the check-up; the examination is the safe choice.",
  },
  {
    slug: "toothache-emergency-solution-bangla",
    title: "দাঁতে ব্যথা হলে ঘরে বসে কী করবেন, কখন ডাক্তারের কাছে যাবেন",
    excerpt:
      "মাঝরাতে দাঁতে তীব্র ব্যথা? আতঙ্কিত হবেন না। ঘরোয়া প্রাথমিক ব্যবস্থা, কোন ওষুধ খাবেন না, আর কোন লক্ষণ দেখলে দেরি না করে চেম্বারে যাবেন — সবকিছু সহজ ভাষায়।",
    category: "বাংলা",
    date: "2026-07-13",
    readTime: "৫ মিনিট পড়া",
    image: "/images/blog/tmj.jpg",
    imageAlt: "দাঁতের ব্যথায় গালে হাত দিয়ে থাকা একজন রোগী",
    lang: "bn",
    intro: [
      "দাঁতের ব্যথা এমন এক কষ্ট, যা না হলে বোঝা যায় না। খাওয়া যায় না, ঘুমানো যায় না, কোনো কাজে মন বসে না। আর ব্যথাটা সাধারণত আসে সবচেয়ে অসুবিধার সময়ে — রাতে, ছুটির দিনে, কিংবা জরুরি কাজের মাঝে।",
      "মনে রাখবেন, দাঁতের ব্যথা কখনো এমনি এমনি হয় না। ব্যথা মানেই ভেতরে কোনো সমস্যা আছে — হয়তো গভীর ক্ষয়, হয়তো ইনফেকশন। ব্যথা কমানো যায়, কিন্তু কারণ সারাতে হলে ডাক্তার দেখাতেই হবে।",
    ],
    sections: [
      {
        heading: "ঘরে বসে প্রাথমিক ব্যবস্থা",
        list: [
          "কুসুম গরম পানিতে আধা চামচ লবণ মিশিয়ে কুলকুচি করুন — দিনে কয়েকবার।",
          "দাঁতের ফাঁকে খাবার আটকে থাকলে আলতোভাবে পরিষ্কার করুন।",
          "গাল ফুলে গেলে বাইরে থেকে ঠান্ডা সেঁক দিন। গরম সেঁক দেবেন না — ইনফেকশন ছড়াতে পারে।",
          "প্যারাসিটামল খেতে পারেন। তবে ব্যথার জায়গায় অ্যাসপিরিন চেপে রাখবেন না — এতে মাড়ি পুড়ে যায়।",
          "ব্যথার পাশে শক্ত খাবার, খুব গরম বা খুব ঠান্ডা খাবার এড়িয়ে চলুন।",
        ],
      },
      {
        heading: "যে ভুলগুলো প্রায় সবাই করেন",
        paragraphs: [
          "অনেকে ফার্মেসি থেকে নিজে নিজে অ্যান্টিবায়োটিক কিনে খান। এটা বিপজ্জনক অভ্যাস। ভুল অ্যান্টিবায়োটিকে ইনফেকশন সারে না, বরং শরীরে ওষুধ কাজ করা বন্ধ হয়ে যায়। বিশ্ব স্বাস্থ্য সংস্থা এই অভ্যাসকে জনস্বাস্থ্যের জন্য বড় হুমকি বলেছে।",
          "আরেকটি ভুল — ব্যথা কমে গেলে ভাবা যে সমস্যা মিটে গেছে। আসলে অনেক সময় দাঁতের ভেতরের স্নায়ু মরে গেলে ব্যথা থেমে যায়, কিন্তু ইনফেকশন ভেতরে ভেতরে ছড়াতে থাকে। কয়েক মাস পর সেটাই ফোড়া হয়ে ফিরে আসে।",
        ],
      },
      {
        heading: "কখন দেরি করবেন না",
        list: [
          "গাল বা চোয়াল ফুলে গেলে",
          "জ্বর এলে, মুখ খুলতে বা গিলতে কষ্ট হলে",
          "ব্যথা দুই দিনের বেশি থাকলে",
          "আঘাত লেগে দাঁত ভেঙে বা নড়ে গেলে",
        ],
      },
    ],
    takeaway:
      "দাঁতের ব্যথায় ঘরোয়া ব্যবস্থা শুধু সাময়িক স্বস্তির জন্য — সমাধানের জন্য নয়। মালিবাগের ম্যাক্সফেস ডেন্টাল কেয়ারে প্রতিদিন সন্ধ্যা ৬টা থেকে রাত ১০টা পর্যন্ত (শুক্রবার বন্ধ) আমরা আছি। ব্যথা পুষে রাখবেন না — আজই অ্যাপয়েন্টমেন্ট নিন।",
  },
  {
    slug: "root-canal-cost-misconceptions-bangla",
    title: "রুট ক্যানেল মানেই কি অনেক ব্যথা আর অনেক খরচ? ভুল ধারণাগুলো জানুন",
    excerpt:
      "রুট ক্যানেলের নাম শুনলেই ভয়? আধুনিক চিকিৎসায় রুট ক্যানেল প্রায় ব্যথাহীন। কেন দাঁত তুলে ফেলার চেয়ে দাঁত বাঁচানো লাভজনক — সহজ হিসাবসহ।",
    category: "বাংলা",
    date: "2026-07-08",
    readTime: "৬ মিনিট পড়া",
    image: "/images/blog/root-canal.jpg",
    imageAlt: "রুট ক্যানেল চিকিৎসা চলছে একটি আধুনিক ডেন্টাল চেম্বারে",
    lang: "bn",
    intro: [
      "“রুট ক্যানেল” — এই দুটি শব্দ শুনলেই অনেকের বুক কেঁপে ওঠে। কেউ বলেন ভীষণ ব্যথার চিকিৎসা, কেউ বলেন টাকার অপচয়, দাঁত তুলে ফেলাই ভালো। অথচ দুটো ধারণাই ভুল।",
      "সত্যিটা হলো: রুট ক্যানেল করা হয় ব্যথা কমানোর জন্য, ব্যথা দেওয়ার জন্য নয়। যে দাঁতে ইনফেকশন হয়ে অসহ্য ব্যথা করছে, রুট ক্যানেলই সেই দাঁতটাকে বাঁচানোর শেষ উপায়।",
    ],
    sections: [
      {
        heading: "রুট ক্যানেল আসলে কী",
        paragraphs: [
          "দাঁতের ভেতরে থাকে নরম স্নায়ু আর রক্তনালি। ক্ষয় গভীরে পৌঁছে গেলে সেখানে জীবাণু ঢুকে ইনফেকশন হয় — তখনই তীব্র ব্যথা। রুট ক্যানেলে ডাক্তার সেই সংক্রমিত অংশ পরিষ্কার করে ভেতরটা জীবাণুমুক্ত করেন, তারপর ভরাট করে দেন। দাঁতটা আপনার মুখেই থেকে যায়, কাজও করে আগের মতো।",
          "আধুনিক অবশ করার ওষুধের কল্যাণে পুরো চিকিৎসায় সাধারণত দাঁত ফেলার চেয়ে বেশি ব্যথা লাগে না। বেশির ভাগ রোগী চিকিৎসার পর বলেন — “এত ভয় পেয়েছিলাম, অথচ কিছুই টের পাইনি!”",
        ],
      },
      {
        heading: "দাঁত তোলা সস্তা, নাকি রুট ক্যানেল?",
        paragraphs: [
          "অনেকে ভাবেন দাঁত তুলে ফেললেই খরচ বাঁচে। কিন্তু হিসাবটা পুরো করুন। তোলা দাঁতের জায়গা খালি রাখলে পাশের দাঁত হেলে পড়ে, খাবার চিবানো কষ্ট হয়, মুখের গড়ন বদলে যায়। আর খালি জায়গা পূরণ করতে ব্রিজ বা ইমপ্ল্যান্ট লাগবে — যার খরচ রুট ক্যানেলের কয়েক গুণ।",
          "নিজের আসল দাঁতের মতো ভালো আর কিছুই নেই। তাই সারা পৃথিবীর ডেন্টাল বিজ্ঞানের একটাই নীতি — যে দাঁত বাঁচানো সম্ভব, সেটা বাঁচাও।",
        ],
      },
      {
        heading: "চিকিৎসার পর যা মনে রাখবেন",
        list: [
          "রুট ক্যানেলের পর দাঁতে ক্যাপ (ক্রাউন) পরানো জরুরি — নইলে দাঁত ভেঙে যেতে পারে।",
          "এক-দুই দিন হালকা অস্বস্তি স্বাভাবিক, ওষুধে সেরে যায়।",
          "চিকিৎসা করা দাঁতে যত্ন নিলে তা বহু বছর, এমনকি সারা জীবনও টিকতে পারে।",
        ],
      },
    ],
    takeaway:
      "রুট ক্যানেল ভয়ের কিছু নয় — বরং নিজের দাঁত রক্ষার সবচেয়ে বুদ্ধিমান সিদ্ধান্ত। ম্যাক্সফেস ডেন্টাল কেয়ারে অভিজ্ঞ সার্জনের হাতে ব্যথাহীন রুট ক্যানেল করা হয়, খরচও আগে থেকে পরিষ্কার জানিয়ে দেওয়া হয়। পরামর্শের জন্য অ্যাপয়েন্টমেন্ট নিন।",
  },
  {
    slug: "bleeding-gums-warning-bangla",
    title: "ব্রাশ করলেই মাড়ি দিয়ে রক্ত পড়ে? এই সংকেত অবহেলা করবেন না",
    excerpt:
      "অনেকেই ভাবেন ব্রাশ শক্ত, তাই রক্ত পড়ে। আসল কারণ প্রায় সব সময়ই মাড়ির রোগ — যা অবহেলায় দাঁত পড়ে যাওয়া পর্যন্ত গড়াতে পারে। ডায়াবেটিস রোগীদের জন্য বাড়তি সতর্কতা।",
    category: "বাংলা",
    date: "2026-07-02",
    readTime: "৫ মিনিট পড়া",
    image: "/images/blog/gum-care.jpg",
    imageAlt: "মাড়ির পরীক্ষা করছেন একজন ডেন্টিস্ট",
    lang: "bn",
    intro: [
      "সকালে ব্রাশ করার সময় থুতুর সঙ্গে রক্ত — এ দৃশ্য বাংলাদেশের ঘরে ঘরে এতই পরিচিত যে অনেকে একে স্বাভাবিক বলেই ধরে নেন। কেউ ব্রাশ বদলান, কেউ মাজন বদলান, কেউ পাত্তাই দেন না।",
      "কিন্তু সত্যিটা মনে রাখুন: সুস্থ মাড়ি থেকে কখনো রক্ত পড়ে না। রক্ত পড়া মানেই মাড়িতে প্রদাহ শুরু হয়েছে। ভালো খবর হলো, শুরুতেই ধরা পড়লে এই রোগ পুরোপুরি সারিয়ে তোলা যায়।",
    ],
    sections: [
      {
        heading: "রক্ত পড়ার আসল কারণ",
        paragraphs: [
          "দাঁতের গোড়ায় প্রতিদিন জমে খাবারের সূক্ষ্ম আস্তরণ — প্লাক। নিয়মিত পরিষ্কার না হলে এই প্লাক শক্ত হয়ে পাথরের মতো জমে যায়, যাকে বলে টার্টার বা ক্যালকুলাস। এই জমাট জীবাণুই মাড়িতে প্রদাহ ঘটায় — মাড়ি ফুলে যায়, লাল হয়, আর সামান্য ছোঁয়াতেই রক্ত পড়ে।",
          "এই পর্যায়ের নাম জিনজিভাইটিস। চিকিৎসা না করালে প্রদাহ মাড়ির গভীরে হাড় পর্যন্ত পৌঁছে যায় — তখন দাঁত নড়তে শুরু করে। দুঃখজনক সত্য হলো, বয়স্কদের দাঁত পড়ার সবচেয়ে বড় কারণ পোকা নয়, এই মাড়ির রোগ।",
        ],
      },
      {
        heading: "ডায়াবেটিস থাকলে দ্বিগুণ সাবধান",
        paragraphs: [
          "ডায়াবেটিস আর মাড়ির রোগ একে অপরকে বাড়ায়। ডায়াবেটিস থাকলে মাড়ির ইনফেকশন সহজে সারে না, আবার মাড়ির ইনফেকশন থাকলে রক্তের সুগার নিয়ন্ত্রণে রাখা কঠিন হয়। বাংলাদেশে যেহেতু কোটির ওপরে মানুষ ডায়াবেটিসে আক্রান্ত, তাই ডায়াবেটিস রোগীদের বছরে অন্তত দুবার দাঁতের চেকআপ করানো উচিত।",
        ],
      },
      {
        heading: "সমাধান কী",
        list: [
          "স্কেলিং করান — জমে থাকা পাথর ও জীবাণু পেশাদারভাবে পরিষ্কার করা হয়। শুরুর দিকের মাড়ির রোগ এতেই সেরে যায়।",
          "দিনে দুবার নরম ব্রাশে আলতো করে ব্রাশ করুন, দাঁতের ফাঁক পরিষ্কার করুন।",
          "রক্ত পড়ে বলে ব্রাশ করা ছাড়বেন না — এতে সমস্যা আরও বাড়ে।",
          "ধূমপান ও জর্দা ছাড়ুন — তামাক মাড়ির রোগ লুকিয়ে রাখে ও দ্রুত খারাপ করে।",
        ],
      },
    ],
    takeaway:
      "মাড়ির রক্ত শরীরের সতর্কবার্তা — যত আগে ব্যবস্থা নেবেন, তত সহজে সারবে। একটি সাধারণ স্কেলিংই হতে পারে আপনার দাঁত বাঁচানোর প্রথম ধাপ। ম্যাক্সফেস ডেন্টাল কেয়ারে আজই অ্যাপয়েন্টমেন্ট নিন।",
  },
  {
    slug: "milk-teeth-care-bangla",
    title: "দুধ দাঁত তো পড়েই যাবে — এই ভুল ধারণার মাশুল দিচ্ছে আপনার সন্তান",
    excerpt:
      "শিশুর দুধ দাঁতে পোকা? “পড়ে গেলে নতুন উঠবে” ভেবে বসে থাকবেন না। দুধ দাঁতের ক্ষতি স্থায়ী দাঁতের সারি বাঁকা করে দেয়। শিশুর দাঁতের যত্নের সহজ নিয়ম।",
    category: "বাংলা",
    date: "2026-06-25",
    readTime: "৫ মিনিট পড়া",
    image: "/images/blog/milk-teeth.jpg",
    imageAlt: "হাসিমুখে দুধ দাঁত দেখাচ্ছে একটি শিশু",
    lang: "bn",
    intro: [
      "“দুধ দাঁতে পোকা হয়েছে? সমস্যা নেই, ওগুলো তো পড়েই যাবে!” — বাংলাদেশের প্রায় প্রতিটি পরিবারে এই কথা শোনা যায়। শুনতে যুক্তিসংগত মনে হলেও এটি শিশুর দাঁতের সবচেয়ে ক্ষতিকর ভুল ধারণা।",
      "দুধ দাঁত শুধু খাওয়ার জন্য নয়। এগুলো স্থায়ী দাঁতের জায়গা ধরে রাখে, কথা বলা শেখায়, শিশুর পুষ্টি নিশ্চিত করে। বিশ্বজুড়ে গবেষণা বলছে, দুধ দাঁতের অচিকিৎসিত ক্ষয় শিশুদের সবচেয়ে সাধারণ দীর্ঘমেয়াদি রোগ — হাঁপানির চেয়েও বেশি।",
    ],
    sections: [
      {
        heading: "দুধ দাঁত নষ্ট হলে কী ক্ষতি",
        list: [
          "সময়ের আগে দুধ দাঁত পড়ে গেলে পাশের দাঁত সরে এসে জায়গা বন্ধ করে দেয় — ফলে স্থায়ী দাঁত ওঠে আঁকাবাঁকা।",
          "দাঁত ব্যথায় শিশু ঠিকমতো খেতে পারে না — বাড়ন্ত বয়সে পুষ্টির ঘাটতি হয়।",
          "সামনের দাঁত না থাকলে কিছু শব্দের উচ্চারণ শিখতে সমস্যা হয়।",
          "দুধ দাঁতের গোড়ার ইনফেকশন নিচে অপেক্ষমাণ স্থায়ী দাঁতের ক্ষতি করতে পারে।",
        ],
      },
      {
        heading: "রাতের দুধই সবচেয়ে বড় শত্রু",
        paragraphs: [
          "ঘুম পাড়াতে মুখে দুধের বোতল দিয়ে রাখা, কিংবা রাতভর মিষ্টি দুধ খাওয়ানো — শিশুর সামনের দাঁতে বাদামি দাগ আর ক্ষয়ের প্রধান কারণ এটাই। ঘুমের সময় লালা কমে যায়, ফলে দুধের চিনি সারা রাত দাঁত ক্ষয় করতে থাকে।",
          "নিয়ম সহজ: ঘুমের আগে দুধ খাওয়ালে তার পর পানি খাওয়ান বা দাঁত মুছে দিন। বোতল মুখে দিয়ে ঘুমানোর অভ্যাস একদম নয়।",
        ],
      },
      {
        heading: "কোন বয়সে কী করবেন",
        list: [
          "প্রথম দাঁত ওঠার পর থেকেই নরম কাপড় বা শিশুদের ব্রাশ দিয়ে পরিষ্কার শুরু করুন।",
          "তিন বছরের কম বয়সে চালের দানার সমান, তিন বছরের পর মটরদানার সমান ফ্লুরাইড টুথপেস্ট।",
          "প্রথম জন্মদিনের মধ্যে প্রথমবার ডেন্টিস্ট দেখান — ভয় নয়, অভ্যাস তৈরির জন্য।",
          "পোকা প্রতিরোধে ফিশার সিল্যান্ট ও ফ্লুরাইড বার্নিশ — ব্যথাহীন, কয়েক মিনিটের কাজ।",
        ],
      },
    ],
    takeaway:
      "দুধ দাঁতের যত্নই স্থায়ী দাঁতের ভিত। ম্যাক্সফেস ডেন্টাল কেয়ারে শিশুদের জন্য আছে আলাদা যত্ন — ভয়হীন, বন্ধুত্বপূর্ণ পরিবেশে। আপনার সন্তানের প্রথম ডেন্টাল ভিজিটের জন্য আজই অ্যাপয়েন্টমেন্ট নিন।",
  },
  {
    slug: "wisdom-tooth-pain-bangla",
    title: "আক্কেল দাঁতের যন্ত্রণা: তুলে ফেলা কি সব সময় জরুরি?",
    excerpt:
      "আক্কেল দাঁত উঠছে আর অসহ্য ব্যথা? সব আক্কেল দাঁত তুলতে হয় না। কখন অপেক্ষা করা যায় আর কখন সার্জারিই সমাধান — জানুন একজন ম্যাক্সিলোফেসিয়াল সার্জনের চোখে।",
    category: "বাংলা",
    date: "2026-06-18",
    readTime: "৫ মিনিট পড়া",
    image: "/images/blog/wisdom-tooth.jpg",
    imageAlt: "আক্কেল দাঁতের এক্স-রে দেখছেন সার্জন",
    lang: "bn",
    intro: [
      "আঠারো থেকে পঁচিশ বছর বয়সের মধ্যে মুখের একেবারে পেছনে যে দাঁত ওঠে, সেটিই আক্কেল দাঁত। সমস্যা হলো, আমাদের চোয়ালে অনেক সময় এই দাঁতের জন্য যথেষ্ট জায়গা থাকে না। ফলে দাঁতটি আটকে যায়, বাঁকা হয়ে ওঠে, কিংবা অর্ধেক উঠে থেমে থাকে।",
      "তখনই শুরু হয় যন্ত্রণা — মাড়ি ফোলা, খাবার আটকে ইনফেকশন, পাশের দাঁতে চাপ, এমনকি কান ও মাথা পর্যন্ত ব্যথা ছড়ানো।",
    ],
    sections: [
      {
        heading: "সব আক্কেল দাঁত তুলতে হয় না",
        paragraphs: [
          "যে আক্কেল দাঁত সোজা হয়ে পুরোপুরি উঠেছে, পরিষ্কার রাখা যাচ্ছে এবং কোনো সমস্যা করছে না — সেটি তোলার দরকার নেই। নিয়মিত চেকআপে নজরে রাখলেই চলে।",
          "কিন্তু দাঁত আটকে থাকলে (ইমপ্যাক্টেড), বারবার ইনফেকশন হলে, পাশের দাঁত ক্ষয় করলে বা সিস্ট তৈরি হলে দেরি করা বিপজ্জনক। এক্স-রে বা ওপিজি দেখে সিদ্ধান্ত নেওয়া হয় — অনুমানে নয়।",
        ],
      },
      {
        heading: "সার্জারি নিয়ে ভয়? জেনে রাখুন",
        list: [
          "আধুনিক লোকাল অ্যানেসথেসিয়ায় পুরো প্রক্রিয়া ব্যথাহীন — শুধু চাপ অনুভব হয়।",
          "জটিল ও আটকে থাকা দাঁত তোলা একজন ওরাল অ্যান্ড ম্যাক্সিলোফেসিয়াল সার্জনের বিশেষ প্রশিক্ষণের কাজ।",
          "সঠিক নিয়ম মানলে দুই-তিন দিনেই স্বাভাবিক জীবনে ফেরা যায়।",
          "তোলার পর ২৪ ঘণ্টা কুলকুচি নয়, স্ট্র দিয়ে পান নয়, ধূমপান নয় — এতে ক্ষত দ্রুত শুকায়।",
        ],
      },
      {
        heading: "অপেক্ষা করলে কী ঝুঁকি",
        paragraphs: [
          "“ব্যথা কমে গেছে, আর যাব না” — এই সিদ্ধান্তে সমস্যা মেটে না, শুধু পিছিয়ে যায়। আটকে থাকা দাঁতের ইনফেকশন বারবার ফিরে আসে এবং প্রতিবার আগের চেয়ে খারাপ হয়। সময়মতো তুললে যে সার্জারি সহজ, দেরিতে সেটাই জটিল হয়ে দাঁড়ায়।",
        ],
      },
    ],
    takeaway:
      "আক্কেল দাঁতের সিদ্ধান্ত নিন এক্স-রে দেখে, বিশেষজ্ঞের পরামর্শে। ম্যাক্সফেস ডেন্টাল কেয়ারে এমএস ডিগ্রিধারী ওরাল অ্যান্ড ম্যাক্সিলোফেসিয়াল সার্জন ডা. যোষিতা মজুমদার নিজে আক্কেল দাঁতের সার্জারি করেন। পরীক্ষা করাতে অ্যাপয়েন্টমেন্ট নিন।",
  },
  {
    slug: "paan-jorda-mouth-cancer-bangla",
    title: "পান-জর্দা-গুলে মুখের ক্যান্সার: যে সাদা দাগ অবহেলা করা মৃত্যুর ঝুঁকি",
    excerpt:
      "বাংলাদেশ মুখের ক্যান্সারে বিশ্বের শীর্ষ ঝুঁকির দেশগুলোর একটি — প্রধান কারণ পান, জর্দা, সুপারি, গুল। মুখের ভেতরের কোন পরিবর্তন দেখলে আজই ডাক্তার দেখাবেন।",
    category: "বাংলা",
    date: "2026-06-10",
    readTime: "৬ মিনিট পড়া",
    image: "/images/blog/oral-cancer.jpg",
    imageAlt: "মুখের ভেতর পরীক্ষা করছেন চিকিৎসক",
    lang: "bn",
    intro: [
      "খাওয়ার পর এক খিলি পান, সঙ্গে একটু জর্দা — আমাদের দেশে এটা আতিথেয়তার অংশ, বহু পরিবারের রোজকার অভ্যাস। কিন্তু এই অভ্যাসের মূল্য যে কত বড় হতে পারে, তা আমরা চেম্বারে প্রতি সপ্তাহেই দেখি।",
      "আন্তর্জাতিক ক্যান্সার গবেষণা সংস্থা (IARC) পান-সুপারি-জর্দাকে সর্বোচ্চ শ্রেণির ক্যান্সার সৃষ্টিকারী উপাদান হিসেবে চিহ্নিত করেছে — সিগারেটের সমান শ্রেণিতে। জর্দা ছাড়া শুধু সুপারিও এই তালিকায় আছে।",
    ],
    sections: [
      {
        heading: "মুখে যে পরিবর্তনগুলো বিপদের সংকেত",
        list: [
          "গালে, জিভে বা মাড়িতে সাদা বা লাল দাগ (ছোপ), যা মুছে যায় না",
          "দুই সপ্তাহেও না শুকানো ঘা",
          "মুখের ভেতরে চাকা বা শক্ত পিণ্ড",
          "মুখ আগের মতো হা করতে না পারা, ভেতরে জ্বালাপোড়া — ঝাল খেতে না পারা",
          "কারণ ছাড়া গলায় বা ঘাড়ে ফোলা",
        ],
      },
      {
        heading: "আগে ধরা পড়লেই বাঁচার সম্ভাবনা",
        paragraphs: [
          "মুখের ক্যান্সারের নিষ্ঠুর দিক হলো, শুরুর দিকে এতে ব্যথা থাকে না। ব্যথাহীন একটি সাদা দাগকে মানুষ বছরের পর বছর অবহেলা করে — আর যখন ব্যথা শুরু হয়, তখন অনেক দেরি হয়ে যায়।",
          "অথচ শুরুতে ধরা পড়লে মুখের ক্যান্সার অনেকাংশেই নিরাময়যোগ্য। সন্দেহজনক দাগ থেকে ছোট্ট একটি টিস্যু নিয়ে পরীক্ষা (বায়োপসি) করলেই নিশ্চিত হওয়া যায় — এটি চেম্বারেই করা সম্ভব, ভয়ের কিছু নেই।",
        ],
      },
      {
        heading: "আজ থেকেই যা করবেন",
        list: [
          "পান-জর্দা-গুল-সাদাপাতা ধাপে ধাপে ছাড়ুন — একবারে না পারলে পরিমাণ কমিয়ে আনুন।",
          "মাসে একবার আয়নার সামনে নিজের মুখের ভেতরটা দেখুন — গাল, জিভের নিচ, তালু।",
          "বছরে অন্তত একবার ডেন্টিস্ট দিয়ে পুরো মুখ পরীক্ষা করান — দুই মিনিটের স্ক্রিনিং জীবন বাঁচাতে পারে।",
          "পরিবারের মুরুব্বিদেরও পরীক্ষার জন্য নিয়ে আসুন — দীর্ঘদিনের অভ্যাসে ঝুঁকি সবচেয়ে বেশি তাঁদেরই।",
        ],
      },
    ],
    takeaway:
      "মুখের ভেতরের সাদা বা লাল দাগ, না শুকানো ঘা — এগুলো অপেক্ষার জিনিস নয়। ম্যাক্সফেস ডেন্টাল কেয়ারে ওরাল ক্যান্সার স্ক্রিনিং ও বায়োপসি দুটোই হয়, ওরাল অ্যান্ড ম্যাক্সিলোফেসিয়াল সার্জনের তত্ত্বাবধানে। আজই পরীক্ষা করিয়ে নিশ্চিন্ত হোন।",
  },
  {
    slug: "teeth-whitening-safe-way-bangla",
    title: "দাঁত সাদা করতে লেবু-লবণ ঘষছেন? উজ্জ্বল হাসির নিরাপদ উপায় জানুন",
    excerpt:
      "ফেসবুকের টোটকায় দাঁত সাদা হয় না, বরং এনামেল ক্ষয়ে দাঁত আরও হলদে হয়ে যায়। স্কেলিং-পলিশিং থেকে প্রফেশনাল হোয়াইটেনিং — কোনটা কার জন্য।",
    category: "বাংলা",
    date: "2026-06-03",
    readTime: "৫ মিনিট পড়া",
    image: "/images/blog/whitening.jpg",
    imageAlt: "উজ্জ্বল সাদা দাঁতের হাসি",
    lang: "bn",
    intro: [
      "বিয়ে, চাকরির ইন্টারভিউ কিংবা ছবি তোলার আগে সবাই চান ঝকঝকে সাদা হাসি। আর ইন্টারনেট খুললেই মেলে শত টোটকা — লেবুতে লবণ মাখিয়ে ঘষুন, বেকিং সোডা লাগান, কাঠকয়লার গুঁড়ায় মাজুন।",
      "একজন ডেন্টিস্ট হিসেবে সত্যিটা বলি: এসব টোটকা দাঁতের এনামেল ঘষে তুলে ফেলে। প্রথম কয়েক দিন দাঁত একটু সাদা দেখালেও এনামেল পাতলা হয়ে ভেতরের হলদে স্তর বেরিয়ে আসে — দাঁত হয়ে যায় আগের চেয়েও হলদে, সঙ্গে শিরশির ফ্রি। আর এনামেল একবার গেলে ফিরে আসে না।",
    ],
    sections: [
      {
        heading: "আগে জানুন দাঁত হলদে কেন",
        paragraphs: [
          "বেশির ভাগ বাঙালির দাঁতের হলদে ভাব আসে চা, পান আর তামাকের দাগ থেকে — এই দাগ দাঁতের ওপরের স্তরে জমে। এই ধরনের দাগের জন্য দামি হোয়াইটেনিং দরকারই নেই; একটি ভালো স্কেলিং ও পলিশিংয়েই দাঁত ফিরে পায় তার আসল রং। খরচও সবচেয়ে কম।",
          "আর যদি দাঁতের নিজের রংই গাঢ় হয়, তখন দরকার প্রফেশনাল হোয়াইটেনিং — ডেন্টিস্টের তত্ত্বাবধানে নিরাপদ মাত্রার ব্লিচিং জেল দিয়ে। গবেষণায় বারবার প্রমাণিত, সঠিক নিয়মে করা হলে এতে এনামেলের ক্ষতি হয় না।",
        ],
      },
      {
        heading: "কোনটা আপনার জন্য",
        list: [
          "চা-পানের দাগ, কালচে ছোপ → স্কেলিং ও পলিশিং",
          "সামগ্রিকভাবে উজ্জ্বল রং চাই → চেম্বারে প্রফেশনাল হোয়াইটেনিং",
          "রুট ক্যানেল করা কালচে দাঁত → ইন্টারনাল ব্লিচিং বা ভিনিয়ার",
          "আঁকাবাঁকা বা ফাঁকা দাঁতসহ পুরো হাসি বদলাতে চাইলে → স্মাইল মেকওভার পরামর্শ",
        ],
      },
      {
        heading: "সাদা দাঁত ধরে রাখার উপায়",
        paragraphs: [
          "হোয়াইটেনিংয়ের পর প্রথম কয়েক দিন চা-কফি কম, পান-তামাক একেবারেই নয়। প্রতিদিন দুবেলা ব্রাশ, আর বছরে একবার পলিশিং — এতেই উজ্জ্বলতা টিকে থাকে বছরের পর বছর। মনে রাখবেন, সাদা দাঁতের চেয়ে জরুরি সুস্থ দাঁত — সুস্থ দাঁত এমনিতেই সুন্দর।",
        ],
      },
    ],
    takeaway:
      "ঘরোয়া টোটকায় এনামেল হারাবেন না — যা নিরাপদে সম্ভব, তা ডেন্টিস্টের চেম্বারেই করুন। ম্যাক্সফেস ডেন্টাল কেয়ারে স্কেলিং-পলিশিং ও প্রফেশনাল হোয়াইটেনিং দুটোই হয়। আপনার হাসির জন্য কোনটা সঠিক, জানতে অ্যাপয়েন্টমেন্ট নিন।",
  },
  {
    slug: "diabetes-dental-care-bangla",
    title: "ডায়াবেটিস থাকলে দাঁত ও মাড়ির যত্নে যে ৫টি নিয়ম মানতেই হবে",
    excerpt:
      "সুগার নিয়ন্ত্রণে রাখলেই কি যথেষ্ট? ডায়াবেটিস রোগীর মাড়ির রোগ, ইনফেকশন ও ক্ষত শুকানোর ঝুঁকি সাধারণের চেয়ে অনেক বেশি। দাঁত তোলার আগে-পরে যা জানা জরুরি।",
    category: "বাংলা",
    date: "2026-05-28",
    readTime: "৫ মিনিট পড়া",
    image: "/images/blog/checkups.jpg",
    imageAlt: "ডায়াবেটিস রোগীর দাঁতের চেকআপ চলছে",
    lang: "bn",
    intro: [
      "বাংলাদেশে প্রতি দশজন প্রাপ্তবয়স্কের একজনের বেশি ডায়াবেটিসে আক্রান্ত — এবং তাঁদের অনেকেই জানেন না যে ডায়াবেটিস শুধু রক্তে নয়, মুখেও প্রভাব ফেলে।",
      "উচ্চ সুগার মাড়ির সূক্ষ্ম রক্তনালিগুলোকে দুর্বল করে দেয়, লালার সুরক্ষা কমিয়ে দেয়, আর জীবাণুর সঙ্গে লড়াইয়ের শক্তি কেড়ে নেয়। ফলাফল: মাড়ির রোগ, মুখ শুকিয়ে যাওয়া, ছত্রাক সংক্রমণ আর ক্ষত শুকাতে দেরি — সবকিছুর ঝুঁকিই বেশি।",
    ],
    sections: [
      {
        heading: "দুই দিকের রাস্তা: সুগার ও মাড়ি",
        paragraphs: [
          "বিষয়টা একমুখী নয়। ডায়াবেটিস মাড়ির রোগ বাড়ায়, আবার মাড়ির ইনফেকশন শরীরে প্রদাহ তৈরি করে সুগারকে আরও অনিয়ন্ত্রিত করে তোলে। গবেষণায় দেখা গেছে, মাড়ির রোগের সঠিক চিকিৎসা করালে অনেক রোগীর HbA1c পর্যন্ত খানিকটা কমে আসে।",
          "অর্থাৎ দাঁতের যত্ন ডায়াবেটিস চিকিৎসারই অংশ — বাড়তি বিলাসিতা নয়।",
        ],
      },
      {
        heading: "৫টি অবশ্য পালনীয় নিয়ম",
        list: [
          "বছরে অন্তত দুবার ডেন্টাল চেকআপ ও প্রয়োজনে স্কেলিং করান।",
          "মাড়ি দিয়ে রক্ত পড়া, ফোলা বা মুখে ঘা — এক সপ্তাহের বেশি থাকলেই ডাক্তার দেখান।",
          "যেকোনো দাঁতের চিকিৎসার আগে ডাক্তারকে আপনার ডায়াবেটিস ও ওষুধের কথা জানান।",
          "দাঁত তোলা বা সার্জারির আগে সুগার নিয়ন্ত্রণে আনুন — ক্ষত শুকানো অনেক সহজ হবে।",
          "মুখ শুকিয়ে গেলে বারবার পানি পান করুন; চিনিমুক্ত চুইংগাম লালা বাড়াতে সাহায্য করে।",
        ],
      },
      {
        heading: "দাঁত তোলার আগে যা মনে রাখবেন",
        paragraphs: [
          "নিয়ন্ত্রিত ডায়াবেটিসে দাঁত তোলা সম্পূর্ণ নিরাপদ — শুধু চিকিৎসককে আগে জানাতে হবে। খালি পেটে আসবেন না, সকালের ওষুধ বা ইনসুলিন নিয়মমতো নিন এবং সাম্প্রতিক সুগার রিপোর্ট সঙ্গে রাখুন। প্রয়োজনে আপনার মেডিসিন চিকিৎসকের সঙ্গে সমন্বয় করেই আমরা পরিকল্পনা করি।",
        ],
      },
    ],
    takeaway:
      "ডায়াবেটিস নিয়ন্ত্রণের হিসাবে দাঁত ও মাড়িকে বাদ দেবেন না — দুটো একসঙ্গে চলে। ম্যাক্সফেস ডেন্টাল কেয়ারে ডায়াবেটিস রোগীদের জন্য বিশেষ সতর্কতায় চিকিৎসা করা হয়। আপনার পরবর্তী চেকআপের অ্যাপয়েন্টমেন্ট আজই নিন।",
  },
  {
    slug: "pregnancy-dental-treatment-bangla",
    title: "গর্ভাবস্থায় দাঁতের চিকিৎসা কি নিরাপদ? মায়েদের সবচেয়ে বড় প্রশ্নের উত্তর",
    excerpt:
      "“বাচ্চা হওয়ার আগে দাঁতের ডাক্তার নয়” — এই পুরোনো ধারণা মা ও শিশু দুজনের জন্যই ক্ষতিকর। গর্ভাবস্থায় কোন চিকিৎসা কখন নিরাপদ, পরিষ্কার করে জানুন।",
    category: "বাংলা",
    date: "2026-05-20",
    readTime: "৬ মিনিট পড়া",
    image: "/images/blog/pregnancy.jpg",
    imageAlt: "অন্তঃসত্ত্বা মা — গর্ভাবস্থায় দাঁতের যত্ন",
    lang: "bn",
    intro: [
      "গর্ভবতী মায়ের দাঁতে ব্যথা, মাড়ি ফুলে রক্ত পড়ছে — কিন্তু পরিবারের সবাই বলছেন, “এখন দাঁতের চিকিৎসা করানো যাবে না, বাচ্চার ক্ষতি হবে।” ফলে মা নয় মাস কষ্ট সহ্য করেন, ইনফেকশন বাড়তে থাকে।",
      "অথচ আধুনিক চিকিৎসাবিজ্ঞান পুরো উল্টো কথা বলে: গর্ভাবস্থায় দাঁতের চিকিৎসা নিরাপদ, এবং মুখের ইনফেকশন ফেলে রাখাই বরং মা ও গর্ভের শিশুর জন্য ঝুঁকি।",
    ],
    sections: [
      {
        heading: "গর্ভাবস্থায় মাড়ি কেন ফুলে যায়",
        paragraphs: [
          "হরমোনের পরিবর্তনে গর্ভাবস্থায় মাড়ি স্বাভাবিকের চেয়ে বেশি স্পর্শকাতর হয়ে পড়ে — সামান্য প্লাকেই ফুলে যায়, রক্ত পড়ে। একে বলে প্রেগন্যান্সি জিনজিভাইটিস; অর্ধেকের বেশি গর্ভবতী মায়ের এটি হয়।",
          "গবেষণায় মাড়ির গুরুতর রোগের সঙ্গে সময়ের আগে জন্ম ও কম ওজনের শিশুর সম্পর্ক পাওয়া গেছে। তাই মাড়ির যত্ন গর্ভকালীন যত্নেরই অংশ।",
        ],
      },
      {
        heading: "কোন চিকিৎসা কখন নিরাপদ",
        list: [
          "চেকআপ, স্কেলিং, ফিলিং — পুরো গর্ভাবস্থায়ই নিরাপদ; সবচেয়ে আরামদায়ক সময় ৪ থেকে ৬ মাস।",
          "দাঁত অবশ করার ইনজেকশন (লিডোকেইন) — নিরাপদ; ব্যথা সহ্য করার কোনো দরকার নেই।",
          "ইনফেকশন বা ফোড়া — যেকোনো মাসেই দ্রুত চিকিৎসা করান; ফেলে রাখা ইনফেকশনই আসল বিপদ।",
          "এক্স-রে — জরুরি হলে লেড অ্যাপ্রন পরে করা যায়; শিশুর ওপর প্রভাব নগণ্য।",
          "হোয়াইটেনিং বা শুধু সৌন্দর্যের চিকিৎসা — এগুলোই বরং ডেলিভারির পরে করুন।",
        ],
      },
      {
        heading: "নয় মাসের সহজ রুটিন",
        paragraphs: [
          "দিনে দুবার ফ্লুরাইড পেস্টে ব্রাশ করুন। বমির পর সঙ্গে সঙ্গে ব্রাশ নয় — আগে পানি দিয়ে কুলকুচি করে আধা ঘণ্টা অপেক্ষা করুন, কারণ বমির অ্যাসিডে নরম হয়ে থাকা এনামেল তখন ঘষলে ক্ষয়ে যায়।",
          "আর চেম্বারে এসে প্রথমেই জানান আপনি কত মাসের অন্তঃসত্ত্বা — বসার ভঙ্গি থেকে ওষুধ, সবকিছু সেই অনুযায়ীই পরিকল্পনা করা হবে।",
        ],
      },
    ],
    takeaway:
      "গর্ভাবস্থা দাঁতের ডাক্তার এড়ানোর সময় নয় — বরং বাড়তি যত্নের সময়। ম্যাক্সফেস ডেন্টাল কেয়ারে একজন নারী চিকিৎসকের কাছে নিশ্চিন্তে চিকিৎসা নিন। অ্যাপয়েন্টমেন্টের সময় আপনার গর্ভাবস্থার কথা জানাতে ভুলবেন না।",
  },
  {
    slug: "scaling-myths-bangla",
    title: "স্কেলিং করালে কি দাঁত পাতলা হয়ে যায়, ফাঁকা হয়ে যায়? জানুন আসল সত্য",
    excerpt:
      "“স্কেলিং করলে দাঁত ক্ষয়ে যায়, শিরশির করে, ফাঁক বেড়ে যায়” — বাংলাদেশের সবচেয়ে প্রচলিত ডেন্টাল ভুল ধারণা। বিজ্ঞান কী বলে, শুনুন।",
    category: "বাংলা",
    date: "2026-05-12",
    readTime: "৫ মিনিট পড়া",
    image: "/images/blog/hygiene.jpg",
    imageAlt: "স্কেলিংয়ের পর ঝকঝকে পরিষ্কার দাঁত",
    lang: "bn",
    intro: [
      "“ভাই, স্কেলিং করাবেন না — দাঁত পাতলা হয়ে যাবে, ফাঁকা ফাঁকা লাগবে!” ডাক্তার স্কেলিংয়ের পরামর্শ দিলে রোগীর আত্মীয়-প্রতিবেশী মিলে এই ভয়টাই দেখান। ফল? মাড়ির রোগ বাড়তে বাড়তে দাঁত নড়ে যাওয়ার পর রোগী চেম্বারে আসেন।",
      "চলুন ভয়টাকে বিজ্ঞানের আলোয় দেখি।",
    ],
    sections: [
      {
        heading: "স্কেলিংয়ে আসলে কী পরিষ্কার হয়",
        paragraphs: [
          "দাঁতের গোড়ায় মাসের পর মাস জমতে থাকে শক্ত পাথরের মতো টার্টার — যা ব্রাশে ওঠে না। স্কেলিং মেশিনের সূক্ষ্ম কম্পনে শুধু এই জমাট পাথর আর দাগই ওঠে; দাঁতের এনামেল কাটার ক্ষমতাই এই যন্ত্রের নেই। বিশ্বজুড়ে কোটি কোটি মানুষের ওপর ব্যবহৃত, গবেষণায় প্রমাণিত নিরাপদ পদ্ধতি এটি।",
        ],
      },
      {
        heading: "তাহলে ফাঁকা লাগে কেন, শিরশির করে কেন",
        paragraphs: [
          "উত্তরটা মজার: স্কেলিংয়ের পর যে ফাঁক দেখা যায়, সেই ফাঁক আগে থেকেই ছিল — পাথরে ঢাকা ছিল বলে চোখে পড়েনি। পাথর সরার পর আসল অবস্থাটা দেখা যায় মাত্র। দোষটা স্কেলিংয়ের নয়, দোষ সেই পাথরের, যা এতদিন মাড়িকে সরিয়ে জায়গা দখল করে ছিল।",
          "আর হালকা শিরশির? পাথরের আবরণ সরে যাওয়ায় দাঁতের গোড়া কয়েক দিন একটু সংবেদনশীল থাকে — সাধারণত এক-দুই সপ্তাহে নিজেই সেরে যায়। প্রয়োজনে সেনসিটিভিটি টুথপেস্ট ব্যবহার করলেই যথেষ্ট।",
        ],
      },
      {
        heading: "স্কেলিং না করালে কী হয়",
        list: [
          "জমে থাকা টার্টারের জীবাণু মাড়ির প্রদাহ বাড়াতেই থাকে",
          "মাড়ি ধীরে ধীরে দাঁতের গোড়া থেকে সরে যায়, হাড় ক্ষয় হয়",
          "মুখে দুর্গন্ধ স্থায়ী হয়ে যায়",
          "শেষ পরিণতি: সুস্থ দাঁতও নড়ে গিয়ে পড়ে যায় — যা আর ফেরানো যায় না",
        ],
      },
    ],
    takeaway:
      "স্কেলিং দাঁত ক্ষয় করে না — বরং দাঁতকে অকালে পড়ে যাওয়া থেকে বাঁচায়। বছরে এক-দুবার স্কেলিংই মাড়ির রোগের সবচেয়ে সস্তা বিমা। ম্যাক্সফেস ডেন্টাল কেয়ারে আধুনিক যন্ত্রে ব্যথাহীন স্কেলিং করাতে আজই অ্যাপয়েন্টমেন্ট নিন।",
  },
  {
    slug: "denture-care-cleaning-fit-and-replacement",
    title: "Denture Care 101: Cleaning, Fit, and Knowing When to Replace Them",
    excerpt:
      "A denture that isn't cleaned or checked properly can cause the very gum and bone problems it was meant to fix. Here's how to keep dentures comfortable, hygienic, and lasting as long as they should.",
    category: "Restorative Dentistry",
    date: "2026-07-14",
    readTime: "5 min read",
    image: "/images/blog/implants.jpg",
    imageAlt: "Close-up of a denture being cleaned in a glass of water",
    intro: [
      "A denture replaces missing teeth, but it is not a 'fit once, forget forever' device. Gums and jawbone keep changing shape even after teeth are gone, and a denture that isn't cleaned or checked regularly can quietly cause the sore spots, bad breath, and bone loss it was meant to prevent.",
      "The WHO's Global Oral Health Status Report lists untreated tooth loss among the most widespread oral health burdens worldwide, especially past middle age — exactly the group that relies most on dentures. Most of the discomfort people accept as 'normal for dentures' — clicking, slipping while eating, a burning feeling on the gums — is actually a sign the denture needs attention, not something to live with.",
    ],
    sections: [
      {
        heading: "Cleaning a denture properly",
        paragraphs: [
          "A denture should come out and be brushed after every meal, using a soft brush and plain soap or a denture-specific cleanser — never regular toothpaste, which is abrasive enough to scratch the acrylic and give bacteria more places to hide.",
          "Overnight, dentures should sit in water or a mild denture-soaking solution, not wrapped in tissue or left dry, which can warp the material and ruin the fit.",
        ],
        list: [
          "Rinse after eating to remove food particles before they harden into plaque",
          "Brush daily with a soft brush — never a hard-bristled one",
          "Soak overnight; never let a denture dry out completely",
          "Clean the gums and tongue too, even with no natural teeth left",
        ],
      },
      {
        heading: "Why the fit changes over time",
        paragraphs: [
          "Once teeth are removed, the jawbone beneath the gums slowly resorbs because it no longer receives the chewing pressure that used to keep it stimulated. This is a gradual, permanent process — which means a denture that fit perfectly on day one will loosen over the following months and years, not because it was made badly, but because the gum and bone underneath have changed shape.",
          "A loose denture is not just uncomfortable. It rubs against the gums, and constant friction from an ill-fitting denture is one of the most common causes of mouth ulcers and, over years, has been linked to chronic irritation of the oral tissue.",
        ],
      },
      {
        heading: "Warning signs it needs a dentist's attention",
        list: [
          "Sore spots or ulcers that don't heal within a few days",
          "Visible clicking, or the denture shifting while talking or chewing",
          "Difficulty chewing food that used to be easy",
          "A persistent bad taste or smell even after cleaning",
          "Cracks, chips, or a tooth that has come loose from the base",
        ],
      },
      {
        heading: "How long does a denture last?",
        paragraphs: [
          "Most full or partial dentures need a professional reline (an adjustment to the fit, without replacing the teeth) every one to two years as the gums change shape, and a full replacement roughly every five to seven years. Trying to fix a poor fit at home with over-the-counter adhesive is a temporary patch — it does not stop the underlying bone loss, and using too much can mask a fit problem that is getting worse.",
        ],
      },
    ],
    takeaway:
      "A denture is a long-term relationship with your dentist, not a one-time purchase. Book a fit check with Maxface Dental Care every year — catching a loose denture early is far easier than treating the sore gums or bone loss it leaves behind.",
  },
  {
    slug: "dental-emergency-first-aid-before-the-chamber",
    title: "Dental Emergency First Aid: What to Do Before You Reach the Chamber",
    excerpt:
      "A knocked-out tooth, a swollen cheek at midnight, a filling that falls out mid-meal — what you do in the first few minutes can decide whether a tooth is saved. A practical first-aid guide for the most common dental emergencies.",
    category: "Patient Guide",
    date: "2026-07-15",
    readTime: "6 min read",
    image: "/images/blog/tmj.jpg",
    imageAlt: "Person holding their cheek in pain from a dental emergency",
    intro: [
      "Dental emergencies rarely happen during clinic hours. A tooth gets knocked out at a football match, a crown comes off mid-meal, or a dull ache turns into a swollen cheek at 2 a.m. What you do in the first few minutes — before you can reach a dentist — often decides whether a tooth can be saved at all.",
      "None of this replaces an emergency visit; it only buys time and prevents things from getting worse until you can get to the chamber.",
    ],
    sections: [
      {
        heading: "A tooth knocked out completely",
        paragraphs: [
          "The International Association of Dental Traumatology's guidelines are clear: a permanent tooth knocked clean out of its socket has the best chance of survival when replanted within 5 minutes, and the odds fall sharply the longer it stays dry outside the mouth — which is why storing it correctly while you travel to the chamber matters as much as speed.",
        ],
        list: [
          "Pick the tooth up by the crown (the chewing surface), never the root",
          "If it's dirty, rinse it briefly in milk or clean water — do not scrub it",
          "Try to gently place it back in its socket facing the right way and bite down softly on a clean cloth to hold it",
          "If it can't go back in, keep it in a cup of milk (not water) and go straight to the chamber",
          "A baby (milk) tooth should never be reinserted — leave it out and see a dentist",
        ],
      },
      {
        heading: "Severe toothache or facial swelling",
        paragraphs: [
          "Rinse with warm salt water and gently floss around the painful tooth to rule out trapped food. A cold compress on the outside of the cheek reduces swelling and pain; never apply heat, and never place an aspirin directly against the gum — it can burn the tissue.",
          "Facial swelling, especially if it is spreading toward the eye or throat, or comes with a fever or difficulty swallowing, is not something to wait out overnight — that combination can signal a spreading infection and needs same-day attention.",
        ],
      },
      {
        heading: "A broken, chipped, or lost filling/crown",
        paragraphs: [
          "Save any broken piece if you can find it. Keep the area clean, and if the tooth is now sharp or sensitive, a small piece of sugar-free chewing gum pressed over the gap (never regular glue) can protect it temporarily until it's fixed.",
        ],
      },
      {
        heading: "What to always avoid",
        list: [
          "Do not ignore swelling that is spreading rather than settling",
          "Do not put aspirin or any tablet directly on the gum or tooth",
          "Do not use superglue or DIY fixes on a loose crown or filling",
          "Do not delay a knocked-out tooth — every minute outside the mouth lowers the chance of saving it",
        ],
      },
    ],
    takeaway:
      "Dental emergencies are rarely convenient, but quick, correct first aid in the first few minutes can be the difference between saving a tooth and losing it. Save Maxface Dental Care's number for emergencies, not just routine appointments — a same-day call is what actually saves a tooth.",
  },
  {
    slug: "recurring-mouth-ulcers-causes-treatment",
    title: "Mouth Ulcers That Keep Coming Back: Causes, Home Care and When to Worry",
    excerpt:
      "A canker sore usually heals on its own in two weeks — but jhal food, hot cha, sharp teeth and exam-season stress make many people in Bangladesh get them again and again. Here's what actually helps, and when it's not 'just an ulcer.'",
    category: "General Dentistry",
    date: "2026-07-16",
    readTime: "5 min read",
    image: "/images/blog/checkups.jpg",
    imageAlt: "Dentist reviewing a dental X-ray with a patient in the chair",
    intro: [
      "Almost everyone in Bangladesh has had a mouth ulcer (aphthous ulcer) — a small, painful sore inside the cheek, lip or under the tongue that makes even sipping cha uncomfortable. Most heal on their own within one to two weeks, but for many patients they come back again and again, sometimes every month.",
      "At Maxface Dental Care, recurring mouth ulcers are one of our most common complaints — especially during exam season, the hottest months, and Ramadan. The good news: most causes are simple to find and fix once you know what to look for.",
    ],
    sections: [
      {
        heading: "What's actually causing your ulcer",
        list: [
          "A sharp, broken tooth or the rough edge of an old filling constantly rubbing the same spot on your cheek or tongue",
          "Very hot cha or spicy, acidic food — jhal curry, tetul (tamarind), lebu (lime) — irritating an already sensitive mouth",
          "Accidentally biting your cheek while eating quickly, or a rough spot on dentures or braces",
          "Stress and lack of sleep, which is why ulcers often cluster around exams, deadlines and Ramadan fasting",
          "Low iron, vitamin B12 or folate — deficiencies that national nutrition surveys show are common in Bangladesh, particularly among women",
          "Toothpaste containing sodium lauryl sulfate (SLS), a foaming agent that irritates the mouth's lining in some people",
        ],
      },
      {
        heading: "What actually helps it heal",
        paragraphs: [
          "Most ulcers just need time and less irritation — you cannot cure one overnight, but you can stop making it worse.",
        ],
        list: [
          "Rinse with warm salt water (half a teaspoon of salt in a glass of lukewarm water), two to three times a day",
          "Avoid jhal, very hot food and drinks, and acidic fruits like tetul or lebu until it heals",
          "Switch temporarily to an SLS-free toothpaste if ulcers are frequent",
          "A dab of honey or an over-the-counter oral gel can soothe the area — but a sore that keeps forming a thick coating that won't rinse away needs a dentist's look, not a home remedy",
          "Stop probing it with your tongue or fingernail — it only delays healing",
        ],
      },
      {
        heading: "When it's not 'just an ulcer'",
        paragraphs: [
          "A normal aphthous ulcer is painful early and heals within two weeks. Two patterns should never be waited out.",
        ],
        list: [
          "An ulcer that appears in the exact same spot every time — that's not bad luck, it's a sharp tooth or filling edge that needs smoothing, and it will keep recurring until it's fixed.",
          "Any ulcer or patch lasting longer than two to three weeks — especially if it is painless, feels thick or hard-edged, or you use paan, zarda or tobacco — needs a professional oral examination, not more salt water.",
        ],
      },
      {
        heading: "Preventing the next one",
        paragraphs: [
          "If ulcers keep returning, look for the pattern instead of treating each one separately. A dental check-up can find and smooth the sharp tooth or filling edge causing repeat trauma, adjust a denture or brace that's rubbing, and check whether your toothpaste is the trigger. If a deficiency is suspected, your dentist can point you toward a simple blood test rather than guessing.",
        ],
      },
    ],
    takeaway:
      "A mouth ulcer that heals within two weeks and never returns in the same spot is normal — one that keeps coming back or won't heal is your mouth asking for an exam, not more salt water. Book a check-up at Maxface Dental Care and let us find the actual cause.",
  },
  {
    slug: "jaw-fracture-facial-injury-road-accident-bangladesh",
    title: "Jaw Fracture After a Road Accident: What to Do in the First Hour",
    excerpt:
      "A fall from a motorbike or a crowded bus can fracture the jaw or cheekbone — and the first hour of first aid often decides how smooth the recovery is. Here's what to do before you reach a surgeon.",
    category: "Oral Surgery",
    date: "2026-07-20",
    readTime: "6 min read",
    image: "/images/blog/xray.jpg",
    imageAlt: "Dental X-ray image used to assess jaw and facial bone structure",
    intro: [
      "Dhaka's roads are unforgiving — potholed lanes, overloaded buses, and motorbikes weaving through traffic all add up to a steady stream of facial injuries in our chamber. A fall from a bike, a collision at a rickshaw crossing, or being struck while crossing the road can fracture the jawbone or cheekbone, not just cut the skin.",
      "As an Oral & Maxillofacial Surgery practice, treating these injuries is part of our daily work. What a patient (or the people around them) does in the first hour after the accident — before reaching a surgeon — genuinely affects how the healing goes.",
    ],
    sections: [
      {
        heading: "Signs your jaw or facial bones may be fractured",
        list: [
          "Your upper and lower teeth no longer meet the way they used to when you bite down",
          "Pain, swelling or stiffness that makes it hard to open your mouth fully",
          "A visibly uneven or shifted jawline, or a flattened, sunken cheek",
          "Numbness in the lip, chin or cheek on one side",
          "Loose, chipped or missing teeth after the impact",
          "Difficulty speaking clearly or swallowing normally",
        ],
      },
      {
        heading: "First aid before you reach the chamber or hospital",
        paragraphs: [
          "A suspected facial fracture is an emergency, but a few careful steps in the first minutes protect the airway and limit further injury while you arrange transport.",
        ],
        list: [
          "Keep the person calm and sitting upright, leaning slightly forward if there is bleeding, so blood or loose teeth don't block the airway",
          "Support the jaw gently with a hand or a soft cloth wrapped under the chin — don't try to push a shifted jaw back into place yourself",
          "Apply a cold compress to the outside of the face to limit swelling — never press directly on an open wound",
          "Do not give food or water; surgery may be needed soon, and an empty stomach is safer for anaesthesia",
          "If any teeth were knocked out, collect them and bring them along — see our dental emergency first-aid guide for how to keep a tooth alive until you arrive",
          "Go straight to a hospital or a dental chamber with X-ray facilities — do not wait to see if the swelling goes down on its own",
        ],
      },
      {
        heading: "Why this needs an OMFS surgeon, not just a general check-up",
        paragraphs: [
          "The mandible (lower jaw) is one of the facial bones most frequently fractured in road traffic injuries and falls, according to published oral and maxillofacial surgery literature — and a fracture there can be easy to miss on a casual look, especially if the skin isn't broken. A panoramic X-ray (OPG) or CT scan shows exactly where the bone is broken and whether it has shifted, which decides the entire treatment plan.",
          "An Oral & Maxillofacial Surgeon is trained specifically in the jaw, face and mouth, and works alongside your bite and teeth when planning treatment — something a general trauma assessment alone doesn't cover. Getting the bite realigned correctly is as important as healing the bone itself.",
        ],
      },
      {
        heading: "What treatment and recovery actually involve",
        list: [
          "Minor, non-displaced fractures may only need a soft diet and monitoring while the bone heals on its own",
          "Displaced fractures are typically fixed with small titanium plates and screws (open reduction and internal fixation), or in some cases the jaws are temporarily wired or banded together to hold the bite steady while it heals",
          "Healing generally takes four to six weeks, with a strictly soft or liquid diet during that time to protect the repair",
          "Follow-up visits check that the bite has settled correctly and that healing is on track, since a jaw that heals slightly misaligned can cause chewing and jaw-joint problems for years afterward",
        ],
      },
    ],
    takeaway:
      "After any hard impact to the face, don't just treat the visible cut and go home — a jaw or cheekbone fracture can hide behind swelling with no open wound at all. If your bite feels different after an accident, get an X-ray the same day. Maxface Dental Care's Oral & Maxillofacial Surgery team handles facial trauma from assessment through to recovery — call us immediately after any road accident involving the face or jaw.",
  },
  {
    slug: "scaling-professional-teeth-cleaning-myths-facts",
    title: "Scaling (Professional Teeth Cleaning): Myths vs Facts",
    excerpt:
      "\"Scaling makes your teeth loose and thin\" is one of the most repeated warnings in Bangladeshi households — and it keeps people away from the one visit that actually protects their gums. Here's what scaling really does.",
    category: "Preventive Care",
    date: "2026-07-30",
    readTime: "5 min read",
    image: "/images/blog/gum-care.jpg",
    imageAlt: "Dentist holding periodontal scaling instruments used to clean teeth",
    intro: [
      "Ask a patient in our chamber why they've never had their teeth professionally cleaned, and the answer is almost always the same: someone — an uncle, a neighbour, a co-worker — warned them that scaling wears down the teeth, makes them loose, or opens up gaps between them. So they skip it, sometimes for years, and only come in once a tooth is already wobbling.",
      "That fear is understandable, but it has the story backwards. Scaling doesn't damage healthy teeth — it removes the one thing that's already damaging them quietly in the background: hardened plaque sitting along and under the gumline.",
    ],
    sections: [
      {
        heading: "What scaling actually removes",
        paragraphs: [
          "Plaque is the soft, sticky film of bacteria that builds up on teeth every day — this is what your toothbrush is designed to clear. Left in place for a few days, it hardens into calculus (also called tartar): a rough, cement-like deposit that no amount of brushing can remove, because it has essentially bonded to the tooth surface.",
          "Scaling uses a fine ultrasonic vibration (and hand instruments for tight spots) to break this hardened tartar off the tooth and gumline. It cannot cut, thin, or reshape enamel — it isn't designed to, and it physically isn't capable of it. Every dental body worldwide that certifies the procedure — including the ones used to train dentists in Bangladesh — teaches scaling as a safe, non-invasive routine cleaning, not a treatment that removes tooth structure.",
        ],
      },
      {
        heading: "Why teeth can feel 'looser' or gappier right after",
        paragraphs: [
          "This is where the myth actually comes from, and the real explanation is almost the opposite of what people fear. Tartar builds up between and around teeth over months or years, quietly pushing the gum away and filling in small gaps. When it's removed, the gum and the true shape of the tooth are revealed for the first time — the gap was already there, just hidden under a layer of buildup.",
          "Mild sensitivity for a few days afterward is normal too. The tooth root has been covered by tartar for so long that it reacts briefly to hot, cold, or cold air once exposed — a sensitivity toothpaste and a week or two usually settles it completely. None of this means the tooth has been weakened.",
        ],
      },
      {
        heading: "What happens if you keep skipping it",
        list: [
          "Bacteria trapped in tartar keep the gums chronically inflamed, which is what actually causes bleeding — not the brushing",
          "Inflamed gums slowly pull away from the tooth, forming pockets where more bacteria collect",
          "Left untreated, this progresses to bone loss around the root — the real reason otherwise healthy teeth eventually become loose and are lost",
          "Persistent bad breath that no mouthwash fully covers is often tartar and gum inflammation, not something you ate",
        ],
        paragraphs: [
          "The World Health Organization's 2022 Global Oral Health Status Report estimates that severe gum disease affects close to one in five adults worldwide, and it remains one of the leading causes of adult tooth loss — almost always because plaque and tartar were left to build up for years, not because of a scaling visit.",
        ],
      },
      {
        heading: "Why Bangladeshi mouths often need it more, not less",
        paragraphs: [
          "Paan, zarda, gul, and sweetened cha taken several times a day all add to faster tartar buildup and staining — paan and zarda in particular leave a rough, dark deposit that traps plaque even more effectively than tartar alone. For regular users, calculus can build up in months, not years, which is exactly why the chamber sees so many badly infected gums in people who never had a single cleaning.",
          "For most adults, scaling once or twice a year is enough. If you use paan, zarda, gul, or any tobacco product, have diabetes, wear braces, or already have gum disease, your dentist may recommend it every three to four months instead.",
        ],
      },
      {
        heading: "What an actual scaling visit involves",
        paragraphs: [
          "A routine scaling session takes roughly 20–30 minutes, causes little to no pain for most patients, and needs no anaesthesia unless the gums are already badly inflamed. Afterward, teeth typically feel noticeably smoother and look visibly cleaner along the gumline — that's the tartar gone, not enamel lost.",
        ],
      },
    ],
    takeaway:
      "Scaling doesn't wear your teeth down — the tartar it removes is what was wearing your gums down all along, silently, for months. If it's been over a year since your last cleaning, book a scaling appointment at Maxface Dental Care in Malibagh and let a hygienist show you what's actually under that buildup.",
  },
  {
    slug: "ramadan-fasting-oral-health-bangladesh",
    title: "Fasting in Ramadan and Your Teeth: A Dentist's Guide for Bangladeshi Patients",
    excerpt:
      "Does brushing break your fast? Why does your mouth feel worse by afternoon during Roza? Here's what's medically true about fasting and dental care — and when a toothache can't wait for Iftar.",
    category: "Patient Guide",
    date: "2026-08-04",
    readTime: "6 min read",
    image: "/images/blog/hygiene.jpg",
    imageAlt: "Toothbrushes in a glass jar on a clean bathroom counter",
    intro: [
      "Every Ramadan, the same questions come up in our chamber: is it okay to brush while fasting? Why does my mouth feel so dry and my breath so bad by the afternoon? Can a filling or an extraction wait until after Eid? Patients often delay dental care for the whole month out of caution — sometimes unnecessarily, sometimes at real cost to a tooth that needed attention weeks earlier.",
      "None of this needs to be confusing. Most day-to-day dental care fits comfortably around a fasting schedule, and knowing what to do — and what genuinely can't wait — makes Ramadan easier on both your teeth and your mind.",
    ],
    sections: [
      {
        heading: "Does brushing break your fast?",
        paragraphs: [
          "This is the single most common question we hear in Ramadan. The dental fact is simple: brushing itself does nothing to your fast. The concern scholars raise is about swallowing — toothpaste, water, or anything else — not the act of brushing. Most Islamic scholars hold that brushing carefully, without swallowing, does not invalidate the fast, and using a miswak while fasting is a practice with long precedent.",
          "For exact rulings on borderline situations — swallowing a small amount by accident, using flavoured toothpaste, and so on — that is a religious question best answered by your local imam or a fiqh scholar, not your dentist. What we can tell you is the practical, dentist's version: brush gently, spit thoroughly, and avoid swallowing, and you protect both your fast and your teeth.",
        ],
      },
      {
        heading: "Why your mouth feels worse by the afternoon",
        paragraphs: [
          "Saliva does more than keep your mouth comfortable — it constantly washes away food debris and bacteria and neutralises the acid they produce. During a long fast, saliva flow naturally drops, especially by mid-afternoon, so bacteria build up undisturbed and volatile sulphur compounds — the actual cause of bad breath — accumulate faster than usual. This is a normal, temporary effect of fasting, not a sign anything is wrong.",
          "It becomes a problem worth checking when it doesn't match this pattern — breath that is bad even shortly after suhoor, or bleeding gums alongside it. That points to gum disease or tartar buildup underneath, not just fasting, and a scaling appointment (see our guide on scaling myths) usually resolves it.",
        ],
        list: [
          "Brush and clean between your teeth thoroughly after suhoor, before the fast begins",
          "Clean your tongue gently with a tongue scraper or your brush — most bad-breath bacteria live there, not on the teeth",
          "Sip enough water between iftar and suhoor to avoid dehydration, which worsens dry mouth",
          "Cut back on paan, zarda and cigarettes during non-fasting hours in Ramadan — they compound dry-mouth breath significantly",
        ],
      },
      {
        heading: "When to schedule dental treatment during Ramadan",
        paragraphs: [
          "Routine dental work is not off-limits during Ramadan. Examinations, fillings, scaling and even injections of local anaesthesia do not involve swallowing anything and are widely considered acceptable while fasting — dental associations that publish guidance for treating fasting patients agree there is no medical reason to avoid them.",
          "The one genuine complication is bleeding: swallowing blood is generally considered to break a fast, so procedures likely to bleed — an extraction, deep scaling on inflamed gums, oral surgery — are best scheduled for after iftar, or done carefully with the patient positioned to spit rather than swallow. Tell your dentist you are fasting; a good clinician will simply plan around it.",
        ],
      },
      {
        heading: "The one thing that should never wait for Eid",
        paragraphs: [
          "A severe toothache, a facial swelling, or an infection spreading in the jaw is a medical emergency, fasting or not. Untreated dental infection can spread rapidly and, in serious cases, become dangerous — this is not a risk worth carrying for a month out of religious caution. Islamic teaching itself makes allowance for illness during Ramadan; a dentist can treat the emergency, and any question about the fast itself is between you and your religious guidance, not a reason to delay care.",
        ],
      },
      {
        heading: "Iftar and suhoor: the hidden cavity risk",
        paragraphs: [
          "After twelve-plus hours without food, iftar tables in Bangladesh lean sweet and starchy — khejur (dates), piyaju, jilapi, sweet sherbet — often eaten quickly and in quantity. Dates in particular are naturally sugary and sticky, clinging to teeth far longer than a normal meal would. None of this needs to be avoided, but it does mean your teeth face a concentrated sugar exposure right when saliva flow is only just recovering from the day's fast.",
        ],
        list: [
          "Rinse with water or brush 20–30 minutes after iftar, once the initial rush of eating has settled",
          "Avoid falling asleep after suhoor without at least rinsing — hours of sugar sitting on teeth overnight is the worst-case scenario for decay",
          "Where possible, finish iftar with plain water rather than another sweet drink",
        ],
      },
    ],
    takeaway:
      "Brushing does not break your fast, and a real toothache should never wait for Eid — the timing of dental care can almost always be adjusted around Ramadan, but the tooth itself can't wait forever. If something is bothering you this Ramadan, book an appointment at Maxface Dental Care in Malibagh; we'll work around your fasting hours, not the other way round.",
  },
  {
    slug: "cracked-tooth-bad-habits-bangladesh",
    title: "Cracked Tooth Syndrome: The Everyday Habits Silently Fracturing Bangladeshi Teeth",
    excerpt:
      "Chewing ice from your water glass, cracking supari with your molars, opening a bottle cap with your teeth — small habits that can fracture a tooth long before it ever hurts.",
    category: "Restorative Dentistry",
    date: "2026-08-10",
    readTime: "6 min read",
    image: "/images/blog/root-canal.jpg",
    imageAlt: "Modern dental treatment room with dental chair and equipment",
    intro: [
      "Teeth get used as tools more often than people realise: a bottle cap twisted open with the back molars, a stubborn packet torn with the front teeth, a piece of supari (betel nut) cracked directly between the teeth instead of with a shupari-katha (nut cutter). On a hot day, chewing the ice left at the bottom of a glass of water feels harmless. Most of the time, nothing happens. But each of these small impacts can leave a hairline crack in a tooth — invisible, painless, and easy to ignore until it isn't.",
      "Dentists call this cracked tooth syndrome: a crack too fine to see on an X-ray or in the mirror, but real enough to cause sharp, unpredictable pain. It is one of the more commonly missed problems in dentistry precisely because it hides so well, and in a country where biting hard things is part of daily habit, it is far more common than most patients assume.",
    ],
    sections: [
      {
        heading: "Why Bangladeshi teeth are especially exposed",
        paragraphs: [
          "Some of the most common local habits put direct, repeated stress on the same one or two teeth, every single day.",
        ],
        list: [
          "Chewing ice cubes straight from a glass of water — a common way to cool down in Dhaka's heat and humidity",
          "Biting supari or betel nut directly with the back teeth instead of crushing it first with a nut cutter",
          "Opening bottle caps, tearing packets, or snapping thread with the front teeth",
          "Students biting down on pen caps or pencils during exam stress — HSC and admission-test season sees a visible rise in this habit",
          "Roadside muri and chanachur that occasionally hide a small stone or hard grain",
          "Boroi (jujube) and similar fruit eaten quickly, with the hard seed bitten into by accident",
        ],
      },
      {
        heading: "The tell-tale signs of a cracked tooth",
        list: [
          "Sharp pain the instant you bite down on something, which disappears the moment you release the bite — the single most recognisable sign",
          "Pain that comes from one specific spot when chewing, not the whole mouth",
          "Sensitivity to cold or sweet that comes and goes unpredictably, without a visible cavity",
          "No hole or dark spot to see or feel, which makes the problem easy to dismiss as 'nothing'",
          "In some cases, no pain at all in the early stages, even though the crack is already there",
        ],
      },
      {
        heading: "Why 'wait and see' backfires",
        paragraphs: [
          "A crack in a tooth cannot heal itself the way a cut on skin does. Every time you bite on it, the two sides flex slightly and the crack is driven a little deeper. Left long enough, it can reach the pulp — the nerve and blood vessels inside the tooth — causing infection and the kind of throbbing pain that needs a root canal. In the worst cases, the tooth splits and cannot be saved at all.",
          "General dental consensus is clear on this: cracked tooth syndrome tends to get worse, not better, without treatment, and the earlier it is caught, the simpler and cheaper the fix.",
        ],
      },
      {
        heading: "Diagnosis and treatment: what to expect",
        paragraphs: [
          "Because a crack often does not show up clearly on a standard X-ray, diagnosis relies on a careful clinical exam: biting on a special stick to reproduce the pain, staining dye that seeps into the crack line, and magnification to spot what the naked eye misses.",
        ],
        list: [
          "A shallow craze line with no real symptoms: often just monitored, or smoothed and bonded",
          "A confirmed crack causing bite pain: usually treated with a crown, which holds the two sides of the tooth together under the chewing forces that were pulling them apart",
          "A crack that has reached the nerve: needs root canal treatment first, followed by a crown",
          "A crack extending below the gumline or splitting the root: unfortunately often means the tooth cannot be saved, and extraction is the only option",
        ],
      },
      {
        heading: "Protecting your teeth going forward",
        list: [
          "Drink your ice, don't chew it — however tempting on a hot afternoon",
          "Use a proper nut cutter for supari instead of your molars",
          "Keep scissors or a bottle opener within reach instead of reaching for your teeth",
          "If you catch yourself biting pens or clenching under stress, mention it at your next check-up — a night guard protects your teeth the same way it protects a jaw joint",
          "Be extra careful with teeth that already have a large filling or a root canal — they are more brittle and crack more easily than an untouched tooth",
        ],
      },
    ],
    takeaway:
      "If biting down on something gives you a sharp, brief pain that a filling or a cavity doesn't explain, don't wait for it to become a root canal — book an assessment at Maxface Dental Care in Malibagh while a crown can still save the tooth.",
  },
  {
    slug: "dental-crowns-types-cost-lifespan-bangladesh",
    title: "Dental Crowns in Bangladesh: Types, Real Costs, and How Long They Actually Last",
    excerpt:
      "Steel, PFM, or zirconia? A plain-language guide to choosing a dental crown in Dhaka — what each type costs, why cheap ones fail early, and how to make one last for decades.",
    category: "Restorative Dentistry",
    date: "2026-08-17",
    readTime: "6 min read",
    image: "/images/blog/implants.jpg",
    imageAlt: "Dental model showing a crown fitted between natural teeth",
    intro: [
      "Sooner or later, many patients in Bangladesh hear the same sentence from their dentist: \"apnar ekta crown lagbe\" — you need a crown. It usually comes after a root canal, a large broken filling, or a tooth that has cracked from years of hard chewing. The word alone causes anxiety, mostly because of the price tag, and because the options — steel, porcelain, zirconia — are rarely explained clearly before the bill arrives.",
      "A crown is simply a cap that covers a damaged tooth completely, restoring its shape and protecting it from further fracture. Which material is right, what it should reasonably cost in a Dhaka chamber, and why a rushed, cheap crown often costs more in the long run — these are the questions worth understanding before you sit in the chair.",
    ],
    sections: [
      {
        heading: "When a tooth actually needs a crown",
        paragraphs: [
          "A crown is not the default treatment for every damaged tooth — a filling is enough for smaller cavities. Dentists recommend a full crown when a tooth has lost too much of its own structure to hold a normal filling safely, or when it needs protection from the everyday force of chewing.",
        ],
        list: [
          "After a root canal — the tooth loses its blood supply and becomes brittle; a crown holds it together under biting pressure",
          "A large old filling that has cracked or is breaking down at the edges",
          "A tooth fractured by biting something hard — ice, supari, a stone hidden in muri or chanachur",
          "A badly discoloured or misshapen front tooth, for appearance as well as function",
          "Anchoring a bridge, or covering an implant post",
        ],
      },
      {
        heading: "The three crown types available in Dhaka, honestly compared",
        paragraphs: [
          "Almost every chamber in Dhaka offers three broad options, and the price gap between them is the single biggest source of patient confusion.",
        ],
        list: [
          "Metal (stainless steel or chrome-cobalt): the strongest and cheapest option, roughly ৳3,000–5,000 per tooth in most chambers. Rarely used on visible front teeth because of the colour; still a sound, durable choice for a back molar that does the heaviest chewing, or a temporary crown on a child's primary tooth",
          "PFM (porcelain-fused-to-metal): a metal shell with a tooth-coloured porcelain layer bonded over it, typically ৳6,000–12,000 per tooth. Looks natural at first, but the metal margin at the gumline can show as a thin dark line years later as gums recede — a common complaint among patients who chose PFM for front teeth",
          "Zirconia (or other all-ceramic): the most costly, generally ৳12,000–25,000 per tooth depending on the lab and brand, but strong, metal-free, and closest to the natural translucency of enamel — the standard recommendation for front teeth and increasingly used for back teeth too",
        ],
      },
      {
        heading: "Why the cheapest local fix often costs more later",
        paragraphs: [
          "Price pressure pushes some patients toward the lowest bidder — sometimes an unlicensed \"dental technician\" rather than a registered dentist. A poorly fitted crown leaves a gap at the margin that food and plaque pack into every day; the tooth underneath can decay quietly, out of sight, until the crown itself needs to be removed and the tooth is worse off than before.",
          "Betel nut (supari), paan, and zarda chewing add their own local stress: the direct, repeated force on a crowned tooth can loosen a poorly cemented crown or chip a thin porcelain edge faster than normal chewing would.",
        ],
      },
      {
        heading: "How long a crown should really last",
        paragraphs: [
          "Dental associations, including the American Dental Association, generally note that a well-made crown typically lasts 5 to 15 years, and often much longer — 20 to 30 years is realistic — with good oral hygiene and regular check-ups. How long yours lasts depends far more on fit, cementation, and aftercare than on the material alone.",
          "Night-time teeth grinding (bruxism), which dentists in Dhaka report seeing more often in patients under work or exam stress, is one of the fastest ways to wear down or crack a crown early. If you grind your teeth, mention it before the crown is made — a protective night guard afterward protects the investment.",
        ],
      },
      {
        heading: "Looking after a crowned tooth",
        list: [
          "Brush and floss it exactly like a natural tooth — the gumline around the crown margin is the spot most prone to decay and gum irritation, not the crown surface itself",
          "Avoid biting ice, hard supari, or bones directly on a crowned tooth, even though it feels strong",
          "Don't ignore lingering sensitivity to hot or cold weeks after a crown is fitted — it can mean the nerve underneath is under stress and needs a look",
          "Keep your six-month check-up even after the crown feels fine; a loose margin is far cheaper to re-cement early than to treat after decay sets in underneath",
        ],
      },
    ],
    takeaway:
      "A crown is only as good as the fit, the material, and the dentist behind it — the cheapest option in Dhaka is rarely the cheapest choice over ten years. Book a crown consultation with the doctors at Maxface Dental Care in Malibagh, and get a clear, honest recommendation on the material and cost that's right for your tooth.",
  },
  {
    slug: "dry-mouth-xerostomia-causes-relief-bangladesh",
    title: "Dry Mouth: Why It's More Than Just Thirst, and Why Your Cavities Are Increasing",
    excerpt:
      "A constantly dry mouth isn't just uncomfortable — it strips away your natural protection against decay. Common blood pressure and allergy medicines are often the hidden cause.",
    category: "Oral Health",
    date: "2026-08-18",
    readTime: "5 min read",
    image: "/images/blog/sensitive-teeth.jpg",
    imageAlt: "Woman drinking a glass of water to relieve a dry mouth",
    intro: [
      "Many patients tell us the same thing: \"I drink enough water, but my mouth still feels dry and sticky, especially at night.\" A few months later, the same patient is back with three or four new cavities in places they never had trouble before — usually right along the gumline. The two complaints are connected, and the cause is rarely thirst.",
      "Dry mouth, called xerostomia (zeer-oh-STOH-mee-uh) in medical language, means your salivary glands aren't making enough saliva. In Bangladesh, where blood pressure and diabetes medicines are taken by millions and Dhaka's dusty, polluted air pushes many people to breathe through their mouth, it is far more common than most patients realise — and far more damaging to teeth than it feels.",
    ],
    sections: [
      {
        heading: "Why saliva matters more than you'd think",
        paragraphs: [
          "Saliva is not just moisture. It constantly washes food and bacteria off your teeth, neutralises the acid that plaque produces after every meal, and carries calcium and phosphate that quietly repair early, invisible spots of tooth decay overnight. When saliva flow drops, all three of those protections drop with it.",
          "That is why a dry mouth is not simply an annoyance — it is a mouth with its main defence system switched off, even while you keep brushing exactly as before.",
        ],
      },
      {
        heading: "Common causes we see in Bangladeshi patients",
        paragraphs: [
          "The American Dental Association notes that more than 500 commonly prescribed medicines list dry mouth as a side effect — and several of the most-used drug classes in Bangladesh are on that list.",
        ],
        list: [
          "Blood pressure medicines (very widely used given how common hypertension is in Bangladesh) and diabetes medicines",
          "Antihistamines and allergy tablets, taken often because of Dhaka's dust and traffic pollution",
          "Antidepressants and anti-anxiety medicines",
          "Mouth-breathing at night — from a blocked nose, allergies, or Dhaka's poor air quality — dries the mouth even in people on no medicine at all",
          "Simple dehydration during the hot, humid months, or reduced fluid intake while fasting during Ramadan",
        ],
      },
      {
        heading: "Why paan and extra-sweet cha make it worse, not better",
        paragraphs: [
          "The instinctive local response to a dry, sticky mouth is often a piece of paan, a pinch of zarda, or another cup of heavily sweetened cha to \"get some moisture and taste back.\" Both make the underlying problem worse: sugary cha feeds the same bacteria that now have less saliva washing them away, and betel-nut products dry and irritate the oral tissue further while carrying their own, separately serious health risks.",
          "The result we see often in the chamber is a patient with dry mouth, several new cavities forming right at the gumline in a matter of months, and a habit that feels soothing but is actively accelerating the damage.",
        ],
      },
      {
        heading: "Warning signs worth a dental visit",
        list: [
          "Saliva that feels thick, stringy, or simply absent, especially on waking",
          "A burning or raw feeling on the tongue",
          "Cracked lips or sore cracks at the corners of the mouth",
          "Difficulty swallowing dry food like biscuits or muri without water",
          "Bad breath that persists despite normal brushing",
          "New cavities appearing faster than before, particularly near the gumline",
          "Loose-feeling or uncomfortable dentures, for patients who wear them",
        ],
      },
      {
        heading: "What actually helps",
        list: [
          "Sip water steadily through the day rather than drinking a large glass occasionally — little and often keeps the mouth moist",
          "Keep a water bottle at your desk or with you while commuting, rather than reaching for cha when the mouth feels dry",
          "Chew sugar-free gum if available — it stimulates whatever natural saliva flow remains",
          "Never stop or change a prescribed blood pressure, diabetes, or allergy medicine on your own — talk to your physician, who may be able to adjust the timing or dose",
          "Ask your dentist about a high-fluoride toothpaste or an in-chamber fluoride varnish — cavity risk rises sharply with dry mouth, so extra protection matters",
          "Treat a chronically blocked nose so you breathe through your nose, not your mouth, especially at night",
          "If dry mouth persists, book check-ups every three to four months instead of six — new cavities form faster in a dry mouth and are easier to catch early",
        ],
      },
    ],
    takeaway:
      "A dry mouth quietly removes your natural protection against decay — don't mask it with paan or extra sugar in your cha. If your mouth feels persistently dry or you're getting new cavities faster than before, book a check-up at Maxface Dental Care in Malibagh; we'll look for the cause and protect your teeth while it's addressed.",
  },
  {
    slug: "retainer-after-braces-avoiding-relapse-bangladesh",
    title: "Retainers After Braces: Why Stopping Early Undoes Your Treatment",
    excerpt:
      "Braces come off and teeth already start drifting back within days. In Dhaka, patients who skip or lose their retainer are the most common reason we redo orthodontic work that already succeeded once.",
    category: "Orthodontics",
    date: "2026-08-19",
    readTime: "5 min read",
    image: "/images/blog/aligners.jpg",
    imageAlt: "Close-up of a person placing a clear removable orthodontic appliance onto their teeth",
    intro: [
      "The day braces or aligners finally come off feels like the finish line. Across chambers in Dhaka, it's often the appointment patients look forward to most — but it isn't actually the end of treatment. It's the start of the retention phase, and skipping it is the single most common reason a straightened smile drifts back toward where it started.",
      "Teeth are held in the jawbone by a web of elastic ligament fibres (the tissue that anchors a tooth's root to bone) that take months to settle into a new position — and even after they settle, forces from chewing, tongue pressure and ageing keep pushing on teeth for life. A retainer is what holds the result still while that happens.",
    ],
    sections: [
      {
        heading: "Why teeth move back without one",
        paragraphs: [
          "This drift is called relapse, and it isn't a sign the original treatment failed — it's simply how teeth behave once the appliance holding them stops. The American Association of Orthodontists advises that some retainer wear, often lifelong to some degree, is necessary to keep teeth in their corrected position, because the biological forces that first allowed teeth to move never fully switch off.",
          "Relapse can start within days of the braces coming off, well before most patients notice. The lower front teeth — usually the most crowded to begin with — are typically the first to shift.",
        ],
      },
      {
        heading: "The main types of retainers",
        list: [
          "Fixed (bonded) retainer — a thin wire glued behind the lower or upper front teeth, invisible, worn permanently; needs a floss threader or interdental brush to clean underneath it.",
          "Removable clear retainer (Essix-type) — a thin, transparent tray similar to an aligner, worn nightly or as prescribed; easy to keep clean but easy to lose or forget.",
          "Hawley retainer — a wire-and-acrylic plate, adjustable and durable, but more visible and bulkier in the mouth.",
        ],
      },
      {
        heading: "Why retention fails so often in Bangladesh",
        paragraphs: [
          "After spending a significant sum on braces or aligners, many patients start treating the retainer as optional the moment the smile looks right — exactly the moment it matters most.",
        ],
        list: [
          "Wedding or exam-season stress — the retainer gets left in a drawer during the busiest weeks, and relapse begins during exactly the period a patient can least afford to notice.",
          "Wrapped in tissue at a dawat or wedding buffet and cleared away with the rest of the table — one of the most common ways a retainer gets lost.",
          "Humid weather — a retainer left damp in its case without being dried and cleaned properly grows bacterial and fungal buildup faster than in a drier climate.",
          "Left in a hot car, near a stove, or rinsed in cha-temperature hot water — clear plastic retainers warp permanently in heat and lose their fit.",
        ],
      },
      {
        heading: "Caring for a retainer properly",
        list: [
          "Brush it gently with a soft brush and mild soap, or a retainer-cleaning tablet — never toothpaste, which is abrasive enough to scratch and dull clear plastic.",
          "Never rinse or soak it in hot water; lukewarm water only.",
          "Store it in its case the moment it comes out of your mouth — never in a tissue or a pocket.",
          "For a fixed wire retainer, clean underneath it daily with an interdental brush or floss threader, the same way you would floss.",
        ],
      },
      {
        heading: "Signs your teeth are already relapsing",
        paragraphs: [
          "Catching relapse early is far cheaper and simpler to fix than catching it late.",
        ],
        list: [
          "A removable retainer that used to slide in easily now feels tight or needs pressure to seat.",
          "A new gap or overlap you can see, especially on the lower front teeth.",
          "Your bite feels different — the way your upper and lower teeth meet has changed.",
        ],
      },
    ],
    takeaway:
      "A retainer costs a fraction of what braces or aligners cost — wearing it as prescribed is the cheapest insurance on the smile you already paid for. If yours feels tight, is lost, or you're unsure how long to keep wearing it, book a retainer check at Maxface Dental Care in Malibagh before minor drift becomes a redo.",
  },
  {
    slug: "dental-veneers-cost-care-bangladesh",
    title: "Dental Veneers: What They Actually Fix, and Where the 'Smile Design' Trend Goes Wrong",
    excerpt:
      "Instagram has made 'veneers' a household word in Dhaka, but a veneer is a specific fix for specific problems — not a shortcut past healthy teeth. Here's what they can and can't do.",
    category: "Cosmetic Dentistry",
    date: "2026-08-20",
    readTime: "5 min read",
    image: "/images/blog/whitening.jpg",
    imageAlt: "Close-up of a bright, white, evenly aligned smile",
    intro: [
      "Wedding season and social media have turned 'veneers' into one of the most-asked-about words in the chamber. Patients arrive with a screenshot of a celebrity's smile and a request to 'get that' — without always knowing what a veneer actually is, or that it isn't the right fix for every smile.",
      "A veneer is a thin shell bonded to the front surface of a tooth to change its colour, shape or length. It's a real, well-studied dental treatment — but it works on specific problems, and used carelessly, it can permanently damage healthy teeth that never needed it.",
    ],
    sections: [
      {
        heading: "What a veneer actually fixes",
        list: [
          "Deep discolouration that whitening alone can't lighten, including staining from old tetracycline antibiotics or a dead, darkened tooth",
          "Chipped or slightly worn front-tooth edges",
          "Small gaps between front teeth, without full orthodontic treatment",
          "Teeth that are naturally a little short, narrow, or unevenly shaped compared to their neighbours",
        ],
      },
      {
        heading: "Composite vs porcelain: the real trade-off",
        list: [
          "Composite veneers — built up directly on the tooth in one visit, chairside, from a tooth-coloured resin. Lower cost, fully reversible in most cases, but they stain over time (a real concern with frequent cha and curry-heavy meals) and typically need replacing sooner.",
          "Porcelain veneers — custom-made in a lab from a tooth impression, bonded in over two visits. Higher cost, more stain-resistant, and dental literature consistently reports them lasting well over a decade with good care — but a thin layer of enamel is usually shaved off first, which cannot be undone.",
        ],
      },
      {
        heading: "The 'smile design' trend, and where it goes wrong",
        paragraphs: [
          "A rising trend — driven by social media and cut-price 'smile makeover' packages — files down a full row of healthy teeth to fit a uniform veneer shape, regardless of whether those teeth needed anything at all. Once enamel is removed, it does not grow back, and the tooth depends on that veneer, and its replacements, for the rest of its life.",
          "A properly planned veneer case starts with an examination of the bite, gum health and the individual tooth — not a photo. If a dentist offers a full set of veneers without checking any of that, that's a reason to get a second opinion, not book the appointment.",
        ],
      },
      {
        heading: "Living with veneers in daily Bangladeshi life",
        list: [
          "Don't use front teeth to open bottle caps, tear packets, or crack shrimp shells and hard shutki bones — a veneer chips or debonds under exactly this kind of load.",
          "Paan, zarda and gul stain composite veneers and can loosen the bond over time on either type — the chamber will always advise against tobacco products regardless of your dental work.",
          "Porcelain resists staining better than natural enamel, but composite veneers benefit from the same cha and curry habits as natural teeth — rinse with water afterward when you can.",
          "Keep wearing a night guard if one is prescribed for grinding — grinding force is a common cause of veneer fracture.",
        ],
      },
    ],
    takeaway:
      "A veneer should follow an honest look at your teeth and gums, not a screenshot — ask what problem it's actually solving before any enamel is touched. For a consultation on whether veneers, whitening or a simpler fix suits your smile, visit Maxface Dental Care in Malibagh.",
  },
  {
    slug: "teeth-grinding-bruxism-stress-bangladesh",
    title: "Teeth Grinding at Night: How Exam Season and Deadline Stress Are Wearing Down Dhaka's Teeth",
    excerpt:
      "Waking up with a sore jaw or a dull headache isn't always 'just stress' — it can be your teeth grinding against each other all night. Here's how to spot bruxism before it flattens your enamel.",
    category: "TMJ & Jaw Care",
    date: "2026-08-24",
    readTime: "6 min read",
    image: "/images/blog/tmj.jpg",
    imageAlt: "Woman pressing a compress to her painful jaw",
    intro: [
      "A patient came in last exam season with a jaw so sore she could barely open wide enough for an examination. She hadn't been hit or injured — she'd been grinding her teeth in her sleep for months without knowing it, through HSC preparation and a stressful job change.",
      "This habit, called bruxism, is common wherever exam pressure, traffic stress and long work hours pile up — which describes daily life in Dhaka for a lot of people. Left unchecked, it quietly flattens and cracks teeth that would otherwise last a lifetime.",
    ],
    sections: [
      {
        heading: "What bruxism actually is",
        paragraphs: [
          "Bruxism is clenching or grinding your teeth outside of normal chewing — usually without realising it. It can happen at night during sleep (sleep bruxism) or during the day, often unconsciously, while concentrating, driving in traffic, or under deadline pressure (awake bruxism).",
          "A 2013 systematic review published in the Journal of Oral Rehabilitation found that self-reported sleep bruxism affects roughly 8% of adults, with rates measured by muscle activity running higher — meaning it is very likely under-reported, since most people who grind at night have no idea they do it until a partner mentions the sound, or a dentist spots the wear.",
        ],
      },
      {
        heading: "Warning signs you're grinding",
        list: [
          "Waking up with a sore, tight, or tired jaw, or a dull headache near the temples",
          "A partner or family member telling you they hear grinding or clicking sounds at night",
          "Teeth that look shorter, flatter, or more chipped at the edges than they used to",
          "Increased sensitivity to cold water or sweet food as the protective enamel wears thin",
          "Indentations on the inside of your cheeks or a scalloped edge on your tongue",
        ],
      },
      {
        heading: "Why Dhaka life makes it worse",
        paragraphs: [
          "Bruxism has no single cause, but stress and anxiety are the most consistently reported triggers — and exam pressure (SSC, HSC, admission tests), long commutes through Dhaka traffic, and demanding work schedules are exactly the kind of chronic stress linked to it.",
          "Caffeine and nicotine are also known to increase grinding frequency. A late-night cup of strong cha, or paan and zarda use, adds another push on top of an already stressed jaw muscle.",
        ],
      },
      {
        heading: "What happens if it's left untreated",
        list: [
          "Enamel wears away faster than it can be replaced, exposing the softer, more sensitive layer underneath",
          "Existing fillings and crowns crack or come loose under repeated night-time pressure",
          "Chronic jaw muscle tension can develop into TMJ disorder — clicking, locking, or pain when chewing",
          "Some patients develop headaches or ear-area pain that they never connect back to their teeth",
        ],
      },
      {
        heading: "What actually helps",
        list: [
          "A custom-fitted night guard — an acrylic shield made from an impression of your own teeth — absorbs grinding force so your enamel doesn't take the hit. It costs more upfront than a shop-bought 'boil and bite' guard but fits properly and lasts for years.",
          "Managing the underlying stress: even simple steps like winding down without a screen before bed, or cutting late-evening cha, reduce grinding frequency for many patients.",
          "Treating the damage already done — bonding a chipped edge, replacing a cracked filling — before it progresses to a cracked tooth that needs a crown or root canal.",
          "A dental check-up is often how bruxism gets diagnosed in the first place, since the wear pattern on your teeth tells a dentist what months of grinding have looked like, even if you've never noticed a symptom.",
        ],
      },
    ],
    takeaway:
      "If you wake up with a sore jaw or a headache, or someone has told you they hear you grinding at night, don't dismiss it as ordinary stress — it's a habit that permanently wears down teeth. Book a check-up at Maxface Dental Care in Malibagh so we can look at your enamel and fit you for a night guard before the damage adds up.",
  },
  {
    slug: "dental-anxiety-fear-of-dentist-bangladesh",
    title: "Scared of the Dentist? Why Dental Anxiety Is So Common in Bangladesh — and How to Get Past It",
    excerpt:
      "From childhood horror stories about the village 'tooth puller' to a genuine fear of the needle, dental anxiety keeps thousands of people in Dhaka away from care until a small problem becomes an emergency. Here's how to actually get past it.",
    category: "Patient Guide",
    date: "2026-08-31",
    readTime: "6 min read",
    image: "/images/blog/clinic-dhaka.jpg",
    imageAlt: "Empty, calm dental treatment room with a chair by a bright window",
    intro: [
      "A patient recently told us she had been living with a broken back tooth for almost two years. It didn't hurt most of the time, so she kept putting off the visit — but the real reason, she admitted, was that a local practitioner had pulled one of her teeth as a child without any numbing injection at all, and she had been afraid of dental chairs ever since.",
      "Stories like this are common in Bangladesh. Between childhood memories of untrained 'tooth pullers,' parents who threaten misbehaving kids with 'the dentist will pull your tooth out,' and a general fear of injections, a huge number of people delay care for years — and end up needing far more treatment than if they had come in early.",
    ],
    sections: [
      {
        heading: "Why the fear is so common here",
        list: [
          "Childhood extractions by unlicensed local practitioners (not BMDC-registered dentists) — often done with no proper anaesthesia, leaving a lasting association between 'dentist' and pain",
          "Being threatened as children with a visit to the dentist as a punishment, which teaches fear before any real experience happens",
          "The sound of the drill, or the sight of a needle — fear of injections (needle phobia) is extremely common and not something to be embarrassed about",
          "One genuinely bad past experience, sometimes decades ago, that never got replaced by a better one",
        ],
      },
      {
        heading: "What fear actually costs you",
        paragraphs: [
          "Dental fear is a real and well-documented condition, not a character flaw. A 2021 systematic review and meta-analysis pooling dozens of studies from around the world (published in the Journal of Dental Research) estimated that roughly one in three adults globally experiences some degree of dental fear, with a smaller group experiencing severe dental phobia that stops them from seeking care altogether.",
          "The problem is what avoidance does to your mouth in the meantime. A small cavity that would need a five-minute filling today can turn into a root canal in a year, and an extraction after that — each step more invasive, more expensive, and often more uncomfortable than the visit that was originally being avoided.",
        ],
      },
      {
        heading: "Signs your anxiety is affecting your health",
        list: [
          "You've gone years without a check-up, even though you know you should go",
          "You've cancelled or postponed an appointment more than once, even for pain",
          "Just the smell of a clinic or the sound of a dental drill makes your heart race",
          "You're currently in pain but are 'waiting to see if it goes away' rather than booking a visit",
        ],
      },
      {
        heading: "What a good clinic actually does differently",
        list: [
          "Explains every step before doing it — what you'll feel, how long it takes, what the tool is for",
          "Agrees a simple stop signal with you (like raising your hand) so you're always in control and can pause",
          "Uses a topical numbing gel on the gum before any injection, so the needle itself is far less noticeable",
          "Lets you start with something small and low-stress, like a check-up and clean, rather than jumping straight into a big procedure",
          "Never rushes you, and never starts an extraction or root canal within minutes of you sitting down without a proper examination and X-ray first",
        ],
      },
      {
        heading: "How to get past it",
        paragraphs: [
          "Say it out loud at the front desk or to your dentist before treatment starts: 'I'm nervous about this.' It changes how the whole visit is handled, and there's nothing unusual about saying it — most dental teams hear it every day.",
          "Start small. A first visit that's just an examination and a cleaning, with no drilling at all, is often enough to reset years of built-up fear once you see that it isn't what you remembered. Bringing a friend or family member, or listening to music through earphones during treatment, also helps many patients get through it.",
        ],
      },
    ],
    takeaway:
      "Dental fear built from a bad childhood experience is common, understandable, and completely manageable with the right clinic — it should never be the reason a small problem is left to become a big one. Book a simple check-up visit at Maxface Dental Care in Malibagh, tell us you're anxious when you arrive, and let us show you what a calm, unhurried appointment actually feels like.",
  },
  {
    slug: "tooth-extraction-aftercare-dry-socket-bangladesh",
    title: "After a Tooth Extraction: What to Do (and Avoid) to Prevent Dry Socket",
    excerpt:
      "The first three days after a tooth is pulled decide whether you heal smoothly or end up back in the chair with a painful dry socket. Paan, hot cha, and a bumpy rickshaw ride home are bigger risks than most patients realise.",
    category: "Oral Surgery",
    date: "2026-09-03",
    readTime: "6 min read",
    image: "/images/blog/wisdom-tooth.jpg",
    imageAlt: "Panoramic dental X-ray showing all teeth including wisdom teeth",
    intro: [
      "Getting a tooth pulled — whether it's a broken molar, a badly decayed tooth, or an impacted wisdom tooth — is one of the most common procedures done at any dental chamber in Dhaka. Most patients heal without any trouble at all. But a small number come back two or three days later in worse pain than before the extraction, with a burning, throbbing ache and a bad taste in the mouth. That's usually dry socket — and it's almost always caused by something avoidable in the first 72 hours.",
      "In Bangladesh, a few very ordinary habits make dry socket more likely than the textbooks from other countries suggest: paan and zarda use, a habit of gulping hot, heavily sweetened cha, and heading straight back out into Dhaka traffic on a rickshaw or motorbike right after the numbness wears off. None of this is discussed enough at the point of discharge, so here's what actually matters.",
    ],
    sections: [
      {
        heading: "Why the first 24–72 hours decide everything",
        paragraphs: [
          "After a tooth is removed, a blood clot forms in the socket. That clot is not just a scab — it protects the exposed bone and nerve underneath while new gum tissue grows over it. If the clot is dislodged or dissolves too early, the bone and nerve are left exposed to air, food, and bacteria. This is called dry socket (alveolar osteitis), and it is one of the most painful complications in routine dentistry, even though the extraction itself may have been simple.",
          "Oral surgery research consistently shows dry socket is uncommon after routine extractions but far more common after a difficult lower wisdom tooth removal, and that smoking or any form of tobacco use — including smokeless tobacco like zarda and gul — is one of the strongest risk factors identified across studies. The habit of spitting, sucking, or rinsing forcefully in the days right after extraction is just as damaging as smoking, because the suction motion can pull the clot loose.",
        ],
      },
      {
        heading: "Bangladeshi habits that raise your risk without you realising it",
        list: [
          "Paan, zarda, and gul — the chewing, sucking, and repeated spitting motion pulls at the clot, and the tobacco itself slows healing and restricts blood flow to the socket",
          "Hot, heavily sweetened cha sipped soon after the numbness wears off — heat encourages bleeding and swelling, and sipping motion can disturb the clot",
          "Drinking through a straw for juice or a cold drink — the suction is one of the most direct ways to dislodge a fresh clot",
          "Getting straight onto a rickshaw or motorbike in dusty traffic right after the appointment, instead of resting with the head slightly elevated for the rest of the day",
          "Skipping the gauze-biting instructions because the bleeding 'looked like it stopped' — light oozing for a few hours is normal and the pad needs to stay in place with steady pressure",
        ],
      },
      {
        heading: "What to actually do in the first 24 hours",
        list: [
          "Bite firmly on the gauze pad for 30–45 minutes, replacing it with a fresh one if it's soaked through — don't keep peeking to check",
          "Apply an ice pack to the outside of the cheek in 15–20 minute intervals for the first few hours to control swelling",
          "Eat only soft, lukewarm food — khichuri, dal, mashed rice, soft fruit — and chew on the opposite side of the mouth",
          "Take painkillers exactly as prescribed, even before pain sets in, rather than waiting until it becomes severe",
          "Rest at home with your head slightly raised on a pillow; avoid bending down, heavy lifting, or exercise for the rest of the day",
        ],
      },
      {
        heading: "What to avoid for at least 3–4 days",
        list: [
          "No paan, zarda, gul, cigarettes, or any tobacco product — this is the single biggest controllable risk factor",
          "No straws, no spitting, no forceful mouth rinsing — let saliva and liquid drain out naturally instead",
          "No hot tea, hot soup, or spicy or very hard food near the extraction site",
          "No brushing directly over the socket for the first day — gently rinse with lukewarm salt water instead, starting the day after extraction",
          "No poking the socket with your tongue, a toothpick, or a finger, even though the gap feels strange",
        ],
      },
      {
        heading: "When to come back immediately",
        paragraphs: [
          "Mild soreness for two to three days, some swelling, and slight bruising are all normal. What is not normal is pain that gets worse on day two or three instead of better, especially a sharp, radiating ache toward the ear, an empty-looking socket, a foul taste, or bad breath that doesn't improve with rinsing. Those are the classic signs of dry socket, and it needs to be seen and treated — usually with a medicated dressing placed directly in the socket — rather than managed with more painkillers at home.",
        ],
      },
    ],
    takeaway:
      "Most extraction pain fades within two to three days — pain that gets worse instead of better, especially with a bad taste or smell, means the clot has likely been lost and needs prompt treatment, not more painkillers at home. If you've had a tooth removed and something feels wrong, call or visit Maxface Dental Care in Malibagh right away — same-day dry socket treatment takes only a few minutes and brings fast relief.",
  },
  {
    slug: "sinus-toothache-monsoon-vs-cavity-bangladesh",
    title: "Sinus Toothache or Cavity? Why Monsoon Season Confuses the Two in Bangladesh",
    excerpt:
      "Every rainy season, patients walk into the chamber convinced a back tooth needs a filling — when the real problem is a stuffy nose. Here's how to tell a sinus toothache from a real cavity before you start any treatment.",
    category: "Diagnostics",
    date: "2026-09-07",
    readTime: "5 min read",
    image: "/images/blog/xray.jpg",
    imageAlt: "Dentist and patient reviewing a dental X-ray on a monitor beside the chair",
    intro: [
      "From June through September, Dhaka's clinics see a familiar pattern: a patient comes in holding their cheek, sure that an upper back tooth is decayed, only for the exam to show a perfectly healthy tooth. The real cause is sitting one floor up — a blocked, inflamed sinus, common during the humid, waterlogged monsoon months when colds and sinus infections spread easily.",
      "Mixing up the two isn't a small mistake. A patient can end up asking for a filling, or even a root canal, on a tooth that was never the problem — while the actual sinus infection goes untreated. Knowing the difference before you sit in the chair saves you an unnecessary procedure and gets you to the right specialist faster.",
    ],
    sections: [
      {
        heading: "Why a stuffy nose can feel exactly like a toothache",
        paragraphs: [
          "The roots of your upper back teeth — the premolars and molars — sit very close to the floor of the maxillary sinus, the air-filled space behind your cheekbones. In many people, only a thin layer of bone or tissue separates the two. This is basic, well-established dental and ENT (ear-nose-throat) anatomy, not something specific to any one patient.",
          "When the sinus lining swells and fills with mucus during a cold or sinus infection, that pressure presses directly against the nerve endings at the top of those tooth roots. Your brain reads the pressure as tooth pain, even though nothing is wrong with the tooth itself. Dentists call this 'sinus-related toothache,' and it is one of the most common reasons a healthy tooth is mistaken for a decayed one.",
        ],
      },
      {
        heading: "Signs it's your sinuses, not your tooth",
        list: [
          "Several upper back teeth ache at once, on one or both sides — a cavity almost never hurts in more than one tooth at the same time",
          "Pain gets worse when you bend forward, lie down, or climb stairs, because the change in position shifts pressure inside the sinus",
          "You also have a blocked or runny nose, thick nasal discharge, a heavy feeling under the eyes or across the forehead, or a mild fever",
          "The pain is a dull, constant pressure rather than a sharp jab, and it doesn't get worse specifically when you bite down on one tooth",
          "It started around the same time as a cold, flu, or after days of heavy rain and waterlogging in your area",
        ],
      },
      {
        heading: "Signs it's actually a cavity or a tooth problem",
        list: [
          "Only one specific tooth hurts, and you can usually point to it",
          "Sharp pain when biting down, or when the tooth touches something hot, cold, or sweet — like sugary cha or a cold drink",
          "Pain that wakes you up at night, which sinus pressure rarely does",
          "A visible dark spot, hole, or broken piece on the tooth, or swelling and a pimple-like bump on the gum near just that tooth",
          "No cold, nasal congestion, or facial pressure alongside the pain",
        ],
      },
      {
        heading: "Why monsoon makes this worse in Bangladesh",
        paragraphs: [
          "Waterlogged streets, sudden swings between air-conditioned rooms and humid outdoor heat, and crowded indoor spaces during heavy rain all make colds and upper respiratory infections spread faster — a pattern recognised by health authorities everywhere, not just here. More colds and sinus infections during these months naturally means more sinus-related toothaches showing up at the dental chamber, right when patients least expect a 'dental' problem to actually be a nose and sinus problem.",
          "Because the two conditions can look identical to the patient, a dentist needs a proper exam — checking whether one tooth or several are tender, testing each tooth's response to cold and to biting pressure, and taking an X-ray when needed — before agreeing to any filling, root canal, or extraction.",
        ],
      },
      {
        heading: "What to do about it",
        list: [
          "Don't ask for a filling or root canal on a tooth just because it aches — let the dentist test and confirm which tooth, if any, is actually the source",
          "If several upper back teeth ache together with nasal congestion, treat the sinus infection first — steam inhalation, nasal saline rinses, rest, and a doctor's advice on decongestants if needed",
          "If the sinus symptoms clear up but tooth pain remains, that tooth needs a proper dental evaluation next",
          "See a dentist for an exam and X-ray if you're not sure — figuring out which one it is takes a few minutes in the chair and avoids unnecessary treatment",
        ],
      },
    ],
    takeaway:
      "If more than one upper back tooth aches at once and you also have a stuffy nose, facial pressure, or a cold, the cause is very likely monsoon sinusitis, not a cavity — don't agree to a filling or root canal until a proper exam confirms it. Book a check-up at Maxface Dental Care in Malibagh so an accurate exam, and an X-ray if needed, tells you exactly which tooth — if any — actually needs treatment.",
  },
  {
    slug: "dental-bridge-missing-tooth-options-bangladesh",
    title: "Lost a Tooth? Why a Dental Bridge Still Beats the DIY Gap in Bangladesh",
    excerpt:
      "Many patients in Dhaka leave a missing back tooth empty for years to save money, not realising the gap is quietly shifting their whole bite. Here's when a bridge is the right fix — and what it actually costs.",
    category: "Restorative Dentistry",
    date: "2026-09-10",
    readTime: "6 min read",
    image: "/images/blog/implants.jpg",
    imageAlt: "Dental model showing a bridge fixed between two supporting teeth",
    intro: [
      "A missing molar rarely feels urgent. It doesn't show when you smile, chewing adjusts to the other side, and the visit gets postponed — sometimes for years. In chambers across Dhaka, this is one of the most common reasons patients only return once a second, unrelated problem has developed: the teeth next to the gap have tilted, the opposite tooth has over-erupted, and a simple replacement has turned into a bigger, costlier case.",
      "A dental bridge is the oldest and, for many patients, still the most practical way to close that gap — provided it's chosen for the right tooth and made correctly. Understanding how it compares to an implant or a partial denture helps you make that call before the gap causes problems of its own.",
    ],
    sections: [
      {
        heading: "Why an empty gap doesn't stay harmless",
        paragraphs: [
          "Teeth are not fixed in place for life — they lean on each other for support. When one is removed and never replaced, the teeth on either side gradually tilt into the empty space, and the tooth directly above or below it can keep growing (over-erupting) because it no longer meets resistance from an opposing tooth.",
          "Over months to years, this shifts the whole bite. Chewing forces land unevenly on the remaining teeth, food packs into new tight spaces that are hard to clean, and a straightforward single-tooth replacement can turn into orthodontic work plus a restoration. The World Health Organization's 2022 Global Oral Health Status Report notes that untreated tooth loss remains widespread and is closely tied to how oral disease is managed early — timely replacement, not just treatment of the original problem, is part of that picture.",
        ],
      },
      {
        heading: "What a bridge actually is",
        paragraphs: [
          "A fixed bridge replaces one or more missing teeth by anchoring an artificial tooth (the pontic) to crowns placed on the healthy teeth on either side of the gap. Once cemented, it doesn't come out — you clean it in place, like a natural tooth, rather than removing it at night like a denture.",
        ],
        list: [
          "Traditional bridge: crowns go on both neighbouring teeth to hold the pontic in the middle — the most common and most durable option for a back tooth carrying real chewing load",
          "Cantilever bridge: anchored on only one side, used when there's a healthy tooth on just one side of the gap",
          "Maryland (resin-bonded) bridge: a metal or ceramic wing bonded to the back of neighbouring teeth without full crowns — mainly for front teeth under lighter bite force, since it grinds down far less healthy tooth",
        ],
      },
      {
        heading: "Bridge vs. implant vs. leaving it empty — an honest comparison",
        list: [
          "Bridge: faster (often finished in two to three visits over a couple of weeks), typically ৳15,000–35,000 per unit in Dhaka depending on the crown material, but requires shaving down two healthy neighbouring teeth to hold the crowns",
          "Implant: doesn't touch the neighbouring teeth at all and generally lasts longest, but costs considerably more upfront, needs adequate jawbone, and takes several months from placement to a finished crown",
          "Partial denture: the cheapest option and removable, but bulkier in the mouth, and most patients find a fixed bridge more comfortable for everyday chewing",
          "Leaving the gap empty: costs nothing immediately, but risks tilting teeth, an over-erupting opposite tooth, and a harder bite to fix later — the option that looks cheapest but often ends up most expensive",
        ],
      },
      {
        heading: "What makes a bridge fail early in Dhaka chambers",
        paragraphs: [
          "A bridge only lasts as long as the teeth holding it up. Dental associations generally consider 10 to 15 years a realistic lifespan for a well-made, well-maintained bridge — sometimes longer.",
          "Two local habits shorten that considerably: skipping the floss threader or interdental brush needed to clean underneath the pontic, where food and plaque collect out of sight, and heavy paan, supari, or zarda chewing that puts repeated, uneven force on the anchor teeth. A bridge that isn't cleaned underneath develops decay on the abutment teeth first — often silently, since the crowns hide it — and by the time it's noticed, both anchor teeth may need re-treatment along with the bridge itself.",
        ],
      },
      {
        heading: "Looking after a bridge",
        list: [
          "Use a floss threader, interdental brush, or a water flosser daily to clean under the pontic — ordinary floss can't get under a fixed bridge",
          "Avoid biting hard supari, ice, or bones directly on the bridge, since the load transfers entirely to the two anchor teeth",
          "Get the anchor teeth checked at every six-month visit — decay under a bridge crown often shows no pain until it's advanced",
          "Don't wait years to replace a missing back tooth — the sooner it's closed, the less the surrounding teeth have shifted, and the simpler and cheaper the fix",
        ],
      },
    ],
    takeaway:
      "An empty back tooth rarely stays a small problem — it's the neighbouring teeth quietly tilting into the gap that turns a simple bridge into a bigger case a few years later. Visit Maxface Dental Care in Malibagh to have the gap assessed early and get an honest recommendation on whether a bridge, implant, or partial denture fits your tooth, budget, and timeline best.",
  },
  {
    slug: "fissure-sealants-childrens-molars-bangladesh",
    title: "Pit and Fissure Sealants: The Cheap Step That Stops Most Kids' Molar Cavities",
    excerpt:
      "The deep grooves on a child's first back molars trap food a toothbrush can't reach — and that's where most childhood cavities begin. Sealing them takes one sitting and costs far less than the filling that follows if you wait.",
    category: "Preventive Care",
    date: "2026-09-22",
    readTime: "5 min read",
    image: "/images/blog/milk-teeth.jpg",
    imageAlt: "Smiling child showing a full set of teeth",
    intro: [
      "Around age six, most Bangladeshi children get a new tooth at the very back of the mouth that parents often mistake for a milk tooth that will fall out on its own — the first permanent molar. It never gets a replacement, and its chewing surface is covered in narrow pits and grooves that are deeper and tighter than a single toothbrush bristle can reach. Biscuits, chanachur, chocolate and the sugary snacks in a school tiffin box settle right into those grooves and stay there.",
      "This is why the first permanent molars are usually the first adult teeth to decay — often within a year or two of coming in, quietly, at the back of the mouth where a parent rarely looks. A pit and fissure sealant is a thin protective coating painted onto that chewing surface before decay starts. It takes a few minutes, needs no drilling or injection, and costs a fraction of the filling it prevents.",
    ],
    sections: [
      {
        heading: "Why back molars decay first",
        paragraphs: [
          "Front teeth and the sides of molars are smooth and easy to brush clean. The chewing surface of a molar is not — it's shaped like a mountain range of tiny pits and fissures where food and plaque pack in and bristles simply cannot follow. Saliva and fluoride toothpaste can protect smooth surfaces reasonably well, but they struggle to reach the base of a deep, narrow fissure.",
          "Because the first permanent molars erupt around age six, quietly, behind the milk teeth, many parents don't even realise a new adult tooth has arrived — they assume the child still has a full set of milk teeth left to lose. That tooth then goes unnoticed and under-brushed for years, right when its grooves are most vulnerable.",
        ],
      },
      {
        heading: "What a sealant actually is",
        paragraphs: [
          "A sealant is a thin, tooth-coloured resin that the dentist flows into the pits and fissures of a molar's chewing surface and hardens in seconds with a curing light. It physically seals the grooves shut, so food and bacteria can no longer collect where a toothbrush can't clean. There is no drilling and no anaesthesia — the tooth surface is simply cleaned, dried and coated.",
          "The U.S. Centers for Disease Control and Prevention reports that school-age children without sealants have almost three times more cavities in their molars than children with sealants — one of the better-documented figures in preventive dentistry, and the reason sealants are standard practice in school dental programmes in many countries.",
        ],
      },
      {
        heading: "When to get it done",
        list: [
          "First permanent molars: as soon as they erupt, usually around age 6, before any decay has started in the grooves",
          "Second permanent molars: around age 12, the same way",
          "Only sound, decay-free grooves can be sealed — once a cavity has started, the tooth needs a filling instead",
          "Sealants are checked at every six-month visit; they can wear thin over the years and are simply reapplied if needed",
        ],
      },
      {
        heading: "Why it's cheaper to seal than to wait",
        list: [
          "A sealant, done in one short sitting, is a small fraction of the cost of a filling",
          "A small cavity in a molar needs a filling — more time, more cost, and a child who now has to sit still for a local injection",
          "A cavity left too long in a child's tooth can reach the nerve, needing pulp treatment or extraction of a permanent tooth that was supposed to last a lifetime",
          "Losing a permanent molar early in childhood can let neighbouring teeth drift into the space, affecting how the adult teeth eventually line up",
        ],
      },
      {
        heading: "What parents can do",
        paragraphs: [
          "Ask about sealants as soon as your child's first back molar comes in — don't wait for a routine check-up to bring it up, since many parents in Bangladesh have simply never been offered the option. Sealants only protect the chewing surface, though, so brushing twice daily and cutting back on tiffin-box biscuits and carbonated drinks still matters just as much.",
        ],
      },
    ],
    takeaway:
      "A sealant takes minutes and costs far less than the filling it prevents — bring your child to Maxface Dental Care in Malibagh as soon as their first back molar erupts, around age six, to get it sealed before a cavity ever gets the chance to start.",
  },
  {
    slug: "tooth-erosion-acidic-food-tetul-achar-bangladesh",
    title: "Tetul, Achar and Lemon Water: How Acidic Food Is Quietly Wearing Down Your Teeth",
    excerpt:
      "Tooth erosion isn't caused by sugar or germs — it's acid dissolving enamel directly. Fuchka tok, achar, lebu pani and soft drinks do it every day in Bangladesh, and the damage can't grow back.",
    category: "Preventive Care",
    date: "2026-09-28",
    readTime: "6 min read",
    image: "/images/blog/sensitive-teeth.jpg",
    imageAlt: "Woman drinking a glass of cold water",
    intro: [
      "Most people in Bangladesh know sugar causes cavities. Far fewer know about a second, separate way teeth get damaged: dental erosion (acid wear) — the slow dissolving of the hard outer enamel by acid from food and drink, with no bacteria involved at all. Tetul and fuchka tok, achar with every meal, a glass of lebu pani to beat the heat, soft drinks and energy drinks, amra and jolpai makha from the street cart — our food culture is full of sour, acidic favourites.",
      "One sour snack does no harm. The problem is frequency: sipping and snacking on acid all day gives enamel no time to recover. Erosion is painless at first, so most patients only notice it when teeth become sensitive, look yellower, or start chipping at the edges — and by then the lost enamel is gone for good. Enamel does not grow back.",
    ],
    sections: [
      {
        heading: "Erosion is not the same as a cavity",
        paragraphs: [
          "A cavity (tooth decay) happens when plaque bacteria turn sugar into acid in one spot, making a hole. Erosion is different: the acid comes straight from what you eat or drink, and it washes over every tooth surface at once. Instead of a hole, the whole tooth slowly thins and flattens.",
          "It is general dental consensus that enamel starts to dissolve once the mouth becomes more acidic than about pH 5.5. Lemon juice, tamarind, vinegar-based achar and cola-type soft drinks are all far more acidic than that. Saliva neutralises acid and helps enamel re-harden — but only if it is given time between acid hits.",
        ],
      },
      {
        heading: "Common acid sources in a Bangladeshi diet",
        list: [
          "Fuchka and chotpoti tok (tetul water), tamarind chutney and tetul makha",
          "Achar (mango, olive, chalta) — sour fruit plus vinegar or lemon",
          "Lebu pani, lemon in hot water \"for weight loss\", and squeezing lemon over every meal",
          "Soft drinks, energy drinks and packaged fruit juices — including \"diet\" and sugar-free versions, which are just as acidic",
          "Sour street fruit with salt and chilli: kacha aam, amra, jolpai, chalta",
          "Stomach acid: frequent acid reflux (gastric/\"gas\" problems), or repeated vomiting during pregnancy or illness",
        ],
      },
      {
        heading: "Warning signs to look for",
        list: [
          "Teeth sting with cold water, cha or sweets — the protective enamel has thinned",
          "Front teeth look more yellow, because the darker dentine (the inner layer) is showing through",
          "Biting edges of the front teeth look thin, see-through or chipped",
          "Back teeth look flattened, with small shallow dips on their chewing surfaces",
          "Old fillings seem to stand higher than the tooth around them",
        ],
      },
      {
        heading: "How to enjoy sour food without losing enamel",
        list: [
          "Keep acidic food and drinks to meal times instead of sipping or snacking on them all day",
          "Drink soft drinks and juice through a straw, and finish them quickly — don't swish or hold them in the mouth",
          "Rinse with plain water after fuchka, achar or lebu pani to wash the acid away",
          "Wait about 30 minutes to an hour before brushing after anything acidic — brushing softened enamel scrubs it away faster",
          "Use a soft toothbrush and fluoride toothpaste; fluoride helps enamel resist acid",
          "If you have frequent acid reflux or heartburn, get it treated by a doctor — it erodes teeth from the inside",
        ],
      },
      {
        heading: "What a dentist can do",
        paragraphs: [
          "Early erosion can be slowed or stopped with diet changes, fluoride varnish and desensitising toothpaste. Where enamel has already worn thin, tooth-coloured composite bonding can cover and protect sensitive areas. Severe wear may need crowns or veneers — which is exactly why catching it early, when the fix is simple and cheap, matters.",
          "At a check-up the dentist can spot erosion long before you feel it and compare over time whether it is getting worse. Bring an honest list of what you drink and snack on each day — it usually points straight to the cause.",
        ],
      },
    ],
    takeaway:
      "Keep tetul, achar, lebu pani and soft drinks to meal times, rinse with water afterwards, and never brush straight after — and if your teeth are turning sensitive or yellow, book a check-up at Maxface Dental Care in Malibagh to catch erosion before the lost enamel needs costly repair.",
  },
  {
    slug: "thumb-sucking-pacifier-mouth-breathing-child-teeth-bangladesh",
    title: "Thumb-Sucking, Chusni and Mouth Breathing: Childhood Habits That Shape Your Child's Teeth",
    excerpt:
      "A thumb or a chusni is perfectly normal for a toddler — but kept up past age four, or paired with constant mouth breathing, it can push teeth and jaws out of shape. Here's when to relax and when to act.",
    category: "Paediatric Dentistry",
    date: "2026-10-03",
    readTime: "6 min read",
    image: "/images/blog/milk-teeth.jpg",
    imageAlt: "Smiling Bangladeshi child showing his milk teeth",
    intro: [
      "Almost every Bangladeshi family has heard the advice: \"Leave the child alone, the thumb habit will go by itself\" — or the opposite, a nani or dadi putting neem or bitter karela juice on the thumb to stop it. Meanwhile the chusni (pacifier) gets dipped in honey or sugar water to settle a crying baby, and nobody notices that the child sleeps with the mouth open every night.",
      "Sucking is a natural comfort reflex, and in the first few years it does no lasting harm. The trouble starts when the habit carries on while permanent teeth are coming in, or when a blocked nose — common with Dhaka's dust, winter colds and monsoon allergies — turns a child into a full-time mouth breather. These habits can slowly change how the teeth bite and how the jaws grow, and they are far easier to correct early than with braces later.",
    ],
    sections: [
      {
        heading: "When is it normal, and when does it become a problem?",
        paragraphs: [
          "According to the American Academy of Pediatric Dentistry (AAPD), sucking on a thumb, finger or pacifier is normal in infants and young children, and most stop on their own between ages two and four. Up to this point, any small change in the front teeth usually corrects itself once the habit stops.",
          "It is general dental consensus that a strong, frequent habit continuing beyond about age four — and especially once the first permanent teeth erupt around age six — can start to reshape the mouth. How hard and how often the child sucks matters more than simply whether they do.",
        ],
      },
      {
        heading: "Signs the habit is affecting the teeth",
        list: [
          "Open bite — a gap between the upper and lower front teeth even when the back teeth are closed",
          "Upper front teeth flaring forward (\"buck teeth\") or lower front teeth tipping backward",
          "Crossbite — some upper teeth biting inside the lower teeth, often from a narrowed upper jaw",
          "A lisp, or the tongue pushing forward between the teeth when speaking or swallowing",
          "A red, rough or calloused patch on the favourite thumb or finger",
        ],
      },
      {
        heading: "The chusni mistakes we see in Bangladesh",
        list: [
          "Dipping the chusni in honey, sugar, glucose or mishri water — this bathes new milk teeth in sugar and is a common cause of early, fast-spreading decay (early childhood caries)",
          "Giving honey in any form to a baby under 12 months — health authorities including the WHO advise against it because of the risk of infant botulism, a rare but serious illness",
          "Letting the baby sleep all night with a feeder bottle of sweetened milk in the mouth",
          "Cleaning a dropped chusni by putting it in an adult's mouth — this passes cavity-causing germs to the baby",
          "Using a hard, adult-sized or cracked chusni instead of a soft, age-appropriate, one-piece design",
        ],
      },
      {
        heading: "Mouth breathing: the habit nobody notices",
        paragraphs: [
          "A child who breathes mostly through the mouth — snoring, sleeping with lips apart, waking with a dry mouth or drooling on the pillow — is often doing it because the nose is blocked. Common causes are enlarged adenoids or tonsils, allergic rhinitis (a constantly runny or stuffy nose from dust and allergies) and repeated colds.",
          "When the mouth stays open, the tongue rests low instead of against the palate, and over years the upper jaw can grow narrow, with crowded teeth and a long, tired-looking face. A dry mouth also loses saliva's protection, so mouth breathers tend to get more gum inflammation and cavities. The fix starts with the cause: a dentist can spot the signs, and a child specialist or ENT doctor can treat the blocked nose.",
        ],
      },
      {
        heading: "How to help your child stop — gently",
        list: [
          "Start with praise, not punishment: a sticker or star chart for thumb-free days works better than scolding",
          "Notice when the habit happens — boredom, tiredness, watching cartoons on the phone — and give the hands something else to do",
          "Phase out the chusni between ages one and two, starting with daytime use",
          "Skip neem, karela or chilli on the thumb — it can sting the eyes and mouth, and shaming rarely works",
          "For an older child who wants to stop but can't, ask the dentist about a reminder appliance",
          "If your child snores or always breathes through the mouth, get the nose and throat checked rather than waiting for them to \"grow out of it\"",
        ],
      },
    ],
    takeaway:
      "Let a toddler's thumb or chusni be, but never sweeten it with honey or sugar — and if the habit carries on past age four or your child sleeps with the mouth open, book a children's check-up at Maxface Dental Care in Malibagh so the bite can be guided back on track before braces are ever needed.",
  },
  {
    slug: "tooth-fillings-silver-vs-tooth-coloured-bangladesh",
    title: "Tooth Fillings Explained: Silver vs Tooth-Coloured, How Long They Last, and When to Replace Them",
    excerpt:
      "\"Filling korle dant durbol hoye jay\" — a myth that keeps small cavities growing into root canals. Here's what a filling really does, which type suits you, and the signs an old one needs attention.",
    category: "Restorative Dentistry",
    date: "2026-10-05",
    readTime: "6 min read",
    image: "/images/blog/root-canal.jpg",
    imageAlt: "Modern dental treatment room with dental chair and equipment",
    intro: [
      "A filling is the most common treatment in any dental chamber, yet it is surrounded by worry in Bangladesh. Patients ask whether a filling will weaken the tooth, whether the old \"silver\" filling is poisoning them, or whether they can wait until the hole \"gets bigger\" so the filling is worth the money. Many simply skip it because the tooth does not hurt yet.",
      "That delay is expensive. The WHO's Global Oral Health Status Report (2022) found untreated tooth decay in permanent teeth to be the most common health condition in the world. With sugary cha several times a day and biscuits in between, Bangladeshi teeth are no exception — and a cavity that a simple filling could fix today can need a root canal and crown a year later.",
    ],
    sections: [
      {
        heading: "What a filling actually does",
        paragraphs: [
          "Tooth decay (a cavity) is a hole that bacteria make in the tooth by dissolving it with acid. Once the hole has formed, it cannot grow back — brushing and fluoride can stop very early spots, but an open cavity only gets deeper.",
          "A filling stops that. The dentist removes the soft, decayed part, cleans the space and seals it with a strong material, so bacteria and food can no longer get in. It does not weaken a healthy tooth — it is the decay that weakens it. The smaller the cavity when it is filled, the more of your natural tooth is saved.",
        ],
      },
      {
        heading: "The main filling types, compared",
        list: [
          "Composite (tooth-coloured resin) — matches your tooth shade and bonds to the tooth, so less healthy tooth needs to be drilled; the usual choice today for front and back teeth",
          "Amalgam (\"silver\" filling) — a metal mix containing mercury; very durable and low-cost, but dark in colour and needs more tooth removed to hold it in place",
          "Glass ionomer — a tooth-coloured material that slowly releases fluoride; useful for children's milk teeth, cavities near the gum line and as a temporary filling, but less strong for heavy chewing",
          "Inlays/onlays and crowns — made outside the mouth for teeth too damaged for a normal filling; covered in our crowns article",
        ],
      },
      {
        heading: "Is the old silver filling dangerous?",
        paragraphs: [
          "Dental amalgam does contain mercury, which is why many patients worry. The WHO and the FDI World Dental Federation consider existing amalgam fillings safe for most people. In 2020 the US FDA advised that certain higher-risk groups — such as pregnant or breastfeeding women, children under six and people with kidney problems or a mercury allergy — should receive other materials where possible.",
          "Bangladesh is a party to the Minamata Convention on Mercury, the UN treaty that asks countries to phase down the use of dental amalgam, mainly to protect the environment. So tooth-coloured fillings are increasingly the default. But do not have sound old silver fillings drilled out just out of fear — removal releases more mercury vapour and removes more tooth. Replace them only when they are broken, leaking or decayed underneath.",
        ],
      },
      {
        heading: "Signs an old filling needs checking",
        list: [
          "Food getting stuck in the same spot every time you eat",
          "A dark line or shadow at the edge of the filling",
          "A sharp edge that cuts your tongue or cheek, or a piece that has chipped off",
          "Pain on biting, or sensitivity to cold water or hot cha that lingers",
          "A filling more than several years old that has never been checked — decay can start underneath without any pain",
        ],
      },
      {
        heading: "After your filling: what to expect",
        list: [
          "Wait until the numbness wears off (usually 1–3 hours) before eating, so you don't bite your cheek or tongue",
          "Composite fillings are set hard with a blue light in the chamber — you can chew normally once the numbness is gone",
          "Amalgam fillings take time to fully harden, so avoid chewing hard food like supari, bones or chanachur on that side for the first day",
          "Mild sensitivity to cold for a few days is normal; if it keeps getting worse, or the bite feels high, come back so it can be adjusted",
          "A filling seals one cavity, not your mouth — cut down sweet cha between meals and brush twice daily with fluoride toothpaste to avoid the next one",
        ],
      },
    ],
    takeaway:
      "Fill a cavity while it is still small and painless — that is what keeps a tooth out of root canal territory — so book a check-up at Maxface Dental Care in Malibagh to have new cavities and old fillings examined before they start to hurt.",
  },
  {
    slug: "antibiotics-painkillers-toothache-self-medication-bangladesh",
    title: "Antibiotics and Painkillers for Toothache: Why the Pharmacy Strip Doesn't Fix the Tooth",
    excerpt:
      "A strip of antibiotics from the corner pharmacy makes the pain go quiet — then it comes back, worse. Here's what these medicines can and can't do for a tooth, and how to use painkillers safely until you're treated.",
    category: "Patient Guide",
    date: "2026-10-08",
    readTime: "6 min read",
    image: "/images/blog/checkups.jpg",
    imageAlt: "Dentist reviewing a dental X-ray with a patient in the chair",
    intro: [
      "In Bangladesh, the first stop for a toothache is rarely a dentist. It is the pharmacy down the road, where a description of the pain is enough to walk away with a strip of antibiotics and a painkiller — often the same combination a neighbour or relative took last time. Two or three days later the pain settles, the strip goes in a drawer, and the tooth is forgotten until the next attack.",
      "This feels like a cure, but it isn't one. The infection is still inside the tooth, and each round of half-finished antibiotics makes it a little harder to treat — for you and for everyone around you. Understanding what these medicines really do is the first step to saving both the tooth and your money.",
    ],
    sections: [
      {
        heading: "Why the pain comes back after the strip runs out",
        paragraphs: [
          "Most severe toothaches come from decay that has reached the pulp (the soft nerve and blood vessels inside the tooth), or from an abscess (a pocket of pus at the root tip). Inside a tooth, the infected pulp has almost no blood supply of its own, so medicine travelling through the bloodstream can barely reach it.",
          "Antibiotics may calm the infection in the surrounding gum and bone for a while, which is why the swelling and pain ease. But the source — the decayed, infected tooth — stays exactly where it was. Once the tablets stop, the bacteria return, and the next flare-up is often bigger. The only lasting fixes are dental: a filling, a root canal treatment, draining an abscess, or in some cases removing the tooth.",
        ],
      },
      {
        heading: "What antibiotics can and can't do",
        paragraphs: [
          "The American Dental Association's 2019 clinical guideline on dental pain and swelling advises that, for most adults with a toothache from an inflamed nerve or a localised abscess, antibiotics should not be given at all — because they don't help, and the right dental treatment does. Antibiotics are reserved for infections that are spreading, cause fever or swollen glands, or for patients whose immunity is weak, and even then they go alongside treating the tooth, not instead of it.",
          "There is a bigger cost too. The WHO lists antimicrobial resistance — bacteria evolving so that antibiotics no longer kill them — among the top global public health threats. Taking antibiotics when they aren't needed, or stopping after a few tablets, is exactly how resistance grows. In a country where antibiotics are still easy to buy without a prescription, every unnecessary strip adds to the problem.",
        ],
      },
      {
        heading: "Self-medication mistakes we see every week",
        list: [
          "Buying antibiotics on the pharmacist's guess, without anyone examining the tooth",
          "Stopping after two or three days because the pain is gone, then keeping the rest \"for next time\"",
          "Taking a relative's leftover tablets, or a different antibiotic each time the pain returns",
          "Putting an aspirin or any tablet directly on the gum — it causes a painful chemical burn and does nothing for the tooth",
          "Taking painkillers on an empty stomach, or doubling the dose because one tablet \"isn't working\"",
          "Mixing paracetamol with cold and fever remedies that already contain paracetamol, without realising it",
          "Living on pills for weeks, until a tooth that needed a simple filling now needs a root canal or extraction",
        ],
      },
      {
        heading: "Using painkillers safely until you're treated",
        list: [
          "Painkillers are for short-term relief while you arrange treatment — they treat the pain, not the cause",
          "The ADA's guidance favours anti-inflammatory painkillers such as ibuprofen, alone or with paracetamol, for most dental pain — ask a doctor or dentist which suits you",
          "Take ibuprofen and similar anti-inflammatories after food, not on an empty stomach; avoid them if you have a stomach ulcer, kidney disease, are in late pregnancy or take blood thinners, unless a doctor says otherwise",
          "Never take more paracetamol than the label allows — for adults, generally no more than 4 g in 24 hours — as an overdose can seriously damage the liver",
          "Use a cold compress on the cheek and rinse gently with warm salt water; avoid heat on a swollen face",
          "If you need painkillers for more than two or three days, the tooth needs a dentist, not a bigger dose",
        ],
      },
      {
        heading: "Danger signs: go for treatment today",
        paragraphs: [
          "A tooth infection can occasionally spread into the face and neck, and this is a medical emergency. If you notice any of the signs below, seek care the same day — at a dental chamber, or at a hospital emergency department if it is late at night or you are struggling to breathe or swallow.",
        ],
        list: [
          "Swelling that is spreading towards the eye, under the jaw or into the neck",
          "Fever, chills or feeling generally unwell along with the toothache",
          "Difficulty swallowing, breathing or opening the mouth",
          "Swelling that keeps growing despite antibiotics",
        ],
      },
    ],
    takeaway:
      "Antibiotics and painkillers only buy time — the infection lives inside the tooth and only dental treatment removes it — so instead of buying another strip, book an appointment at Maxface Dental Care in Malibagh and have the tooth properly treated while it can still be saved.",
  },
  {
    slug: "miswak-neem-charcoal-gul-traditional-teeth-cleaning-bangladesh",
    title: "Miswak, Neem Datun, Charcoal and Gul: Which Traditional Teeth Cleaners Are Safe?",
    excerpt:
      "Nani swore by kayla, many still chew a miswak, and the supermarket now sells black charcoal paste. Here's which traditional cleaners actually protect your teeth — and one \"tooth powder\" that is really tobacco.",
    category: "Preventive Care",
    date: "2026-10-20",
    readTime: "6 min read",
    image: "/images/blog/hygiene.jpg",
    imageAlt: "Toothbrushes in a glass jar on a clean bathroom counter",
    intro: [
      "In Bangladesh, teeth have been cleaned with far more than a plastic brush. In the village, grandparents rubbed their teeth with kayla (coal powder), chhai (ash) or salt. Many people still chew a neem datun or use a miswak every morning. And supermarket shelves in Dhaka now carry charcoal toothpaste and herbal tooth powders promising a whiter, \"natural\" smile.",
      "Some of these are genuinely useful, some do slow damage, and one is outright dangerous. The difference matters, because what you clean your teeth with twice a day, for decades, decides whether you keep them. Here is an honest look at each one — and what should actually be in your routine.",
    ],
    sections: [
      {
        heading: "Miswak and neem datun: helpful, but not enough on their own",
        paragraphs: [
          "Miswak (a chewing stick from the Salvadora persica tree) and neem datun (a fresh neem twig) are among the oldest toothbrushes in the world. Both contain natural compounds that act against bacteria, and when the tip is chewed into soft bristles and used carefully, they can remove plaque (the sticky layer of bacteria on teeth) from the outer surfaces quite well.",
          "Their weakness is what they don't do. A stick cannot clean well between teeth or behind the back molars, and it does not give the cavity protection that fluoride toothpaste does. So a miswak is a fine extra — after midday prayers, or while travelling — but it should sit alongside brushing with fluoride toothpaste morning and night, not replace it.",
        ],
        list: [
          "Peel back about 1 cm of bark and chew the tip until soft bristles form",
          "Brush gently along the gum line — scrubbing hard with a stiff stick pushes the gums back",
          "Cut off the used tip every day or two so old, bacteria-laden bristles don't stay in your mouth",
          "Keep it dry and in the open air, not in a closed, damp box where mould can grow",
        ],
      },
      {
        heading: "Coal, ash and salt: the slow sandpaper",
        paragraphs: [
          "Kayla, chhai and coarse salt make teeth feel clean because they are scraping them. They are highly abrasive (rough enough to wear away the tooth surface). Rubbed on with a finger every day for years, they grind down enamel (the hard outer layer of the tooth) and push the gums back, exposing the softer root underneath.",
          "The result is something we see in the chamber regularly: notched, yellowish, sensitive teeth near the gum line, with gums that have shrunk away. Worn enamel does not grow back. Salt with mustard oil (lobon-sorisher tel) is gentler, but it still does nothing to protect against cavities.",
        ],
      },
      {
        heading: "Charcoal toothpaste and herbal tooth powders",
        paragraphs: [
          "Black charcoal toothpaste is sold in Dhaka as a natural whitener. A 2017 literature review in the Journal of the American Dental Association found there was not enough clinical or laboratory evidence to back up the safety and effectiveness claims made for charcoal toothpastes and powders. Charcoal can lift some surface stain from cha and paan, but it is abrasive, many products contain little or no fluoride, and the black particles can settle into the edges of fillings and along the gum line.",
          "Herbal tooth powders (dant majon) vary widely — some are gentle, others coarse. The simple test is the label: if fluoride is not listed in the ingredients, the product is not protecting you from cavities, however natural it sounds.",
        ],
      },
      {
        heading: "Gul is not a tooth powder — it is tobacco",
        paragraphs: [
          "Gul is powdered tobacco. In Bangladesh it is commonly rubbed on the teeth and gums as if it were a tooth powder, especially by women in rural areas, and many users genuinely think of it as a teeth cleaner. But the nicotine passes straight through the gum into the blood, which makes it highly addictive.",
          "Smokeless tobacco such as gul, zarda and sadapata is a major cause of gum disease and mouth cancer, and it is widespread: the Global Adult Tobacco Survey (GATS) 2017 found that about one in five adults in Bangladesh uses smokeless tobacco. If someone in your family \"cleans\" their teeth with gul every morning, they are not cleaning — they are taking tobacco. Quitting is hard because of the nicotine, so ask a doctor or our team for support, and have any white or red patch, or a sore that won't heal, checked without delay.",
        ],
      },
      {
        heading: "What actually belongs in your routine",
        paragraphs: [
          "Fluoride toothpaste is the best-proven way to prevent cavities at home — in 2021 the WHO added it to its Model List of Essential Medicines. A soft brush and a tube of fluoride paste cost far less than a single filling.",
        ],
        list: [
          "A soft-bristled toothbrush, replaced every 3–4 months or sooner if the bristles splay (the American Dental Association's advice)",
          "Fluoride toothpaste for adults and children over six — check the label for sodium fluoride, sodium monofluorophosphate or stannous fluoride, ideally 1,000–1,500 ppm",
          "Brush for two minutes twice a day — the last brush before bed is the most important",
          "Spit out the foam but don't rinse with water, so the fluoride keeps working",
          "Children under three: a rice-grain smear of fluoride toothpaste; ages three to six: a pea-sized amount, with an adult doing the brushing",
          "Miswak or datun as a daytime extra if you like it — but never coal, ash or gul",
        ],
      },
    ],
    takeaway:
      "Keep the miswak if you love it, but never let coal, ash or gul near your teeth — make a soft brush and fluoride toothpaste your twice-daily habit, and book a check-up at Maxface Dental Care in Malibagh so any wear, sensitivity or gum recession from old habits is caught early.",
  },
  {
    slug: "baby-teething-fever-myths-safe-relief-bangladesh",
    title: "Baby Teething: Is the Fever Really From the Tooth? Safe Relief and Myths to Drop",
    excerpt:
      "In Bangladeshi homes, almost every fever or loose stool in a baby gets blamed on \"dant uthche.\" Here's what teething really does, what it doesn't, and which popular remedies are not safe.",
    category: "Paediatric Dentistry",
    date: "2026-10-22",
    readTime: "6 min read",
    image: "/images/blog/milk-teeth.jpg",
    imageAlt: "Smiling Bangladeshi child showing his milk teeth",
    intro: [
      "When a baby in Bangladesh turns cranky, drools, feels warm or has loose stools, someone in the family almost always says the same thing: \"Dant uthche\" — a tooth is coming. Nani nods, a tabiz goes on a black thread around the neck, and a little honey gets rubbed on the gums.",
      "Teething is real, and it can make a baby miserable for a few days. But it is blamed for far more than it actually causes — and in a country where diarrhoea, pneumonia and, every monsoon and autumn, dengue still put young children in hospital, that mistake can delay care for a genuinely sick child. Here is what teething really looks like, what it doesn't do, and how to soothe it safely.",
    ],
    sections: [
      {
        heading: "What normal teething looks like",
        paragraphs: [
          "Most babies get their first tooth at around six months, though anywhere from four to twelve months is normal. The lower front teeth usually come first, followed by the upper front teeth. By about age three, most children have all 20 milk teeth (primary teeth).",
          "A well-known 2000 study in the journal Pediatrics, which followed 125 babies through 475 new teeth, found that teething symptoms cluster in the few days just before and after a tooth breaks through the gum. Those symptoms were mild — and they did not include high fever.",
        ],
        list: [
          "Extra drooling, sometimes with a mild rash on the chin from the wet skin",
          "Biting and chewing on fingers, toys or anything within reach",
          "Rubbing the gums, or pulling at the ear on the same side",
          "Fussiness and broken sleep for a few nights",
          "A swollen, red or slightly bluish bump on the gum where the tooth is coming",
          "Eating a little less solid food for a day or two",
          "At most, a slight rise in temperature — not a real fever",
        ],
      },
      {
        heading: "\"Dant uthche\" is not an explanation for every illness",
        paragraphs: [
          "Paediatric bodies such as the American Academy of Pediatrics are clear that teething does not cause high fever or diarrhoea — if those appear, look for another cause. Babies start teething at the same age they begin crawling, putting everything in their mouths and losing the protective antibodies they got from their mother, so infections are common in exactly this window. The tooth and the illness simply arrive at the same time.",
          "In Bangladesh this mix-up is risky. Diarrhoea can dehydrate a small baby within hours, and a fever during dengue season needs proper assessment, not a wait-and-see because \"it's only a tooth.\" Take your baby to a doctor — rather than settling for the teething explanation — if you notice:",
        ],
        list: [
          "Any fever (38°C or more) in a baby under three months, 39°C or more in an older baby, or a fever lasting more than two days",
          "Watery stools more than a few times a day, or signs of dehydration: fewer wet nappies, a dry mouth, a sunken soft spot on the head, crying without tears",
          "Fast or difficult breathing, a cough that won't settle, or unusual sleepiness",
          "A rash with fever, refusing breastfeeds or food, or repeated vomiting",
          "Swelling of the face, or pus on the gum",
        ],
      },
      {
        heading: "Popular remedies that are better left out",
        paragraphs: [
          "Many teething remedies passed around family WhatsApp groups and pharmacy counters are, at best, useless — and some carry real risk.",
        ],
        list: [
          "Honey on the gums: honey can carry the spores that cause infant botulism, a rare but serious paralysing illness, so it should not be given to babies under one year — not on a dummy, not on the gums, and not as \"mukhe modhu\" after birth",
          "Numbing gels with benzocaine: in 2018 the US Food and Drug Administration (FDA) warned against benzocaine teething products for children under two, because they can cause methaemoglobinaemia, a dangerous blood condition that cuts how much oxygen the blood carries. Gels also wash away with drool within minutes",
          "Amber necklaces, or a tabiz on a thread around the neck: in 2018 the FDA warned that teething necklaces and bracelets can cause choking and strangulation. Anything tied around a baby's neck, or small beads they can bite off, is a hazard — especially during sleep",
          "Homeopathic teething tablets: in 2016 the FDA told parents to stop using them after reports of serious reactions, and some were later found to contain inconsistent amounts of belladonna, a toxic plant substance",
          "Hard biscuits, raw carrot pieces or a chicken bone to gnaw on: babies can bite off a piece and choke",
          "Sugar, sweetened gripe water or biscuits to stop the crying: they comfort for a moment but feed the bacteria that cause cavities in brand-new teeth",
          "Cutting or hard rubbing of the gum to \"help the tooth out\": it risks infection and does not make the tooth come any faster",
        ],
      },
      {
        heading: "What actually helps",
        paragraphs: [
          "Teething pain usually settles once the tooth breaks through. Until then, simple, clean comfort works best.",
        ],
        list: [
          "Wash your hands and gently rub the sore gum with a clean finger for a minute or two",
          "Give a solid rubber teething ring chilled in the fridge — not the freezer, which makes it hard enough to hurt the gum",
          "Let the baby chew on a clean, damp cotton cloth (a soft gamchha corner works) cooled in the fridge, while you watch",
          "Wipe drool off the chin often and pat it dry to prevent a rash",
          "Extra cuddles, and keeping to the usual feeding and sleep routine",
          "If the baby is clearly in pain, ask a doctor or pharmacist for the correct paracetamol syrup dose for your child's age and weight — never guess the dose, and never give a child aspirin",
        ],
      },
      {
        heading: "The first tooth is also the first toothbrush",
        paragraphs: [
          "Teething is a good reminder that tooth care starts the day the first tooth appears — not when the child starts school. Milk teeth can decay within months, especially with night-time bottle feeds or sweet snacks.",
        ],
        list: [
          "Before teeth appear, wipe the gums once a day with a clean, soft, damp cloth",
          "From the first tooth, brush twice a day with a soft baby brush and a rice-grain smear of fluoride toothpaste",
          "Don't put the baby to sleep with a bottle of milk, juice or sugar water",
          "Book a first dental visit by the first birthday, as the American Academy of Pediatric Dentistry recommends — a short, gentle check that is mostly advice for parents",
          "If no tooth has appeared by around 18 months, or teeth come in discoloured, chipped or very crowded, have them checked",
        ],
      },
    ],
    takeaway:
      "Teething brings drool, chewing and a few grumpy nights — not high fever or diarrhoea — so treat those as illness, skip the honey, numbing gels and neck threads, and when the first tooth arrives, book your baby's first gentle check-up at Maxface Dental Care in Malibagh.",
  },
  {
    slug: "food-stuck-between-teeth-toothpick-floss-bangladesh",
    title: "Food Stuck Between Teeth After Biryani and Beef? Toothpicks, Floss and When the Gap Needs a Dentist",
    excerpt:
      "After every dawat, out come the toothpicks — and sometimes the safety pin. Here's why meat keeps getting trapped in the same spot, what to clean with instead, and when that gap is a problem only a dentist can fix.",
    category: "Gum Care",
    date: "2026-10-26",
    readTime: "6 min read",
    image: "/images/blog/gum-care.jpg",
    imageAlt: "Dentist holding periodontal examination instruments",
    intro: [
      "Kacchi at a wedding, beef bhuna at Eid, a plate of tehari after Friday prayers — in Bangladesh, a good meal often ends with a toothpick from the restaurant counter. If that doesn't work, people reach for whatever is nearby: a safety pin, a matchstick, a hairpin, the corner of a bill. Getting that stubborn piece of meat out feels like a small victory.",
      "Occasional food stuck between teeth is normal. But if it happens in the same spot after almost every meal, your mouth is telling you something — usually that there is a gap, a cavity or a broken filling that shouldn't be there. And the way most of us dig it out can quietly injure the gum. Here is what is really going on, and how to clean safely.",
    ],
    sections: [
      {
        heading: "Why food gets trapped in the same place every time",
        paragraphs: [
          "Healthy neighbouring teeth touch each other tightly. Dentists call this the \"contact point\", and it stops food from being pushed down into the gum when you chew. When that contact opens up, stringy foods like beef, mutton, chicken and shak fibres get wedged into the gap with every bite. Dentists call this \"food impaction\".",
          "Common reasons the contact opens up include:",
        ],
        list: [
          "A cavity between two teeth, which hollows out the side of the tooth",
          "A filling or crown that has cracked, worn down or was never shaped to touch the next tooth",
          "A missing tooth that was never replaced — the teeth around it slowly tip and drift, opening new gaps",
          "Gum recession (the gum shrinking back), often from gum disease or years of hard brushing, which leaves small triangular spaces near the gum line",
          "Teeth that have shifted with age, crowding or an uneven bite",
        ],
      },
      {
        heading: "What trapped food does if it stays",
        paragraphs: [
          "A piece of meat left between teeth is not just annoying. Within hours, the bacteria in plaque (the sticky, soft film that builds up on teeth) start breaking it down. That produces acid, which attacks the tooth, and toxins that inflame the gum.",
          "The result is usually a sore, swollen, bleeding spot between two teeth, a bad taste or bad smell, and — if it keeps happening — a cavity in the side of the tooth or deeper gum damage. Occasionally, a food particle or a splinter pushed under the gum leads to a gum abscess (a painful pocket of pus) that needs urgent treatment.",
        ],
      },
      {
        heading: "Toothpicks, pins and matchsticks: what goes wrong",
        paragraphs: [
          "A toothpick used gently, once in a while, at the edge of the gum is unlikely to cause harm. The trouble is how we usually use them — hard, deep and every day, and often with objects that were never meant to go in the mouth.",
        ],
        list: [
          "Wooden toothpicks can splinter, and a tiny sliver left under the gum can cause swelling and infection",
          "Digging pushes food deeper towards the root instead of lifting it out",
          "Forcing a toothpick into the same gap every day can widen it and push the gum back further",
          "Safety pins, hairpins and needles easily scratch the gum and the tooth surface, and are not clean",
          "Matchsticks and paper are not hygienic and leave fibres behind",
          "Picking at a sore spot hides the real problem — the gap or cavity keeps getting worse",
        ],
      },
      {
        heading: "Better ways to clean between your teeth",
        paragraphs: [
          "A toothbrush cleans the front, back and biting surfaces of teeth, but it cannot reach between them. That is why dental bodies, including the American Dental Association, recommend cleaning between the teeth once a day. A 2019 Cochrane review, which pooled many clinical trials, found that using floss or interdental brushes in addition to brushing may reduce gum inflammation more than brushing alone. The evidence quality was rated low, but the general advice from dentists is consistent: brushing alone misses these surfaces.",
          "Most of these are available at pharmacies and superstores in Dhaka, and a pack lasts weeks.",
        ],
        list: [
          "Dental floss: slide it gently between two teeth, curve it into a \"C\" shape around each tooth and move it up and down — don't snap it into the gum",
          "Floss picks (a short piece of floss on a plastic handle): easier for beginners, older family members and after meals outside home",
          "Interdental brushes (tiny bottle-brush-like brushes): the best choice for wider gaps, under bridges and around braces — pick a size that fits snugly without forcing",
          "Water flosser (a device that sprays a thin jet of water): useful for people with braces or bridges, but optional",
          "Rinsing with plain water straight after a meat-heavy meal helps loosen bits until you can clean properly",
          "If a piece won't come out, try floss with a small knot tied in it, then leave it and brush — don't keep digging",
        ],
      },
      {
        heading: "When the gap needs a dentist, not a toothpick",
        paragraphs: [
          "Food impaction is often a sign of a problem a toothpick cannot fix. A dentist can find the cause — sometimes with a small X-ray, because cavities between teeth are often invisible from outside — and close the gap with a new filling, a reshaped crown, or by replacing a missing tooth.",
          "Book a dental visit if you notice:",
        ],
        list: [
          "Food getting stuck in the same spot after most meals",
          "A gap that has appeared or widened recently, or a filling that feels rough or broken",
          "Gum that is swollen, painful or bleeds every time you clean that spot",
          "A bad taste, bad smell or pus from between two teeth",
          "Something lodged under the gum — a splinter, a husk or a bone fragment — that you can't remove within a day",
          "Note: a fish bone (for example from ilish) stuck in the throat rather than the gum is a medical emergency — go to a hospital, not a dental chamber",
        ],
      },
    ],
    takeaway:
      "If food gets trapped in the same spot after every meal, put down the toothpick and safety pin, switch to floss or an interdental brush tonight — and book a check-up at Maxface Dental Care in Malibagh so we can find and fix the gap that keeps catching it.",
  },
  {
    slug: "heart-disease-bp-blood-thinners-dental-treatment-bangladesh",
    title: "Heart Patient, High BP or on Blood Thinners? How to Get Dental Treatment Safely",
    excerpt:
      "Many people in Bangladesh quietly stop their Ecosprin or skip their BP tablet before a tooth extraction — and that can be more dangerous than the treatment itself. Here's what to tell your dentist, what not to stop, and why heart patients need their teeth looked after more, not less.",
    category: "Patient Guide",
    date: "2026-10-29",
    readTime: "6 min read",
    image: "/images/blog/checkups.jpg",
    imageAlt: "Dentist reviewing a dental X-ray with a patient in the chair",
    intro: [
      "In almost every Bangladeshi family there is someone with a thick prescription file — a father on BP tablets, an uncle who had a stent at a Dhaka heart hospital, a mother on blood thinners after a valve operation. When that person gets a toothache, the advice from relatives comes fast: \"Stop the aspirin for a week before the tooth is pulled\", or \"Heart patients shouldn't take the dentist's injection\". So the tooth is ignored for months, or the medicine is stopped without asking anyone.",
      "Both choices carry real risk. The good news is that heart and blood pressure problems almost never mean you can't have dental treatment — they mean your dentist needs the full picture and plans around it. Here is how to make your visit safe.",
    ],
    sections: [
      {
        heading: "Bring the whole file, not just the toothache",
        paragraphs: [
          "Your dentist can only plan safely around what they know. Before any treatment — especially an extraction, scaling or gum surgery — tell them about every heart or blood condition and every medicine, including ones you take \"only sometimes\". The easiest way is to bring your prescription file or a photo of your medicine strips on your phone.",
          "Make sure your dentist knows if you have or take:",
        ],
        list: [
          "High blood pressure, and what your usual reading is",
          "A previous heart attack, angina (chest pain from the heart), a stent or bypass surgery — and roughly when",
          "A replaced or repaired heart valve, rheumatic heart disease, or a past infection of the heart lining (endocarditis)",
          "A pacemaker or other heart device",
          "Any blood thinner: aspirin (for example Ecosprin), clopidogrel, ticagrelor, warfarin, rivaroxaban, apixaban, dabigatran",
          "Diabetes, kidney disease or a bleeding disorder, which also change how treatment is planned",
        ],
      },
      {
        heading: "Blood thinners: don't stop them on your own",
        paragraphs: [
          "Blood thinners are prescribed to stop clots that cause heart attacks and strokes. If you stop them yourself — especially within months of a stent — the risk of a clot can rise sharply, and that is far more dangerous than a little extra bleeding from a tooth socket.",
          "For most routine dental work, including simple extractions, guidance such as the Scottish Dental Clinical Effectiveness Programme (SDCEP) guideline on patients taking anticoagulants or antiplatelet drugs advises that aspirin and clopidogrel are usually continued. The dentist controls bleeding locally instead — with stitches, a dissolving dressing in the socket and firm pressure with gauze.",
        ],
        list: [
          "Aspirin or clopidogrel: usually continued for fillings, scaling and simple extractions",
          "Warfarin: your INR (a blood test that shows how thin your blood is) is usually checked shortly before an extraction — ideally within 24 hours — so bring a recent report",
          "Rivaroxaban, apixaban, dabigatran: for some procedures the dentist may ask you to delay or skip one dose — only follow this on your dentist's or cardiologist's specific advice",
          "Never stop or change a blood thinner because a relative, pharmacy or another patient told you to",
          "After treatment, avoid ibuprofen and similar painkillers unless your doctor approves — they can add to bleeding; paracetamol is usually the safer choice",
        ],
      },
      {
        heading: "High blood pressure and the dental chair",
        paragraphs: [
          "High blood pressure is very common in Bangladesh, and many people only discover it when a reading is taken at a clinic. A common fear is that the dental anaesthetic (the numbing injection) is dangerous for BP patients because it contains a small amount of adrenaline. In people whose BP is reasonably controlled, standard dental doses are generally considered safe, and a dentist can choose a limited dose or a different anaesthetic when needed. Pain and anxiety without numbing push blood pressure up more.",
        ],
        list: [
          "Take your usual BP and heart tablets on the morning of treatment, with your normal breakfast",
          "Don't skip a tablet \"to be safe\" — that is exactly when BP rises",
          "Ask for your BP to be checked before treatment; good chambers do this for patients with known hypertension",
          "If the reading is very high (around 180/110 or above), non-urgent treatment is usually postponed and you are sent back to your doctor first",
          "Prefer a morning appointment, eat beforehand and tell the dentist if you feel anxious — a calm, unhurried visit keeps BP steadier",
          "Get up slowly from the chair; some BP medicines can make you dizzy when you stand quickly",
        ],
      },
      {
        heading: "Heart conditions that need extra planning",
        paragraphs: [
          "After a recent heart attack, stent or heart surgery, non-urgent dental treatment is usually postponed for a period, and your dentist may want a short note from your cardiologist. Emergency care for pain or infection can still be given with precautions — don't sit at home with a swollen face because of the heart.",
          "People with a replaced heart valve, or who have had endocarditis before, are at higher risk if mouth bacteria enter the blood during treatment. For these highest-risk groups, the American Heart Association recommends an antibiotic dose before certain dental procedures, such as extractions and deep scaling. For most other heart patients — including most people with high BP, stents or angina — routine antibiotics before dental work are not recommended. Your dentist will decide this with you; don't take a leftover antibiotic strip on your own.",
        ],
      },
      {
        heading: "Your mouth and your heart affect each other",
        paragraphs: [
          "A 2012 scientific statement from the American Heart Association found that gum disease and heart disease are associated, but there is not enough evidence to say one directly causes the other. Still, an infected, bleeding mouth is not good for anyone with heart disease — and for valve patients, a healthy mouth is part of protecting the heart.",
          "Some heart and BP medicines also change the mouth, so regular check-ups matter more, not less:",
        ],
        list: [
          "Amlodipine and similar BP tablets can cause gingival overgrowth (the gums slowly swelling up over the teeth); good cleaning and scaling help, and your doctor may consider another medicine",
          "Some BP tablets and water tablets cause dry mouth, which raises the risk of cavities",
          "Blood thinners can make gums bleed more when you brush — keep brushing gently, but report bleeding that won't stop",
          "Swollen, bleeding gums are often a sign of gum disease that needs treatment, not a reason to stop brushing",
        ],
      },
    ],
    takeaway:
      "Never stop your blood thinner or skip your BP tablet before dental treatment — bring your prescription file, take your morning medicines as usual, and book your visit at Maxface Dental Care in Malibagh, where we plan your treatment around your heart, not in spite of it.",
  },
  {
    slug: "elderly-parents-teeth-care-guide-bangladesh",
    title: "Caring for Your Elderly Parent's Teeth: What Bangladeshi Families Often Miss",
    excerpt:
      "\"At this age, teeth are supposed to fall out.\" Many parents in Bangladesh quietly live with pain and eat only soft rice because of that belief. Here's what really goes wrong in an older mouth, and how to help without taking away their dignity.",
    category: "Oral Health",
    date: "2026-11-05",
    readTime: "6 min read",
    image: "/images/blog/hygiene.jpg",
    imageAlt: "Toothbrushes in a glass jar on a clean bathroom counter",
    intro: [
      "In many Bangladeshi homes, we notice everything about our parents' health: the sugar test, the BP machine, the row of tablets on the table. But few of us ever look inside Abba's or Amma's mouth. They rarely complain. They say \"boyosh hoyeche\" (it's just age), push the fish aside, and eat a little more soft rice and dal.",
      "Bangladesh's 2022 census counted over 1.53 crore people aged above 60, around 9% of the population, and many of them depend on their children for care. A sore mouth can quietly change what they eat and how much they enjoy a meal. Much of this can be prevented or treated, even late in life, and much of the help can start at home.",
    ],
    sections: [
      {
        heading: "Losing teeth is common in old age, but it isn't automatic",
        paragraphs: [
          "The WHO estimates that about 23% of people aged 60 or older worldwide have lost all their natural teeth. That number is high, but it also means most older people have not. According to the WHO, tooth loss usually follows a lifetime of tooth decay and severe gum disease. Age alone is not the cause.",
          "Bangladesh has no national survey of older people's teeth, so we only have small local studies. In one study of 172 people over 60 in a Bangladeshi village (International Medical Journal, 2013), 61.4% still had 20 to 28 good teeth, and that group reported the best quality of life related to their mouths. Only 1.7% used dentures. It is one village, so it can't speak for the whole country, but it shows that keeping your teeth at this age is possible, and that it matters.",
        ],
      },
      {
        heading: "Why an older mouth gets into trouble",
        paragraphs: [
          "An older person's mouth faces problems that a younger person's usually doesn't. Many of these have nothing to do with how carefully they once looked after their teeth:",
        ],
        list: [
          "Root decay: when gums shrink, the soft root of the tooth is exposed. It decays more easily than the hard enamel on top",
          "Dry mouth: many common medicines, including some for blood pressure, depression and allergies, reduce saliva. Saliva protects teeth, so cavities can then form quickly",
          "Gum disease and diabetes: each makes the other harder to control, and diabetes is common among older Bangladeshis",
          "Swollen gums from medicine: amlodipine, a very common BP tablet, can make gums grow over the teeth in some people. Don't stop it; tell the doctor and dentist",
          "Weak hands or memory: after a stroke, or with arthritis or dementia, a person may no longer brush properly, and may be too embarrassed to say so",
          "Lifelong habits: paan with zarda, gul rubbed on the gums and many cups of sweet cha through the day all do more harm in a dry mouth",
        ],
      },
      {
        heading: "How to help them brush, without taking over",
        paragraphs: [
          "Let your parent do as much as they can on their own. If they need more help, offer it as part of the daily routine, like giving their tablets, so it doesn't feel like a loss of respect. A soft brush and fluoride toothpaste from the local pharmacy are all you need to begin.",
        ],
        list: [
          "Choose a soft brush and a fluoride toothpaste, and brush twice a day. Bedtime matters most",
          "If gripping is hard, make the handle thicker with a rubber band or a strip of cloth, or try an electric brush",
          "Sit them upright in a chair with their head slightly forward. Never brush someone who is lying flat, as they may choke",
          "If you're brushing for them, stand slightly behind or beside them, use a small amount of toothpaste, and go slowly along the gum line",
          "Ask them to spit out the extra toothpaste without rinsing with lots of water, so the fluoride stays on the teeth",
          "Use small sips of water through the day for a dry mouth, and avoid alcohol-based mouthwash",
          "If they cough or choke when swallowing, or have dementia and refuse brushing, ask the dentist or their doctor to show you a safe way",
        ],
      },
      {
        heading: "A clean mouth may also help protect the chest",
        paragraphs: [
          "Germs from the mouth can be breathed into the lungs, especially in frail people who have trouble swallowing. A Japanese nursing-home trial published in 2002 found fewer cases of pneumonia when caregivers brushed residents' teeth after meals. A 2022 Cochrane review, which pools the best available trials, found that professional oral care may reduce deaths from pneumonia in nursing homes, but the evidence is low-certainty and it can't yet say which routine works best.",
          "So brushing is not a guaranteed protection against pneumonia. But it is cheap and safe when done sitting upright, and it matters even more for a parent who is bedridden or recovering from a stroke.",
        ],
      },
      {
        heading: "Dentures, warning signs and planning the visit",
        paragraphs: [
          "If your parent wears dentures, guidelines from the American College of Prosthodontists give simple rules. Dentures shouldn't be worn 24 hours a day, they should be cleaned every day, and they should be checked once a year, even if every natural tooth is gone. They also warn never to put dentures in boiling water, which is a common way of \"sterilising\" them at home. Store them in plain water when they are out of the mouth.",
          "Don't wait for your parent to complain, because many won't. Look inside their mouth with a torch once a month, and bring them in if you notice any of these:",
        ],
        list: [
          "Pushing away meat, fish or vegetables, or eating only soft food",
          "A wound or ulcer that hasn't healed in two weeks, or a white or red patch, especially with a paan, zarda or gul habit (this needs checking for mouth cancer)",
          "Loose teeth, bleeding gums, a bad smell or facial swelling",
          "Dentures that have become loose, or that cause sores",
          "Before the visit: bring the full medicine file and let them take their usual tablets, because blood thinners and BP medicines should not be stopped without their doctor's advice",
          "When booking: mention if walking or stairs are difficult, choose a time that avoids the worst Dhaka traffic, and have a family member come along",
        ],
      },
    ],
    takeaway:
      "Don't accept \"it's just age\" as an answer: look inside your parent's mouth this week, help them brush with a soft brush and fluoride toothpaste, and book them a check-up at Maxface Dental Care in Malibagh, with their medicine file in hand.",
  },
  {
    slug: "cancer-treatment-chemo-radiotherapy-dental-care-bangladesh",
    title: "Starting Chemo or Radiotherapy? Why a Dental Check-Up Should Come First",
    excerpt:
      "When a family hears the word cancer, teeth are the last thing on anyone's mind. But a bad tooth left untreated before chemo or radiotherapy can turn into a serious problem later. Here's what to do before, during and after treatment.",
    category: "Oral Health",
    date: "2026-11-11",
    readTime: "6 min read",
    image: "/images/blog/checkups.jpg",
    imageAlt: "Dentist reviewing a dental X-ray with a patient in the chair",
    intro: [
      "When a doctor says \"cancer\", a Bangladeshi family's whole life changes overnight. There are biopsy reports, oncologist serials, trips from the district to Dhaka, and long queues for radiotherapy. Nobody thinks about a cavity or a loose tooth. Most of the time, nobody even mentions it.",
      "But chemotherapy and radiotherapy to the head and neck affect the mouth more than most people expect. Head and neck cancers are among the more common cancers in Bangladesh, closely linked to paan with zarda, gul and smoking, so many patients start treatment with gums and teeth that already need care. A short dental visit before treatment can prevent pain, infection and treatment delays later.",
    ],
    sections: [
      {
        heading: "Why the mouth suffers during cancer treatment",
        paragraphs: [
          "Chemotherapy attacks fast-growing cells. Cancer cells grow fast, but so do the cells lining your mouth, and so do the blood cells that fight infection. Radiotherapy to the head and neck can also damage the salivary glands (the glands that make spit) and the jawbone in its path. The US National Cancer Institute (NCI) lists the most common mouth problems from cancer treatment as:",
        ],
        list: [
          "Mucositis: painful, red, raw sores inside the mouth and throat",
          "Infections: fungal (white patches of thrush), viral or bacterial, which spread more easily when immunity is low",
          "Dry mouth: less saliva, so food sticks, swallowing hurts and cavities form fast",
          "Changes in taste: food may taste bland, bitter or metallic",
          "Pain, which can make eating and drinking difficult at the very time the body needs nutrition",
        ],
      },
      {
        heading: "The dental visit before treatment starts",
        paragraphs: [
          "The US National Institute of Dental and Craniofacial Research (NIDCR) advises seeing a dentist at least two weeks before chemotherapy or head and neck radiation begins. The aim is simple: find and fix anything that could flare up while your immunity is low or your jaw is healing poorly. If treatment has already started, it is still worth going as soon as you can.",
          "In Bangladesh, the oncology serial often comes quickly once a date is fixed, so plan the dental visit the same week you get the diagnosis. Bring your reports and tell the dentist your treatment plan. At the visit, expect the dentist to:",
        ],
        list: [
          "Check every tooth and the gums, and take X-rays to find hidden infection at the root tips",
          "Fill cavities and do a scaling (professional cleaning) to calm the gums",
          "Remove teeth that cannot be saved, early enough for the socket to heal before radiation",
          "Smooth sharp edges and check dentures so they won't rub sores in a tender mouth",
          "Talk to your oncologist, or give you a note for them, so both teams plan together",
        ],
      },
      {
        heading: "Daily mouth care during treatment",
        paragraphs: [
          "Mouth sores and dry mouth can make brushing hurt, so many patients simply stop. That is when infections and decay take hold. Gentle, regular care works better than giving up:",
        ],
        list: [
          "Brush gently twice a day with an extra-soft brush and fluoride toothpaste. Soften the bristles in warm water first if your mouth is sore",
          "Rinse several times a day with a mild homemade rinse. The NCI suggests 1/4 teaspoon of baking soda and 1/8 teaspoon of salt in a cup of warm water",
          "Avoid mouthwashes that contain alcohol, as they sting and dry the mouth further",
          "Sip water through the day. In Dhaka's heat and during load-shedding, carry a water bottle everywhere",
          "Skip jhal bhorta, tok (sour) achar, very hot cha and hard, crunchy snacks while the mouth is sore",
          "Don't sweeten your way through dry mouth with sugary cha, juice or lozenges, because a dry mouth decays very quickly",
          "Stop paan, zarda, gul and cigarettes completely. They slow healing and raise the risk of the cancer coming back",
          "Don't apply kabiraji pastes, herbal powders or pharmacy ointments to mouth sores without asking your cancer team",
        ],
      },
      {
        heading: "After radiotherapy: a lifelong reason to tell your dentist",
        paragraphs: [
          "The NCI notes that people who have had high-dose radiation to the head and neck can stay at risk of osteoradionecrosis for life. This means the jawbone in the radiation area heals so poorly that, after a tooth is pulled or a wound forms, the bone can stay exposed and die. It is far easier to prevent than to treat.",
          "Some medicines for cancer that has spread to the bones, such as zoledronic acid or denosumab, carry a similar risk to the jaw. Dental guidelines advise a dental check before these medicines are started.",
        ],
        list: [
          "Always tell any dentist, even years later, that you had head and neck radiation or bone-strengthening injections",
          "Never have a tooth pulled at a roadside chamber or by someone who doesn't know your history",
          "Keep up dental check-ups every few months after treatment, because dry mouth can cause decay that spreads fast",
          "Ask your dentist about extra fluoride, such as a high-fluoride toothpaste or gel, if your mouth stays dry",
          "Come in quickly if you notice exposed bone, a sore that doesn't heal, jaw pain or swelling, or difficulty opening your mouth",
        ],
      },
    ],
    takeaway:
      "If you or a family member is about to start chemo or head and neck radiotherapy, book a dental check-up at Maxface Dental Care in Malibagh at least two weeks before the first session, and bring your reports so we can plan with your oncologist.",
  },
  {
    slug: "dengue-bleeding-gums-mouth-care-bangladesh",
    title: "Bleeding Gums During Dengue: A Warning Sign, and How to Care for Your Mouth",
    excerpt:
      "Gums that suddenly bleed during dengue are not a dental problem to fix with a new toothpaste. They can be a warning sign your doctor needs to know about today. Here's what it means, what to do, and how to protect your mouth until you recover.",
    category: "Gum Care",
    date: "2026-11-12",
    readTime: "6 min read",
    image: "/images/blog/gum-care.jpg",
    imageAlt: "Dentist holding periodontal examination instruments",
    intro: [
      "Every monsoon and autumn, dengue fills Dhaka's hospitals. In 2023, Bangladesh's worst dengue year on record, the IFRC's response report counted 321,179 hospital admissions and 1,705 deaths. Almost every family in the city now knows someone who has had it: the fever, the body ache, the daily platelet test.",
      "In the middle of it, many patients notice something frightening: blood on the toothbrush, pink spit, or gums that ooze on their own. People often ask if this is a dental problem. Usually it is not. It is the dengue. Here is what bleeding gums mean during dengue, when to rush to the doctor, and how to look after your mouth safely until you are well.",
    ],
    sections: [
      {
        heading: "Why gums can bleed in dengue",
        paragraphs: [
          "Dengue lowers the platelets in your blood. Platelets are tiny cells that plug a cut and stop bleeding. Dengue can also make small blood vessels leaky. Gums are full of tiny blood vessels and get rubbed every day by brushing and chewing, so they are one of the first places to bleed when platelets fall.",
          "Gums that were already inflamed bleed the most. If you had gingivitis (early gum disease: red, puffy gums caused by plaque) before the fever, a drop in platelets can turn a little pink spit into steady oozing. That is one more reason to keep your gums healthy before illness strikes.",
        ],
      },
      {
        heading: "When bleeding gums are a warning sign",
        paragraphs: [
          "The World Health Organization (WHO) lists mucosal bleeding, such as bleeding from the gums or nose, among the warning signs of severe dengue. The US Centers for Disease Control and Prevention (CDC) does the same. Tell your doctor about any gum bleeding, even a little. It helps them judge which way the illness is going.",
          "These warning signs often appear around the time the fever comes down, which is exactly when many families relax. Go to your doctor or the hospital the same day, not to a dental chamber, if you notice:",
        ],
        list: [
          "Gums that bleed on their own without brushing, or bleeding that won't stop after 10–15 minutes of gentle pressure",
          "Nosebleeds, blood in vomit, or black or bloody stools",
          "Small red or purple spots on the skin",
          "Severe stomach pain, repeated vomiting, fast breathing, or unusual drowsiness or restlessness",
          "Passing very little urine, or cold, clammy hands and feet",
        ],
      },
      {
        heading: "Mouth care while you have dengue",
        paragraphs: [
          "You don't need to stop cleaning your teeth. A dirty mouth bleeds more. You just need to be gentle:",
        ],
        list: [
          "Brush slowly with a soft or extra-soft toothbrush and fluoride toothpaste, without scrubbing. If your gums are actively bleeding, wipe your teeth with clean, soft gauze or cloth for a day or two instead",
          "Skip floss, toothpicks and khilal until your platelets recover",
          "If a spot bleeds, press a clean piece of gauze or cloth soaked in cold water on it for 10–15 minutes. Don't keep spitting to check, because that disturbs the clot",
          "Rinse gently with plain water or mild salt water, and avoid alcohol-based mouthwash",
          "Keep drinking: ORS, daab (green coconut) water and plain water fight dehydration and dry mouth. After glucose water, juice or sweet cha, rinse with plain water",
          "No paan, supari, zarda or gul. They scrape and irritate the gums",
        ],
      },
      {
        heading: "Toothache during dengue: what to take and what to postpone",
        paragraphs: [
          "Many people in Bangladesh buy ibuprofen, diclofenac or aspirin from the pharmacy for a toothache without a second thought. During dengue, this is dangerous. The CDC and WHO advise against aspirin and ibuprofen-type painkillers (NSAIDs) in dengue, because they raise the risk of bleeding. For pain or fever, paracetamol is the usual choice, at the dose your doctor gives.",
          "Planned dental work can wait. Scaling, extractions, root canal treatment and anything else that can make the gums bleed is usually postponed until you have fully recovered and your blood counts are back to normal. If a dental emergency can't wait, such as a badly swollen face, call your dentist first and say you have or recently had dengue, so they can plan with your doctor. At any dental visit after dengue, tell the dentist:",
        ],
        list: [
          "When you had dengue, and whether you were admitted to hospital",
          "Your latest platelet count or CBC (complete blood count) report, if you have one",
          "Any medicines you are still taking",
        ],
      },
      {
        heading: "After recovery: a check-up worth booking",
        paragraphs: [
          "Once your doctor says you are well, notice whether your gums still bleed when you brush. Bleeding caused by dengue should settle as your platelets recover. If it keeps happening, the cause is most likely plaque and tartar: gum disease that was there before the fever.",
          "A scaling (professional cleaning) and a check-up then make sense. Healthy gums cope much better if dengue comes back to your home, and WHO notes that catching dengue a second time, from a different type of the virus, raises the risk of severe dengue.",
        ],
      },
    ],
    takeaway:
      "If your gums bleed during dengue, see your doctor the same day and take paracetamol, not ibuprofen or aspirin, for pain; once you have recovered, book a gentle gum check-up at Maxface Dental Care in Malibagh to find out whether the bleeding was dengue or gum disease.",
  },
  {
    slug: "winter-cracked-lips-mouth-corners-cold-sores-bangladesh",
    title: "Winter Lips: Cracked Mouth Corners, Cold Sores, and When It's More Than Dry Weather",
    excerpt:
      "Every winter the corners of the mouth split, lips peel, and a painful blister appears after a fever. Most of it heals with simple care, but some of it spreads, and some of it should never be covered with a pharmacy cream. Here's how to tell the difference.",
    category: "Oral Health",
    date: "2026-11-16",
    readTime: "6 min read",
    image: "/images/blog/whitening.jpg",
    imageAlt: "Close-up of a smile showing the lips and front teeth",
    intro: [
      "As Poush and Magh arrive, the air in Bangladesh turns dry and the north wind starts to bite. Within a few weeks, many people notice the same things: lips that peel and sting, painful cracks at the corners of the mouth, and, after a cold or a fever, a cluster of small blisters on the lip that families call jorthosa (fever blister).",
      "Most of this is minor and heals with simple care. But a cracked mouth corner that keeps coming back can point to loose dentures, low iron or uncontrolled diabetes. A cold sore is contagious and can be dangerous for a newborn. And a lip sore that never heals is not a winter problem at all. Here is what is going on, what helps, and what to avoid.",
    ],
    sections: [
      {
        heading: "Three different problems that look alike",
        paragraphs: [
          "People often call all of these \"winter cracks\", but they have different causes and need different care:",
        ],
        list: [
          "Dry, chapped lips: the whole lip is rough, peeling or split in thin lines. Caused by dry air, wind, not drinking enough water, and licking the lips. Not contagious",
          "Angular cheilitis (sore, cracked mouth corners): red, painful splits at one or both corners, sometimes with a white or yellow crust. Saliva collects in the corner fold, the skin stays wet and breaks down, and yeast (candida) or bacteria often move in. Not usually passed by kissing",
          "Cold sore (herpes labialis, the jorthosa): starts as tingling or burning on the lip edge, then a cluster of small fluid-filled blisters that burst, crust and heal in about 7–10 days. Caused by the herpes simplex virus (HSV-1), and it is contagious",
        ],
      },
      {
        heading: "Why winter makes it worse in Bangladesh",
        paragraphs: [
          "Dry winter air pulls moisture out of the thin skin of the lips. The instinct is to lick them, but saliva evaporates quickly and leaves the lips drier than before. Children do this constantly, and that is why so many get a red ring of irritated skin around the mouth in winter.",
          "Cracked mouth corners have a few common local triggers:",
        ],
        list: [
          "Old or loose dentures: as the jaw shrinks over the years, the bite sinks and the mouth corners fold deeper, trapping saliva. This is one of the most common causes in elderly parents",
          "Low iron or vitamin B (B2, B12) levels: anaemia is common among women and children in Bangladesh, and repeated corner cracks can be an early clue",
          "Diabetes: high blood sugar makes yeast infections easier, so corner cracks that keep returning are worth a sugar test",
          "Chun (slaked lime) from paan: it is caustic and can burn and crack the corners and inner lips of regular paan chewers",
          "Drooling at night, mouth breathing from a blocked winter nose, and lip-licking or lip-biting habits",
        ],
      },
      {
        heading: "Cold sores: why they appear after a fever, and how to stop spreading them",
        paragraphs: [
          "The World Health Organization (WHO) estimates that about two in every three people under 50 worldwide carry HSV-1. Most catch it in childhood, often from a kiss by a relative, and the virus then sleeps in a nerve for life. A fever, a winter cold, strong sun, stress or exam pressure can wake it up, which is why the sore so often shows up right after a fever.",
          "A cold sore is most contagious while the blisters are open and weeping. Until it has fully crusted and healed:",
        ],
        list: [
          "Don't kiss babies or young children. A herpes infection in a newborn can be very serious, so anyone with an active cold sore should keep their face away from a new baby",
          "Don't share glasses, cups, spoons, towels or lip balm",
          "Don't pick or burst the blisters, and wash your hands after touching the sore. Be especially careful never to touch your eyes",
          "If your dental appointment falls on a day with an active cold sore, call the chamber first. Routine work is usually postponed for a few days, because stretching the lips is painful and can spread the virus",
        ],
      },
      {
        heading: "What helps, and what to avoid",
        paragraphs: [
          "For dry lips, a plain petroleum jelly or a simple fragrance-free lip balm, used several times a day and before bed, works well. Drink enough water even when it is cold, and try to break the licking habit. Mustard oil or ghee on the lips is a common home habit; it is harmless, but it does not work better than petroleum jelly. For sore mouth corners, keep the area clean and dry and put on a thin layer of petroleum jelly at night.",
          "A cold sore usually heals by itself. A doctor or dentist may prescribe an antiviral cream or tablet, which works best if started at the very first tingle, and that is worth asking about if you get sores often. Some common habits make things worse:",
        ],
        list: [
          "Putting toothpaste, lime, alcohol or garlic on a sore. These burn the skin and slow healing",
          "Buying a steroid or \"mixed\" skin cream from the pharmacy for a lip sore. Steroids can make a viral or fungal infection spread and last longer. Use a cream only when a doctor or dentist has looked at the sore",
          "Peeling off dry skin or crusts, which reopens the wound and invites infection",
          "Very spicy food, tok achar and lemon on open cracks, which sting and keep them raw",
        ],
      },
      {
        heading: "When to come to the chamber",
        paragraphs: [
          "Most winter lip problems settle within one to two weeks. Have it checked if you notice:",
        ],
        list: [
          "Mouth-corner cracks that keep coming back, especially in someone who wears dentures. The fix is often a denture reline or a new set that restores the bite, not another cream",
          "Cold sores several times a year, or sores that spread widely or come with a high fever",
          "Any sore near the eye, or a sore in someone with a weak immune system, such as a person on chemotherapy",
          "A sore, rough patch or crusted spot on the lip that has not healed after two to three weeks, particularly in smokers, paan, zarda or gul users, or people who work long hours in the sun. Lip cancer can begin like this, and early checks matter",
        ],
      },
    ],
    takeaway:
      "In winter, swap lip-licking for petroleum jelly and keep cold sores away from babies, but if your mouth corners keep cracking or a lip sore hasn't healed in two to three weeks, book a check-up at Maxface Dental Care in Malibagh so we can find the real cause, whether it's a tired denture or something that needs a closer look.",
  },
  {
    slug: "probashi-home-leave-dental-treatment-plan-bangladesh",
    title: "Home on Leave from Abroad? How to Plan Your Dental Treatment Before You Fly Back",
    excerpt:
      "A few weeks at home, a long list of things to do, and a tooth that has been hurting since last winter. Here's what can really be finished in one visit home, what needs months, and how to plan so you don't fly back with half-done treatment.",
    category: "Patient Guide",
    date: "2026-11-26",
    readTime: "6 min read",
    image: "/images/blog/checkups.jpg",
    imageAlt: "Dentist reviewing a dental X-ray with a patient in the chair",
    intro: [
      "Millions of Bangladeshis work abroad — in Saudi Arabia, the UAE, Malaysia, Qatar, Oman, Singapore and beyond. The Bureau of Manpower, Employment and Training (BMET) has recorded more than a million workers leaving for jobs overseas in recent years. For many of them, a toothache abroad means pain they keep quiet about: dental care can be costly, time off is hard to get, and explaining a problem in another language is not easy. So the tooth waits for the trip home.",
      "Then the leave finally comes — a wedding to attend, family to visit, papers to sort out — and the dentist gets pushed to the last few days. That is when problems start: a root canal left half-done, a tooth pulled the day before the flight, a crown that was never fitted. A little planning lets you get proper treatment finished in the time you have.",
    ],
    sections: [
      {
        heading: "Why a small dental problem gets worse while you are away",
        paragraphs: [
          "Tooth decay (a cavity) and gum disease don't stop because you are busy. A small hole that needs a simple filling today can reach the nerve in a year or two, and then you need a root canal treatment (cleaning out the infected inside of the tooth) or an extraction. Long working hours in the heat, sweet tea, soft drinks and energy drinks, and less time for brushing all speed this up.",
          "Flying can also bring a hidden problem to the surface. Some people feel sudden tooth pain during a flight. This is called barodontalgia — tooth pain triggered by changes in air pressure. A healthy tooth rarely hurts this way; it usually happens in a tooth that already has decay, a leaking old filling or an infection at the root. If a tooth hurts every time you fly, it is telling you something needs treatment.",
        ],
      },
      {
        heading: "What can be finished in one trip — and what can't",
        paragraphs: [
          "Every mouth is different, so your dentist will give you an exact plan after an examination and, when needed, an X-ray. As a general guide:",
        ],
        list: [
          "Check-up, X-ray and scaling (professional cleaning): usually one visit",
          "Fillings: usually one visit, though several teeth may be spread over two or three",
          "Root canal treatment: often one to three visits, a few days apart; the tooth then usually needs a crown (cap) to protect it",
          "Crown or bridge: usually two or more visits about a week apart, because it is made in a dental lab",
          "Tooth extraction: one visit, but give it a week to heal before you travel",
          "Removable partial denture: several visits over one to two weeks for impressions and fitting",
          "Dental implant: the screw needs a few months to bond with the bone before the tooth is fitted, so plan it across two trips",
          "Braces: need regular check-ups for a year or more, so start them only if you can keep coming back, or ask your orthodontist what is realistic",
        ],
      },
      {
        heading: "Plan before you land",
        paragraphs: [
          "The most common mistake is leaving the dentist for the last week. Treatment needs time between visits, and the days before and after Eid are when chambers are busiest. A few simple steps make a big difference:",
        ],
        list: [
          "Call or message the chamber from abroad and book your first appointment for your first week home",
          "Describe the problem and share any photos, old X-rays or dental reports you have, so the dentist can plan ahead",
          "Bring a list of your medicines and reports for any health problems, such as diabetes, high blood pressure or blood thinners",
          "Ask for a full treatment plan with costs at the first visit, so you can decide what to do now and what can wait for the next leave",
          "Keep the most urgent work first: pain, infection and broken teeth before cosmetic treatment",
        ],
      },
      {
        heading: "Before you fly back",
        paragraphs: [
          "Try not to leave a treatment half-finished. A tooth with a temporary filling after part of a root canal can break or get infected again over the following months, and you may end up paying twice. If something can't be completed in time, ask your dentist what is safest to do before you go.",
        ],
        list: [
          "Have any extraction at least a week before your flight, so you are still here if a problem like dry socket (a painful, empty socket where the clot is lost) shows up in the first few days",
          "Ask for a short written summary of the treatment you received, in English, and copies of your X-rays — useful if you need a dentist abroad",
          "Pack a soft toothbrush, fluoride toothpaste and floss — don't run out in the first week",
          "Know which painkillers are safe for you, but don't carry a stock of antibiotics to take without a dentist's advice",
        ],
      },
      {
        heading: "Protecting your teeth until the next leave",
        paragraphs: [
          "The best plan is to come home with less to fix. These habits cost almost nothing:",
        ],
        list: [
          "Brush twice a day with fluoride toothpaste, and clean between your teeth once a day",
          "Drink water through the day instead of soft drinks and energy drinks, especially when working in the heat",
          "Avoid gul, zarda, paan and smoking — they damage the gums and raise the risk of mouth cancer",
          "Don't ignore early warning signs like bleeding gums, sensitivity or a dark spot on a tooth — get them checked early, there or here",
        ],
      },
    ],
    takeaway:
      "Book your dentist for the first week of your leave, not the last — message Maxface Dental Care in Malibagh before you fly home, and we'll plan your treatment so it's finished before you fly back.",
  },
  {
    slug: "salivary-gland-stone-swelling-under-jaw-eating-bangladesh",
    title: "Swelling Under the Jaw Every Time You Eat? It Could Be a Salivary Stone",
    excerpt:
      "A lump under the jaw that swells up at lunch and shrinks again an hour later is often blamed on tonsils or a bad tooth. It may be a small stone blocking your saliva. Here's how to tell, what is safe to try at home, and when not to wait.",
    category: "Oral Surgery",
    date: "2026-12-03",
    readTime: "6 min read",
    image: "/images/blog/xray.jpg",
    imageAlt: "Panoramic dental X-ray showing the upper jaw and teeth",
    intro: [
      "You sit down to a plate of biryani with a little achar on the side. After a few bites, one side of your jaw feels tight, then sore, and a lump rises under the jawbone. An hour or two later it is gone, until the next meal. Many people in Bangladesh live with this for months, taking it for tonsils, a \"gland problem\" or a bad tooth, and treating it with leftover antibiotics or a warm paste of chun and holud (lime and turmeric).",
      "Swelling that comes with food and goes away afterwards is a classic sign of a salivary stone: a small, hard deposit that blocks the tube carrying saliva into your mouth. It is usually not dangerous and it can be treated. But a blocked gland can get infected, and not every lump under the jaw is a stone, so it is worth knowing the difference.",
    ],
    sections: [
      {
        heading: "What is a salivary stone?",
        paragraphs: [
          "Saliva (spit) is made in glands in front of your ears, under your jaw and under your tongue. It reaches the mouth through thin tubes called ducts. Sometimes minerals in the saliva, mostly calcium, harden into a stone inside a gland or duct. Doctors call this sialolithiasis. It has nothing to do with kidney stones or gallstones, and it is not the same as the \"pathor\" (tartar) your dentist removes from your teeth by scaling.",
          "When you eat, or even smell something tok (sour), the glands start pouring out saliva. If a stone is in the way, the saliva backs up and the gland swells like a blocked drain. Published medical reviews put about 80–90% of these stones in the gland under the jaw, because its duct is long and runs uphill, and its saliva is thicker.",
          "The exact cause is not clear. Drinking too little water and medicines that reduce saliva, such as some water tablets for blood pressure, are thought to play a part. So drink regularly, both in the summer heat and in winter, when many of us forget to.",
        ],
      },
      {
        heading: "Stone, tooth infection, mumps or something else?",
        paragraphs: [
          "Only an examination can tell you for sure, but the pattern gives useful clues:",
        ],
        list: [
          "Salivary stone: usually one side; swells and hurts at mealtimes, especially with sour food, then settles over an hour or two. You may feel a hard spot under the tongue",
          "Tooth or gum infection: the pain and swelling stay all day and do not follow meals. There is often a decayed, broken or tender tooth on that side",
          "Mumps: fever and puffy cheeks in front of the ears, often on both sides, mostly in children and young people. It spreads easily. The free MR vaccine given to children in Bangladesh covers measles and rubella, not mumps, so a vaccinated child can still catch it",
          "Swollen lymph node: a tender lump that appears with a sore throat, cold or mouth infection and shrinks as you recover",
          "Growth or tumour: a lump that stays the same size or slowly grows, often without pain, and has no link with eating. Most are not cancer, but every one needs checking",
        ],
      },
      {
        heading: "What is safe to try at home",
        paragraphs: [
          "Small stones sometimes slip out on their own. If the swelling is mild, comes and goes, and you have no fever, the UK's National Health Service (NHS) and the US health library MedlinePlus suggest simple steps that help saliva flow and push the stone along:",
        ],
        list: [
          "Drink plenty of water through the day. If your doctor has limited your fluids because of kidney or heart disease, keep to that limit",
          "Suck a sugar-free sour sweet or chew sugar-free gum. Ordinary lozenges and tetul candy all day long will give you cavities instead",
          "Gently massage the gland with clean fingers, from under the jaw forwards towards the chin. A warm cloth first can help",
          "For pain, paracetamol suits most people. Avoid ibuprofen and similar tablets if you might have dengue, or if you have a stomach ulcer, have kidney disease or take blood thinners",
        ],
      },
      {
        heading: "What to avoid, and when not to wait",
        paragraphs: [
          "Never poke under the tongue with a khilal (toothpick), needle or safety pin to dig out a stone. The area is full of blood vessels and nerves, and a small wound can become a serious infection. Don't put chun on the skin, as it can burn. And don't keep buying antibiotics from the pharmacy: they may calm an infection for a while, but they cannot remove a stone.",
          "Go to a hospital emergency department straight away if you have trouble breathing or swallowing, if the floor of your mouth is swollen and pushing your tongue up, or if the swelling is spreading down your neck. Otherwise, get seen quickly, the same day if you can, for any of the first three signs below, and book a visit soon for the last two:",
        ],
        list: [
          "Fever or shivering along with the swelling",
          "Red, hot skin over the gland, or pus or a foul, salty taste under the tongue",
          "Swelling that no longer goes down between meals, or a mouth that will not open fully",
          "Mealtime swelling that keeps coming back, even if it is mild",
          "Any lump in the jaw, cheek or neck that lasts more than two to three weeks, especially if you use paan, zarda or gul or smoke. Numbness or drooping of the face needs checking sooner",
        ],
      },
      {
        heading: "How it is found and treated",
        paragraphs: [
          "The dentist or oral surgeon feels along the floor of your mouth and the gland, and checks your teeth to rule out an infection. An X-ray shows many stones but not all of them, so you may also need an ultrasound, which is painless and available at most diagnostic centres in Dhaka and the district towns. A CT scan is kept for cases that are still unclear. Bring any old reports and a list of your medicines. It also helps to take a phone photo of the swelling while you are eating, because it may be gone by the time you are seen.",
          "Treatment depends on where the stone is and how big it is:",
        ],
        list: [
          "Small stone near the opening of the duct: it may come out with massage or gentle widening of the opening",
          "Stone you can feel under the tongue: often removed through a small cut inside the mouth, with the area numbed, so there is no scar on the face",
          "Stone deeper in the duct or gland: some hospitals can remove it with a very thin camera (sialendoscopy), so ask whether this is an option for you",
          "Gland that is badly damaged or keeps getting infected: it may need to be removed in hospital. Your other glands still make saliva",
        ],
      },
    ],
    takeaway:
      "If one side of your jaw swells when you eat and settles afterwards, don't keep treating it with antibiotics or chun: take a photo of the swelling and book an examination at Maxface Dental Care in Malibagh to find out whether a salivary stone is the cause.",
  },
  {
    slug: "asthma-inhaler-mouth-care-thrush-teeth-bangladesh",
    title: "Using an Asthma Inhaler? The Simple Habit That Protects Your Mouth and Teeth",
    excerpt:
      "Winter smog in Dhaka means more coughing, more wheezing and more puffs from the inhaler. Your inhaler is not the enemy, but it can leave white patches, a hoarse voice or a dry mouth. One 30-second habit prevents most of it.",
    category: "Oral Health",
    date: "2026-12-07",
    readTime: "6 min read",
    image: "/images/blog/hygiene.jpg",
    imageAlt: "Toothbrushes in a glass jar on a clean bathroom counter",
    intro: [
      "Every winter, as the haze settles over Dhaka and the brick kilns start up, chambers and pharmacies see the same thing: more coughing, more wheezing, and more people reaching for an inhaler or a nebuliser. Air-quality trackers such as IQAir regularly place Dhaka among the most polluted cities in the world during these months, and people with asthma or COPD (a long-term lung disease, common in smokers) feel it first.",
      "Many families in Bangladesh still think of the inhaler as a last resort, or worry that it is \"addictive\". It is not, and it is far safer than taking tablets or syrups for every flare-up. But the medicine that settles in your mouth and throat can cause a few avoidable problems. Here is what they look like, and the simple routine that prevents most of them.",
    ],
    sections: [
      {
        heading: "How an inhaler can affect your mouth",
        paragraphs: [
          "The WHO estimates that asthma affected about 262 million people worldwide in 2019. Most of them use a \"preventer\" inhaler, which contains a steroid that calms the swelling inside the airways. Ideally the medicine goes deep into the lungs, but some of it always lands on the tongue, cheeks and throat. The UK's National Health Service (NHS) lists these as the common mouth-related side effects of steroid inhalers:",
        ],
        list: [
          "Oral thrush: a fungal infection that shows up as creamy white patches on the tongue, inner cheeks or roof of the mouth. Wiping them can leave a red, sore area",
          "A hoarse or croaky voice",
          "A sore throat or a burning feeling in the mouth",
        ],
      },
      {
        heading: "Dry mouth and your teeth",
        paragraphs: [
          "Saliva (spit) is your teeth's natural protection: it washes away food and neutralises the acid that causes cavities. Some studies suggest that reliever inhalers, the blue \"puffer\" used during an attack, can reduce saliva for a while. Breathing through the mouth with a blocked nose, which is common in winter, dries the mouth further. Several studies have also linked asthma, especially in children, with more tooth decay and gum problems, though experts still debate how much is due to the medicine itself and how much to dry mouth and diet.",
          "Some everyday habits in Bangladesh make this worse:",
        ],
        list: [
          "Sweet cough syrups and honey-lemon mixtures given at night, after the teeth have been brushed",
          "Glass after glass of sweet cha to soothe the throat, sipped through the day",
          "Sugary lozenges sucked for a sore throat",
          "Skipping the night brushing because the child is coughing or already asleep",
        ],
      },
      {
        heading: "The 30-second routine after every preventer dose",
        paragraphs: [
          "International asthma guidelines (the Global Initiative for Asthma, GINA) and the NHS give the same simple advice. Do it every time, morning and night:",
        ],
        list: [
          "Rinse your mouth with plain water, gargle, and spit it out. Do not swallow it",
          "Use a spacer (a plastic tube that fits on the inhaler) if your doctor has given you a puffer-type inhaler. More medicine reaches the lungs and less sticks to the mouth. Spacers are sold at most medicine shops, and a doctor or nurse can show you how to use one",
          "Take your preventer just before brushing your teeth, then brush with a fluoride toothpaste. That way the rinse and the brushing happen together",
          "For young children who cannot rinse and spit, give a few sips of water afterwards, or wipe the mouth and face with a clean damp cloth, especially after a steroid nebuliser with a mask",
          "Have your inhaler technique checked at each doctor's visit. Good technique means less medicine left in the mouth",
        ],
      },
      {
        heading: "Never stop your inhaler because of mouth problems",
        paragraphs: [
          "If you notice white patches or a sore mouth, don't stop or cut down your preventer on your own, and don't buy antifungal tablets from the pharmacy without advice. Stopping the preventer can bring on a serious asthma attack. Thrush is usually easy to treat, and your doctor may adjust the dose, the device or add a spacer. Don't scrape the patches off hard with a tongue cleaner either, as this leaves raw, painful spots.",
          "Tell your dentist that you have asthma before any treatment, and bring your reliever inhaler to every appointment. This matters for a few reasons:",
        ],
        list: [
          "Some people with asthma react badly to painkillers such as ibuprofen or aspirin. Your dentist will usually suggest paracetamol instead",
          "Dental anxiety and strong smells can trigger wheezing in some patients, so having your inhaler within reach keeps everyone safe",
          "If you use a steroid inhaler, your dentist can look for early thrush and dry-mouth cavities at each check-up",
          "Fluoride varnish (a protective coating painted on the teeth) can help children and adults with a dry mouth",
        ],
      },
    ],
    takeaway:
      "Keep using your inhaler, but rinse, gargle and spit with water after every preventer dose, and bring that inhaler along when you book a check-up at Maxface Dental Care in Malibagh so we can catch thrush and dry-mouth decay early.",
  },
  {
    slug: "gum-boil-pimple-on-gum-dead-tooth-abscess-bangladesh",
    title: "A \"Pimple\" on Your Gum That Keeps Coming Back? What a Gum Boil Is Really Telling You",
    excerpt:
      "A small painless bump on the gum that bursts, leaks a salty taste, then returns a few weeks later is not a pimple — it is usually a drain from an infected tooth. Here is why popping it or taking antibiotics never makes it go away for good.",
    category: "Endodontics",
    date: "2026-12-10",
    readTime: "6 min read",
    image: "/images/blog/root-canal.jpg",
    imageAlt: "Modern dental treatment room with dental chair and equipment",
    intro: [
      "Many patients in our Malibagh chamber mention it almost in passing: \"there is a small pimple on my gum, it bursts by itself, then comes back.\" Because it usually does not hurt, people live with it for months — pressing it with a finger, pricking it with a needle, rubbing on salt or clove oil, or taking a strip of antibiotics from the pharmacy when it swells.",
      "In Bangladesh, where many people visit a dentist only when the pain becomes unbearable, a painless gum boil is easy to ignore. But that bump is often the only visible sign of an infection sitting quietly at the root of a tooth and slowly eating into the jawbone. Understanding what it is can save the tooth — and spare you a much bigger swelling later.",
    ],
    sections: [
      {
        heading: "What a gum boil actually is",
        paragraphs: [
          "Dentists call it a sinus tract or parulis (a small drainage opening on the gum). It usually starts with a tooth whose pulp — the soft nerve and blood vessels inside — has died, from deep decay, an old cracked or broken tooth, a large leaking filling, or a knock years ago. Bacteria inside the dead tooth leak out of the root tip and form an abscess (a pocket of pus) in the bone.",
          "The pus needs somewhere to go, so it tunnels through the bone and opens on the gum as a little yellow or red bump. While it keeps draining, pressure does not build up — which is exactly why it often does not hurt. Painless does not mean harmless: the infection is still there, and the bone around the root keeps being lost.",
          "This is not rare. A 2021 systematic review and meta-analysis in the International Endodontic Journal, pooling studies from around the world, estimated that about half of adults have at least one tooth with apical periodontitis (infection or inflammation at the root tip), most of them without knowing it.",
        ],
      },
      {
        heading: "Signs it is a tooth infection, not a simple pimple",
        list: [
          "The bump sits on the gum near one particular tooth, usually towards the cheek or lip side",
          "It bursts and leaks a salty, bitter or foul taste, then flattens — and returns days or weeks later in the same spot",
          "The nearby tooth looks darker or greyish than its neighbours, has a large filling, a deep cavity, or a crack",
          "That tooth once hurt badly — and then the pain \"went away on its own\" (often the moment the nerve died)",
          "Biting on the tooth feels slightly tender, or it feels \"higher\" than the others",
          "In children: a milk tooth that turned dark after a fall, with a bump on the gum above it",
        ],
      },
      {
        heading: "Why popping it and pharmacy antibiotics don't fix it",
        paragraphs: [
          "Squeezing or pricking the boil lets out some pus, and the bump shrinks — but the source, the infected inside of the tooth, has not been touched. A needle from the sewing box can also push new bacteria in. Salt, clove, garlic or turmeric paste may soothe the gum for a while; none of them can reach inside a dead tooth.",
          "Antibiotics are the same story. The inside of a dead tooth has no blood supply, so the medicine cannot get there. The swelling settles for as long as you take the tablets, and the boil returns when you stop. Repeated half-courses from the pharmacy also help breed resistant bacteria — the American Dental Association's 2019 guideline advises that antibiotics are not needed at all for most localised tooth abscesses once the tooth itself is treated.",
          "Here is the real danger of waiting: a tooth that could have been saved with a root canal treatment today can lose so much bone or tooth structure over months that the only option left is extraction.",
        ],
      },
      {
        heading: "How we treat it at the chamber",
        paragraphs: [
          "First we find the culprit tooth. A digital X-ray, sometimes taken with a thin, flexible tracer gently placed into the gum opening, shows exactly which root the tract leads to — this matters, because the boil does not always sit right above the guilty tooth. We also test the tooth's response to cold and check the gum pockets, to rule out a gum (periodontal) abscess, which is treated differently.",
        ],
        list: [
          "Root canal treatment — cleaning out the infected inside of the tooth and sealing it. Once the source is removed, the gum boil usually closes by itself within a few weeks; no cutting of the gum is needed",
          "A crown afterwards for back teeth, so the root-filled tooth does not crack under hard chewing",
          "Extraction, only if the tooth is too broken or the bone loss too advanced to save — followed by a plan to replace the gap",
          "For a child's milk tooth: a pulp treatment or removal, depending on how close the permanent tooth underneath is",
        ],
      },
      {
        heading: "When it can't wait",
        paragraphs: [
          "Most gum boils are a slow problem, but book promptly anyway — and go the same day, to a dental chamber or a hospital emergency department, if you notice:",
        ],
        list: [
          "Swelling spreading to the cheek, under the jaw, or around the eye",
          "Fever, feeling unwell, or swollen glands in the neck",
          "Difficulty opening the mouth, swallowing or breathing",
          "A gum boil if you have diabetes, are pregnant, on chemotherapy or steroids, or have a heart valve problem — infections spread faster and need earlier care",
          "Any sore, lump or patch in the mouth that does not heal within two weeks, especially if you use paan, zarda or gul — it may not be a gum boil at all and needs checking",
        ],
      },
    ],
    takeaway:
      "A gum \"pimple\" that keeps coming back is a draining tooth infection that popping or antibiotics cannot cure, so stop squeezing it and book a check-up with an X-ray at Maxface Dental Care in Malibagh while the tooth can still be saved.",
  },
  {
    slug: "mouthwash-chlorhexidine-daily-use-guide-bangladesh",
    title: "Mouthwash: Do You Really Need It? Which Type, When to Use It, and the Chlorhexidine Mistake",
    excerpt:
      "A bottle of mouthwash from the pharmacy feels like extra protection — but used the wrong way it washes away your toothpaste's fluoride, stains your teeth brown, or hides a gum problem that needs treatment. Here is how to choose and use it properly.",
    category: "Preventive Care",
    date: "2026-12-14",
    readTime: "6 min read",
    image: "/images/blog/hygiene.jpg",
    imageAlt: "Toothbrushes in a glass jar on a clean bathroom counter",
    intro: [
      "In many Dhaka homes there is now a bottle of mouthwash next to the toothpaste. Some people rinse before office to cover the smell of cigarettes, paan or zarda; some keep using the medicated rinse they were given after a scaling or an extraction months ago; others buy whatever the pharmacy counter suggests for bleeding gums or bad breath — no prescription needed.",
      "Mouthwash can genuinely help in the right situation. But in our Malibagh chamber we regularly see the opposite: brown-stained teeth from months of daily chlorhexidine, children swallowing adult rinses, and gum disease that went untreated because the mouthwash kept the breath smelling fresh. Knowing what each type does — and what none of them can do — saves money and teeth.",
    ],
    sections: [
      {
        heading: "What mouthwash can — and can't — do",
        paragraphs: [
          "The food and bacteria that cause cavities and gum disease live in plaque (the soft, sticky film that builds up on teeth every day). Plaque sticks firmly to the tooth surface and hides between teeth and along the gumline. Swishing a liquid around cannot scrub it off — only a toothbrush, floss or an interdental brush can. That is why dental bodies such as the American Dental Association describe mouthwash as an optional extra to brushing and cleaning between teeth, never a replacement.",
          "What a good mouthwash can add: a little extra fluoride for people who get many cavities, short-term germ control after gum treatment or surgery, and fresher breath for a few hours. What it cannot do: remove tartar (hardened plaque, which needs a scaling), cure gum disease, fix a decayed tooth, or treat the real cause of long-term bad breath.",
        ],
      },
      {
        heading: "The main types on the pharmacy shelf",
        list: [
          "Cosmetic or \"fresh breath\" rinses — mainly flavour; they mask odour for a short time and do little for teeth or gums",
          "Fluoride mouthwash — adds fluoride to help harden enamel; useful for people with frequent cavities, braces, or a dry mouth, as advised by a dentist",
          "Chlorhexidine mouthwash — a strong medicated antiseptic (germ-killer), usually prescribed for a short course after gum treatment, surgery or extraction, or when brushing is temporarily difficult",
          "Alcohol-free versions — sting less and do not dry the mouth; a better choice if you have dry mouth, mouth ulcers or sensitive gums, and many families prefer them for personal or religious reasons",
          "\"Herbal\" or \"natural\" rinses — vary widely; check whether they contain fluoride, and don't assume natural means it can replace brushing",
        ],
      },
      {
        heading: "The chlorhexidine mistake we see often",
        paragraphs: [
          "Chlorhexidine works well for what it is meant for. A 2017 Cochrane review (an independent summary of the best available research) found that, used alongside normal brushing, chlorhexidine mouthrinse reduces plaque and mild gum inflammation — but it also found that it commonly causes brown staining on the teeth.",
          "The problem in Bangladesh is how long people use it. A patient is told to rinse for one week after an extraction, likes the clean feeling, and simply keeps buying the same bottle from the pharmacy for months. Long-term daily use brings side effects without extra benefit:",
        ],
        list: [
          "Brown or yellowish staining on teeth, fillings and the tongue — made worse by cha, coffee and paan",
          "A changed or dull sense of taste, especially for salty foods",
          "Faster build-up of tartar, meaning more frequent scaling",
          "A false sense of safety — bleeding gums may quieten down while the gum disease underneath continues",
        ],
      },
      {
        heading: "How to use mouthwash the right way",
        list: [
          "Don't rinse with mouthwash straight after brushing — the NHS advises using it at a different time of day (for example after lunch), so it does not wash away the fluoride left on your teeth by toothpaste",
          "If you are prescribed chlorhexidine, wait about 30 minutes after brushing before using it, because some toothpaste ingredients weaken its effect",
          "Use the amount and timing on the label or prescription, swish for the stated time, spit it out — don't swallow, and don't rinse with water afterwards unless told to",
          "Use chlorhexidine only for the number of days your dentist advises, not as a daily habit",
          "Keep mouthwash away from young children: the American Dental Association advises that children under 6 should not use it unless a dentist recommends it, because they tend to swallow it",
          "After an extraction, a gentle rinse with warm salt water (about half a teaspoon of salt in a glass of warm water) from the next day is often all you need — follow your dentist's instructions",
          "During Ramadan, many patients prefer to rinse after iftar rather than during the fast, to avoid swallowing any",
        ],
      },
      {
        heading: "When the bottle is hiding a problem",
        paragraphs: [
          "If you find you need mouthwash every day just to feel confident talking to people, the mouthwash is covering a symptom. In the summer heat and humidity, simple dehydration also makes breath worse — a glass of water helps more than another rinse. Book a dental check-up if you notice:",
        ],
        list: [
          "Bad breath that comes back within an hour or two of rinsing",
          "Gums that bleed when you brush, even if mouthwash seems to calm them",
          "A mouth ulcer, white or red patch, or rough area that has not healed in two weeks — especially if you use paan, zarda, gul or cigarettes",
          "A constantly dry, burning mouth, or a burning feeling every time you use mouthwash",
          "Brown stains that brushing won't remove after a long course of chlorhexidine — a professional scaling and polishing can usually remove them",
        ],
      },
    ],
    takeaway:
      "Mouthwash is an add-on, never a replacement for brushing — use chlorhexidine only for the days your dentist prescribes, and if you need a rinse every day to hide bad breath or bleeding gums, book a check-up at Maxface Dental Care in Malibagh so we can treat the cause, not just the smell.",
  },
  {
    slug: "child-braces-check-age-7-early-orthodontic-bangladesh",
    title: "Does Your Child Need Braces? Why the First Orthodontic Check Should Happen Around Age 7",
    excerpt:
      "Most parents in Bangladesh wait until after SSC to think about crooked teeth — by then, some problems that were easy to guide at age 7 need longer, costlier treatment. Here is what an early check looks for, and why most children only need watching, not braces.",
    category: "Orthodontics",
    date: "2026-12-17",
    readTime: "6 min read",
    image: "/images/blog/milk-teeth.jpg",
    imageAlt: "Smiling child showing a full set of teeth",
    intro: [
      "\"Let the milk teeth fall first, then we'll see.\" \"Braces can wait until after SSC.\" We hear these lines from parents in our Malibagh chamber almost every week. It makes sense — braces sound expensive, school is busy, and a child's crooked teeth often look like something they will grow out of.",
      "Sometimes they do. But a few bite problems are much easier to guide while the jaw is still growing, usually between about 7 and 10 years of age. An early check does not mean early braces. Most of the time it simply means a dentist looks, takes note, and tells you when to come back. With the annual exams over and the winter holidays here, this is a good time to get it done.",
    ],
    sections: [
      {
        heading: "Why age 7?",
        paragraphs: [
          "The American Association of Orthodontists recommends that every child has a check with an orthodontist (a dentist who specialises in straightening teeth and correcting bites) no later than age 7. By then, the first permanent molars and front teeth have usually come in, so a dentist can see how the upper and lower jaws meet and whether there is enough room for the teeth still to come.",
          "At this age the jaw bones are still growing. That growth can sometimes be guided with a simple appliance. Once growth slows in the teenage years, the same problem may need longer treatment, and occasionally tooth removal or even jaw surgery in adulthood. Early checking is about catching the small number of problems where timing really matters.",
        ],
      },
      {
        heading: "Signs worth a check, even before age 7",
        list: [
          "Upper front teeth sticking far forward (\"buck teeth\"), or lower front teeth sitting in front of the upper ones when the child bites",
          "Some top teeth biting inside the bottom teeth on one side (a crossbite), or the jaw shifting sideways when the child closes",
          "Front teeth that don't meet at all when the back teeth are together (an open bite)",
          "Milk teeth lost very early because of decay or injury, or lost very late, with the adult tooth coming in behind",
          "Severe crowding — new adult teeth coming in twisted or with no room at all",
          "Thumb sucking still going on after about 5 years of age, or the child breathing through the mouth and snoring most nights",
          "Difficulty biting or chewing, or a child who hides their smile because of teasing at school",
        ],
      },
      {
        heading: "The Bangladesh problem: \"milk teeth don't matter\"",
        paragraphs: [
          "One of the most common causes of crooked adult teeth we see is not genetics — it is untreated decay in milk teeth. Many families believe milk teeth will fall anyway, so a decayed back tooth is left until it hurts and then pulled out at the nearest pharmacy-side chamber. Sweet biscuits, chocolate, and sugary cha between meals make this decay very common in our children.",
          "A milk tooth is a natural space holder for the adult tooth growing underneath it. If a back milk tooth is lost years early, the teeth beside it slowly drift into the gap, and the adult tooth later finds no room — it comes in twisted, high up, or stays stuck in the bone. A simple space maintainer (a small wire-and-band device that keeps the gap open) fitted at the right time is far cheaper and quicker than braces later. This is a big reason why early checks are especially worthwhile here.",
        ],
      },
      {
        heading: "What early treatment can — and can't — do",
        paragraphs: [
          "For most children the outcome of an early check is: \"Everything is developing normally, come back in a year.\" When something does need attention, early (phase 1) treatment is usually short and aimed at one specific problem. It does not replace full braces later in every case, and parents should be told that honestly.",
          "There is good evidence for at least one benefit. A 2018 Cochrane review (an independent summary of the best available research) on children with prominent upper front teeth found that treatment started early, around age 7 to 11, reduced the chance of those front teeth being injured, compared with waiting until the teenage years. For children who play street cricket, football and run on hard school grounds, that matters. Early treatment may involve:",
        ],
        list: [
          "A space maintainer after early loss of a milk tooth",
          "A removable plate or a fixed expander to widen a narrow upper jaw and correct a crossbite",
          "An appliance to help a child break a long-standing thumb-sucking habit",
          "Removing a milk tooth that is blocking the adult tooth from coming in",
          "Simply monitoring — the most common and cheapest \"treatment\" of all",
        ],
      },
      {
        heading: "How to prepare for the first check",
        list: [
          "Bring any old dental X-rays or treatment papers, and tell the dentist about thumb sucking, snoring or mouth breathing",
          "Expect a short, painless visit: a look at the teeth and bite, and sometimes an X-ray to see the adult teeth still under the gums",
          "Ask clear questions: Is anything needed now? What happens if we wait? When should we come back?",
          "Keep treating decay in milk teeth — fillings and good brushing with fluoride toothpaste protect the space for adult teeth",
          "Plan follow-ups around school calendars; many families find the winter holidays and Eid breaks easiest",
        ],
      },
    ],
    takeaway:
      "You don't need to rush into braces, but you shouldn't wait for SSC either — get your child's teeth and bite checked around age 7 at Maxface Dental Care in Malibagh, and book the visit this winter holiday so any problem is caught while it is still small.",
  },
];

/** Display tags per post, shown on the article page next to the share row. */
const postTags: Record<string, string[]> = {
  "child-braces-check-age-7-early-orthodontic-bangladesh": ["Braces", "Kids' Orthodontics", "Milk Teeth"],
  "mouthwash-chlorhexidine-daily-use-guide-bangladesh": ["Mouthwash", "Chlorhexidine", "Oral Hygiene"],
  "gum-boil-pimple-on-gum-dead-tooth-abscess-bangladesh": ["Gum Boil", "Tooth Abscess", "Root Canal"],
  "asthma-inhaler-mouth-care-thrush-teeth-bangladesh": ["Asthma", "Oral Thrush", "Dry Mouth"],
  "salivary-gland-stone-swelling-under-jaw-eating-bangladesh": ["Salivary Stones", "Jaw Swelling", "Oral Surgery"],
  "probashi-home-leave-dental-treatment-plan-bangladesh": ["Working Abroad", "Treatment Planning", "Patient Guide"],
  "winter-cracked-lips-mouth-corners-cold-sores-bangladesh": ["Winter Care", "Cold Sores", "Lip Health"],
  "dengue-bleeding-gums-mouth-care-bangladesh": ["Dengue", "Bleeding Gums", "Patient Safety"],
  "cancer-treatment-chemo-radiotherapy-dental-care-bangladesh": ["Cancer Care", "Dry Mouth", "Patient Safety"],
  "elderly-parents-teeth-care-guide-bangladesh": ["Elderly Care", "Root Decay", "Family Care"],
  "heart-disease-bp-blood-thinners-dental-treatment-bangladesh": ["Heart Patients", "Blood Thinners", "Patient Safety"],
  "food-stuck-between-teeth-toothpick-floss-bangladesh": ["Food Impaction", "Flossing", "Gum Care"],
  "baby-teething-fever-myths-safe-relief-bangladesh": ["Teething", "Baby Care", "Kids' Dental Care"],
  "miswak-neem-charcoal-gul-traditional-teeth-cleaning-bangladesh": ["Miswak & Datun", "Toothpaste", "Oral Hygiene"],
  "antibiotics-painkillers-toothache-self-medication-bangladesh": ["Toothache", "Antibiotics", "Patient Safety"],
  "tooth-fillings-silver-vs-tooth-coloured-bangladesh": ["Tooth Fillings", "Cavities", "Restorative Dentistry"],
  "thumb-sucking-pacifier-mouth-breathing-child-teeth-bangladesh": ["Thumb-Sucking", "Kids' Dental Care", "Mouth Breathing"],
  "tooth-erosion-acidic-food-tetul-achar-bangladesh": ["Tooth Erosion", "Enamel Care", "Diet & Teeth"],
  "importance-of-regular-dental-checkups": ["Preventive Care", "Healthy Smile", "Dental Check-Up"],
  "root-canal-treatment-myths-vs-reality": ["Root Canal", "Tooth Pain", "Endodontics"],
  "braces-vs-clear-aligners": ["Braces", "Clear Aligners", "Smile Correction"],
  "wisdom-tooth-pain-when-to-remove": ["Wisdom Teeth", "Oral Surgery", "Tooth Extraction"],
  "paan-betel-nut-oral-cancer-bangladesh": ["Oral Cancer", "Tobacco", "Oral Health"],
  "dental-implants-permanent-solution-missing-teeth": ["Dental Implants", "Missing Teeth", "Restorative Care"],
  "oral-hygiene-routine-family-bangladesh": ["Oral Hygiene", "Brushing Tips", "Family Dental Care"],
  "bleeding-gums-diabetes-gum-disease": ["Gum Disease", "Diabetes", "Bleeding Gums"],
  "choosing-dental-clinic-dhaka-first-visit": ["Dental Clinic Dhaka", "Patient Guide", "First Visit"],
  "teeth-whitening-dhaka-safe-vs-risky": ["Teeth Whitening", "Cosmetic Dentistry", "Bright Smile"],
  "milk-teeth-matter-child-dental-care-bangladesh": ["Kids' Dental Care", "Milk Teeth", "Paediatric Dentistry"],
  "infant-tongue-tie-breastfeeding-bangladesh": ["Tongue-Tie", "Breastfeeding", "Infant Care"],
  "smoking-gul-zarda-gum-disease-bangladesh": ["Tobacco", "Gum Disease", "Oral Cancer"],
  "sugar-cha-soft-drinks-cavities-bangladesh": ["Sugar & Teeth", "Cavities", "Preventive Care"],
  "jaw-pain-clicking-tmj-disorder-treatment": ["Jaw Pain", "TMJ", "Teeth Grinding"],
  "sensitive-teeth-cold-water-causes-relief": ["Sensitive Teeth", "Enamel Care", "Tooth Pain"],
  "pregnancy-oral-health-safe-dental-care": ["Pregnancy", "Women's Health", "Gum Care"],
  "bad-breath-halitosis-causes-treatment": ["Bad Breath", "Fresh Breath", "Oral Hygiene"],
  "dental-xray-safety-digital-radiology": ["Dental X-Ray", "Diagnostics", "Patient Safety"],
  "toothache-emergency-solution-bangla": ["দাঁতের ব্যথা", "প্রাথমিক চিকিৎসা", "জরুরি সেবা"],
  "root-canal-cost-misconceptions-bangla": ["রুট ক্যানেল", "ভুল ধারণা", "দাঁতের চিকিৎসা"],
  "bleeding-gums-warning-bangla": ["মাড়ির রোগ", "রক্ত পড়া", "স্কেলিং"],
  "milk-teeth-care-bangla": ["দুধ দাঁত", "শিশুর যত্ন", "শিশু দন্তচিকিৎসা"],
  "wisdom-tooth-pain-bangla": ["আক্কেল দাঁত", "দাঁত তোলা", "ওরাল সার্জারি"],
  "paan-jorda-mouth-cancer-bangla": ["মুখের ক্যান্সার", "পান-জর্দা", "তামাক"],
  "teeth-whitening-safe-way-bangla": ["দাঁত সাদা করা", "হোয়াইটেনিং", "উজ্জ্বল হাসি"],
  "diabetes-dental-care-bangla": ["ডায়াবেটিস", "মাড়ির যত্ন", "দাঁতের চেকআপ"],
  "pregnancy-dental-treatment-bangla": ["গর্ভাবস্থা", "মায়ের যত্ন", "নিরাপদ চিকিৎসা"],
  "scaling-myths-bangla": ["স্কেলিং", "ভুল ধারণা", "দাঁতের যত্ন"],
  "denture-care-cleaning-fit-and-replacement": ["Dentures", "Restorative Care", "Denture Cleaning"],
  "dental-emergency-first-aid-before-the-chamber": ["Dental Emergency", "First Aid", "Patient Guide"],
  "recurring-mouth-ulcers-causes-treatment": ["Mouth Ulcers", "Oral Health", "Patient Guide"],
  "jaw-fracture-facial-injury-road-accident-bangladesh": ["Facial Trauma", "Oral Surgery", "Road Accidents"],
  "scaling-professional-teeth-cleaning-myths-facts": ["Scaling", "Gum Care", "Preventive Care"],
  "ramadan-fasting-oral-health-bangladesh": ["Ramadan", "Oral Hygiene", "Patient Guide"],
  "cracked-tooth-bad-habits-bangladesh": ["Cracked Tooth", "Restorative Dentistry", "Tooth Pain"],
  "dental-crowns-types-cost-lifespan-bangladesh": ["Dental Crowns", "Restorative Dentistry", "Zirconia Crowns"],
  "dry-mouth-xerostomia-causes-relief-bangladesh": ["Dry Mouth", "Oral Health", "Saliva Care"],
  "retainer-after-braces-avoiding-relapse-bangladesh": ["Retainers", "Orthodontics", "Braces Aftercare"],
  "dental-veneers-cost-care-bangladesh": ["Veneers", "Cosmetic Dentistry", "Smile Design"],
  "teeth-grinding-bruxism-stress-bangladesh": ["Bruxism", "Night Guard", "TMJ Care"],
  "dental-anxiety-fear-of-dentist-bangladesh": ["Dental Anxiety", "Patient Guide", "Dental Fear"],
  "tooth-extraction-aftercare-dry-socket-bangladesh": ["Tooth Extraction", "Dry Socket", "Oral Surgery"],
  "sinus-toothache-monsoon-vs-cavity-bangladesh": ["Sinus Toothache", "Diagnostics", "Monsoon Health"],
  "dental-bridge-missing-tooth-options-bangladesh": ["Dental Bridge", "Missing Teeth", "Restorative Dentistry"],
  "fissure-sealants-childrens-molars-bangladesh": ["Fissure Sealants", "Kids' Dental Care", "Preventive Care"],
};

export function getPostTags(post: BlogPost): string[] {
  return postTags[post.slug] ?? [post.category, "Oral Health", "Dental Care"];
}

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

const BN_MONTHS = [
  "জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন",
  "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর",
];
const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
const toBnDigits = (n: number) =>
  String(n).replace(/\d/g, (d) => BN_DIGITS[Number(d)]);

export function formatPostDate(iso: string, lang?: "en" | "bn"): string {
  const date = new Date(`${iso}T00:00:00`);
  if (lang === "bn") {
    // Hand-rolled so server (Node ICU) and browser render identical text —
    // toLocaleDateString("bn-BD") differs between the two and breaks hydration.
    return `${toBnDigits(date.getDate())} ${BN_MONTHS[date.getMonth()]} ${toBnDigits(date.getFullYear())}`;
  }
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
