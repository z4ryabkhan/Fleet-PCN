export type GuideSource = { label: string; url?: string };

export type GuideSection = {
  heading: string;
  body: string[];
};

export type Guide = {
  slug: string;
  category: "General" | "Councils" | "Private operators";
  title: string;
  metaDescription: string;
  summary: string;
  sections: GuideSection[];
  sources: GuideSource[];
};

const COMMON_SOURCES: GuideSource[] = [
  { label: "GOV.UK — Pay or appeal a parking ticket", url: "https://www.gov.uk/pay-parking-charge-notice" },
  { label: "Citizens Advice — parking tickets" },
];

export const GUIDES: Guide[] = [
  {
    slug: "how-to-appeal-a-parking-ticket",
    category: "General",
    title: "How to appeal a parking ticket in the UK",
    metaDescription:
      "A plain-English overview of appealing a UK parking ticket — whether it's a council Penalty Charge Notice or a private Parking Charge Notice, and what actually changes between the two.",
    summary:
      "The first thing that matters is who issued your ticket: a council (or TfL) issues a Penalty Charge Notice, a civil penalty; a private landowner's parking company issues a Parking Charge Notice, which is a contractual charge, not a fine. They look similar on paper but run on completely different rules.",
    sections: [
      {
        heading: "Work out which kind of ticket you have",
        body: [
          "A council or Transport for London Penalty Charge Notice (PCN) is issued under civil parking enforcement powers (the Traffic Management Act 2004). It's a civil debt, not a criminal fine, but councils can register unpaid ones as a debt through the county court if every stage of the appeal process is ignored.",
          "A private Parking Charge Notice — same three letters, different thing — is issued by a parking operator on private land (a supermarket, retail park, or private housing estate). It isn't a penalty in law at all; it's the operator's claim that you broke a contract formed by parking under their signed terms, and any 'charge' is really a claim for breach of contract.",
          "Both types usually carry a reference number, the alleged contravention, the amount, and a deadline. If you're not sure which you've got, check the issuer's name: a council name or 'TfL' means a council PCN; a company name (ParkingEye, Civil Enforcement Ltd, Excel Parking, and similar) means a private Parking Charge Notice.",
        ],
      },
      {
        heading: "If it's a council PCN",
        body: [
          "You can pay at a discount — commonly around half the full charge — if you pay within the early window the notice states (often 14 days, but check your own notice, as it varies by council and by whether the PCN was handed to you or issued by camera). Making an informal challenge within that window generally pauses the clock rather than losing the discount: most councils will re-open the discount period for a further set number of days if your challenge is rejected.",
          "If you do nothing and don't pay, the council follows up with a formal Notice to Owner (NTO), which gives you a fresh window — usually 28 days — to pay or submit a formal representation (the legal term for a council appeal) on a specific statutory ground (for example: no contravention occurred, you weren't the owner at the time, the signage was inadequate, or there were extenuating circumstances the council's own policy covers).",
          "If the council rejects your representation, you get a Notice of Rejection with a final right of appeal to an independent tribunal — the Traffic Penalty Tribunal (England outside London, and Wales) or London Tribunals (London boroughs and TfL). This is free, independent of the council, and decided by an adjudicator on the facts and the law — not on sympathy for mitigating circumstances the statutory grounds don't cover.",
        ],
      },
      {
        heading: "If it's a private Parking Charge Notice",
        body: [
          "There's no statutory representation stage — you appeal directly to the operator first. Do this in writing (their portal, usually) and keep a copy of what you sent and when.",
          "If the operator doesn't know who was driving, UK law (Schedule 4 of the Protection of Freedoms Act 2012) lets them instead pursue the registered keeper — but only if they issued their 'Notice to Keeper' correctly and within strict deadlines, and only if the notice includes specific wording the Act requires. A notice that's late or missing the required wording can mean keeper liability never transfers at all — one of the most common grounds appeals succeed on.",
          "If the operator rejects your appeal, you have one further free, independent route: POPLA, if the operator belongs to the British Parking Association, or the Independent Appeals Service (IAS), if they belong to the International Parking Community. Only operators with DVLA keeper-data access belong to one of these two bodies, and both offer a free second opinion before anyone goes near a court.",
          "Losing at POPLA or the IAS doesn't force you to pay on the spot — the operator would still need to sue you in the small claims track to actually enforce the charge, and you can raise the same defences there. In practice, most charges that are properly contested never make it that far.",
        ],
      },
      {
        heading: "What actually moves the needle",
        body: [
          "Evidence beats assertion. Photos of the signage (or the lack of it), a payment or permit receipt, a breakdown callout record, or proof you weren't the owner/keeper at the time all do far more work than simply saying the charge is unfair.",
          "Timing matters as much as substance — missing a deadline can forfeit a genuinely strong case, so the single most useful habit is knowing exactly when your window closes and acting before it, not after.",
        ],
      },
    ],
    sources: [
      { label: "GOV.UK — Pay or appeal a parking ticket", url: "https://www.gov.uk/pay-parking-charge-notice" },
      { label: "Protection of Freedoms Act 2012, Schedule 4", url: "https://www.legislation.gov.uk/ukpga/2012/9/schedule/4" },
      { label: "Traffic Penalty Tribunal", url: "https://www.trafficpenaltytribunal.gov.uk" },
      { label: "POPLA", url: "https://www.popla.co.uk" },
      { label: "Independent Appeals Service (IAS)", url: "https://www.theias.org" },
    ],
  },
  {
    slug: "free-vs-paid-ways-to-appeal",
    category: "General",
    title: "Free vs. paid ways to appeal a parking ticket",
    metaDescription:
      "Every formal appeal stage — council representations, tribunal appeals, POPLA and the IAS — is free. Here's what you're actually paying for when a service charges you to appeal.",
    summary:
      "Every official route to challenge a parking ticket — writing to the council, appealing to the operator, the Traffic Penalty Tribunal, London Tribunals, POPLA, and the IAS — costs nothing. No appeal service can buy you a channel that isn't already free to use yourself.",
    sections: [
      {
        heading: "What's always free",
        body: [
          "Submitting a representation to a council, a formal appeal to a private operator, and every independent tribunal stage (Traffic Penalty Tribunal, London Tribunals, POPLA, the IAS) cost nothing to use directly. Nobody needs to pay a third party just to be allowed to appeal.",
          "You can always write the appeal yourself, for free, using the issuer's own portal or postal address.",
        ],
      },
      {
        heading: "What a paid appeal service is actually selling",
        body: [
          "Time and judgement, not access. A paid service's real product is: reading the specific rules that apply to your ticket, identifying which ground is strongest for your facts, writing it in the form and tone that tends to land well, and tracking your deadlines so nothing is missed by accident.",
          "That's a legitimate thing to pay for if your time is worth more than the fee, or if you're not confident writing the argument yourself — but it's worth knowing exactly what you're buying, since the appeal channel itself was never behind a paywall.",
        ],
      },
      {
        heading: "Two common pricing models",
        body: [
          "No-win-no-fee: you pay a fee only if the appeal succeeds (or the charge is otherwise cancelled). This aligns the service's incentive with yours, but check exactly what counts as a 'win' and whether the fee is a flat amount or a share of what you saved.",
          "Subscription: a flat monthly fee for unlimited appeal help across your vehicle(s), usually with a fair-use limit. This tends to work out cheaper if you get more than the occasional ticket — for example, running a small fleet, or living somewhere you're ticketed often — and worse value if you only ever get one ticket a year.",
          "Either way, a legitimate service should tell you the price before you commit to anything, let you review the drafted appeal before it's sent, and never submit on your behalf without you confirming it first.",
        ],
      },
    ],
    sources: COMMON_SOURCES,
  },
  {
    slug: "popla-and-ias-explained",
    category: "General",
    title: "POPLA and the IAS: what they are and how they differ",
    metaDescription:
      "POPLA and the Independent Appeals Service (IAS) are the two free, independent final-appeal bodies for UK private parking charges. Here's who uses which, and what to expect.",
    summary:
      "POPLA and the IAS are the free, independent 'second opinion' stage for private Parking Charge Notices — which one applies depends entirely on which trade body the operator belongs to, not on anything you choose.",
    sections: [
      {
        heading: "Why two separate bodies exist",
        body: [
          "Private parking operators can only get a vehicle keeper's details from the DVLA if they belong to one of two government-approved accredited trade associations: the British Parking Association (BPA) or the International Parking Community (IPC). Each trade association runs its own independent appeals service as a condition of membership.",
          "POPLA (Parking on Private Land Appeals) handles appeals against BPA members. The IAS (Independent Appeals Service) handles appeals against IPC members. You don't get to pick — it's whichever body the operator who issued your ticket belongs to.",
        ],
      },
      {
        heading: "What they have in common",
        body: [
          "Both are free to use. Both are a second stage only — you must appeal to the operator directly first, and can only escalate to POPLA or the IAS if the operator rejects that appeal and gives you a reference code to do so.",
          "Both decide appeals on the papers (your written case plus any evidence you upload, and the operator's response) rather than a hearing, and both publish their own current guidance on timescales and process — check the live POPLA or IAS site for exact current turnaround times rather than relying on a fixed number, since these can change.",
          "Neither can order you to pay anything. Losing an appeal doesn't create new enforcement powers for the operator — it simply means that stage didn't go your way, and the operator would still have to sue you to actually collect, in which case you could raise the same arguments again in court.",
        ],
      },
      {
        heading: "Making the most of either one",
        body: [
          "Repeat, briefly, the single strongest ground from your original appeal to the operator — don't bury it under several weaker points.",
          "Attach the evidence that supports it directly (a photo, a receipt, the specific clause of the operator's own signage or terms you're relying on) rather than describing it only in prose.",
          "If your ground is about the Notice to Keeper itself — late, or missing required wording — say exactly which requirement of Schedule 4 of the Protection of Freedoms Act 2012 you believe wasn't met, since that's a question of fact the adjudicator can check directly against the notice.",
        ],
      },
    ],
    sources: [
      { label: "POPLA", url: "https://www.popla.co.uk" },
      { label: "Independent Appeals Service (IAS)", url: "https://www.theias.org" },
      { label: "British Parking Association" },
      { label: "International Parking Community" },
    ],
  },
  {
    slug: "council-parking-tickets-explained",
    category: "General",
    title: "Council parking tickets (PCNs) explained",
    metaDescription:
      "What a council Penalty Charge Notice actually is, the discount window, the Notice to Owner stage, and how the Traffic Penalty Tribunal / London Tribunals appeal works.",
    summary:
      "A council PCN is a civil penalty, not a criminal fine — and it comes with a structured, multi-stage process that gives you more than one chance to challenge it before it can ever become an enforceable debt.",
    sections: [
      {
        heading: "The discount window",
        body: [
          "Most councils let you pay at a reduced rate — often around 50% — if you pay within an early window stated on the notice itself (commonly 14 days, but this varies, so always check your own PCN). Submitting an informal challenge inside that window typically pauses it rather than forfeiting it: if the council rejects your challenge, most reopen the discounted rate for a further fixed period from the date of their rejection letter, rather than making you pay the full amount for having tried.",
        ],
      },
      {
        heading: "Notice to Owner and formal representations",
        body: [
          "If a PCN is left unpaid and unchallenged, the council follows up with a Notice to Owner (NTO) — this is the formal escalation, and it's the point at which the registered keeper (not necessarily the driver) becomes responsible for responding. You then have a further window, usually 28 days from the NTO, to either pay or submit a formal representation on one of the statutory grounds: that no contravention occurred, that you weren't the owner/keeper at the relevant time, that the vehicle was taken without consent, that the penalty exceeds the amount actually payable, or specific procedural grounds the regulations set out.",
        ],
      },
      {
        heading: "The tribunal stage",
        body: [
          "If the council rejects your representation, its Notice of Rejection gives you a final window — usually 28 days — to appeal to an independent adjudicator: the Traffic Penalty Tribunal for councils in England outside London and in Wales, or London Tribunals for London boroughs and TfL. This costs nothing and is decided entirely independently of the council.",
          "The adjudicator can only rule on the legal grounds actually available — they can't simply decide a penalty is 'unfair' outside those grounds, so a representation or appeal is strongest when it's pinned to one of the specific statutory reasons rather than a general sense of unfairness.",
        ],
      },
    ],
    sources: [
      { label: "GOV.UK — Pay or appeal a parking ticket", url: "https://www.gov.uk/pay-parking-charge-notice" },
      { label: "Traffic Penalty Tribunal", url: "https://www.trafficpenaltytribunal.gov.uk" },
      { label: "London Tribunals" },
      { label: "Traffic Management Act 2004", url: "https://www.legislation.gov.uk/ukpga/2004/18/contents" },
    ],
  },
  {
    slug: "private-parking-charges-explained",
    category: "General",
    title: "Private Parking Charge Notices explained",
    metaDescription:
      "Private Parking Charge Notices aren't fines — they're a contractual claim. Here's how keeper liability under POFA 2012 actually works, and the grounds that most often succeed.",
    summary:
      "A private Parking Charge Notice is a civil claim for an alleged breach of the parking terms on that land, not a government penalty — and the rules on who can be pursued, and how, are set out in detail in Schedule 4 of the Protection of Freedoms Act 2012.",
    sections: [
      {
        heading: "It's a contract claim, not a fine",
        body: [
          "Parking on private land under signed terms (entering the car park, taking a ticket, or simply driving past clearly displayed signage) is treated in law as accepting a contract. A 'Parking Charge Notice' is the operator's claim that you broke a term of that contract — typically overstaying, not displaying a valid permit, or parking outside marked bays.",
          "Because it's a contract claim, not a penalty, the operator has no automatic power to collect it — ultimately they'd have to prove the breach and the charge was fair in a small claims court, which is why so many appeals succeed simply by making the operator's case harder to prove.",
        ],
      },
      {
        heading: "How keeper liability actually works",
        body: [
          "If the operator doesn't know who was driving, Schedule 4 of the Protection of Freedoms Act 2012 lets them pursue the registered keeper instead — but only if very specific conditions are met. If a Notice to Driver was given at the time, the follow-up Notice to Keeper must be issued within a tightly defined window after that. If no Notice to Driver was given at all, the Notice to Keeper itself must be delivered within 14 days of the parking period ending.",
          "The notice must also include prescribed wording set out in the Act, warning the keeper of the consequences and inviting them to name the driver. Get any of this wrong — late, or missing the required wording — and keeper liability may never transfer at all. This is one of the single most common, and most technical, grounds an appeal can succeed on, and it's a question you can check directly against the dates on your own notice.",
        ],
      },
      {
        heading: "Other grounds worth checking",
        body: [
          "Signage: was the charge and the terms clearly and conspicuously displayed where you'd actually see them before parking, not just somewhere on site?",
          "Grace periods: industry codes of practice set minimum grace periods both to find a space and after a stay ends before a charge can be issued — a charge issued inside that window is on weak ground.",
          "Genuine mitigating circumstances: a documented breakdown, a medical emergency, or a misread/similar registration plate are all commonly accepted if you have the evidence to back them up.",
        ],
      },
    ],
    sources: [
      { label: "Protection of Freedoms Act 2012, Schedule 4", url: "https://www.legislation.gov.uk/ukpga/2012/9/schedule/4" },
      { label: "POPLA", url: "https://www.popla.co.uk" },
      { label: "Independent Appeals Service (IAS)", url: "https://www.theias.org" },
    ],
  },
  {
    slug: "notice-to-owner-and-notice-to-keeper",
    category: "General",
    title: "Notice to Owner vs. Notice to Keeper: why the deadline on this letter matters",
    metaDescription:
      "Notice to Owner (councils) and Notice to Keeper (private operators) look similar but trigger different legal processes — and the deadline on each one is often the single most important date in your case.",
    summary:
      "Both letters mean the same thing in plain English — 'we couldn't resolve this with the driver, so we're now coming to whoever's name is on the log book' — but they sit in two completely different legal frameworks, with different deadlines and different consequences for missing them.",
    sections: [
      {
        heading: "Notice to Owner (council PCNs)",
        body: [
          "Issued under the Traffic Management Act 2004 once a council PCN has gone unpaid and unchallenged for a set period (commonly 28 days). It restarts the clock: you typically get a further 28 days to pay or submit a formal representation.",
          "Ignoring an NTO is the single worst thing you can do with one — it's the step that leads toward a Charge Certificate, and ultimately registration as an uncontested debt through the Traffic Enforcement Centre, after which challenging the merits becomes far harder.",
        ],
      },
      {
        heading: "Notice to Keeper (private Parking Charge Notices)",
        body: [
          "Issued under Schedule 4 of the Protection of Freedoms Act 2012, this is how a private operator shifts liability from an unidentified driver to the registered keeper. Its own validity depends on strict timing (14 days if no Notice to Driver was given at the time; a different window if one was) and on including specific prescribed wording.",
          "Unlike an NTO, a Notice to Keeper doesn't have any statutory enforcement power behind it on its own — but it does start the clock on your right to appeal to the operator, and then to POPLA or the IAS if that's rejected.",
        ],
      },
      {
        heading: "The one habit that protects you from both",
        body: [
          "Read the actual date printed on the letter, not the date you opened the envelope, and count forward from that. Appeals that would otherwise succeed are regularly lost purely on being a day or two outside the window — not on the merits of the case itself.",
        ],
      },
    ],
    sources: [
      { label: "Traffic Management Act 2004", url: "https://www.legislation.gov.uk/ukpga/2004/18/contents" },
      { label: "Protection of Freedoms Act 2012, Schedule 4", url: "https://www.legislation.gov.uk/ukpga/2012/9/schedule/4" },
    ],
  },
  {
    slug: "evidence-that-helps-your-appeal",
    category: "General",
    title: "What evidence actually helps a parking appeal",
    metaDescription:
      "The specific types of evidence that tend to move the outcome of a parking ticket appeal — signage, payment proof, breakdown records, and more.",
    summary:
      "Appeals succeed or fail on specifics, not sentiment. A short list of the evidence types that most often make a real difference, and why each one works.",
    sections: [
      {
        heading: "Proof you paid or had permission",
        body: [
          "A payment receipt, a permit, a resident's parking voucher, or a pre-booking confirmation — anything that shows you were entitled to be there, even if it doesn't match perfectly (a receipt for a slightly different bay, a permit for the wrong-looking vehicle) is still worth submitting; minor mismatches are a common and genuine cause of mistaken tickets.",
        ],
      },
      {
        heading: "Photos of the signage (or its absence)",
        body: [
          "A photo taken at the location showing unclear, missing, obstructed, or poorly positioned signage directly undermines the claim that you agreed to specific terms by parking there. Take it from roughly where a driver would actually be looking, not standing directly underneath the sign.",
        ],
      },
      {
        heading: "Breakdown, medical, or emergency evidence",
        body: [
          "A breakdown recovery record (AA, RAC, or similar), a hospital attendance record, or comparable documentation for a genuine emergency is commonly accepted as a mitigating circumstance — provided it's evidenced, not just described.",
        ],
      },
      {
        heading: "Proof you weren't the owner or keeper at the time",
        body: [
          "A sale invoice, a V5C transfer confirmation, or a lease/hire agreement showing the vehicle had already changed hands (or hadn't yet) at the date of the alleged contravention is one of the strongest grounds available, since liability generally follows who was the keeper on that specific date.",
        ],
      },
      {
        heading: "The notice itself",
        body: [
          "Keep the original notice and any date-stamped envelope or email. For private Parking Charge Notices in particular, the dates on the notice are themselves evidence — they're what a Notice to Keeper timing challenge is actually checked against.",
        ],
      },
    ],
    sources: COMMON_SOURCES,
  },
];

export function getGuideBySlug(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
