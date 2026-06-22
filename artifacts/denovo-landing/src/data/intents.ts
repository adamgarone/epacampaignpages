import heroNewParents from "@assets/generated_images/hero-new-parents.jpg";
import heroNewlyMarried from "@assets/generated_images/hero-newly-married.jpg";
import heroHomeowners from "@assets/generated_images/hero-homeowners.jpg";
import heroAfterLoss from "@assets/generated_images/hero-after-loss.jpg";
import heroBusinessOwners from "@assets/generated_images/hero-business-owners.png";
import heroDiySwitcher from "@assets/generated_images/hero-diy-switcher.png";
import heroRetirement from "@assets/generated_images/hero-retirement.jpg";
import type { Quote } from "@/data/shared";

export interface HeroContent {
  headline: string;
  subhead: string;
  checklist: string[];
  primaryCta: string;
  secondaryCta: string;
  image: string;
  imageAlt: string;
}

export interface WhyContent {
  eyebrow: string;
  heading: string;
  body: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqContent {
  eyebrow: string;
  heading: string;
  items: FaqItem[];
}

export interface FinalCta {
  heading: string;
  subhead: string;
  primaryCta: string;
  secondaryCta: string;
}

export interface IntentPage {
  index: string;
  slug: string;
  path: string;
  navLabel: string;
  eyebrow: string;
  seoTitle: string;
  seoDescription: string;
  hero: HeroContent;
  why: WhyContent;
  quote: Quote;
  faq: FaqContent;
  finalCta: FinalCta;
}

const defaultChecklist = [
  "Licensed attorney reviews every plan",
  "No office visit required",
  "Complete in 2-4 evenings",
];

function placeholderWhy(): WhyContent {
  return {
    eyebrow: "Why this matters",
    heading: "Placeholder heading — replace with this page's copy",
    body: "Placeholder copy — replace this with this page's \"why this matters\" copy when you review the page.",
  };
}

function placeholderFaq(heading: string): FaqContent {
  return {
    eyebrow: "Common questions",
    heading,
    items: Array.from({ length: 6 }, (_, i) => ({
      question: `Placeholder question ${i + 1} — replace with this page's copy`,
      answer:
        "Placeholder answer — replace this with the final answer when you review this page.",
    })),
  };
}

export const intents: IntentPage[] = [
  {
    index: "01",
    slug: "estate-planning-new-parents",
    path: "/estate-planning-new-parents",
    navLabel: "New Parent",
    eyebrow: "Intent 01 — New Parent",
    seoTitle: "Estate Planning for New Parents | Protect Your Child | DeNovo",
    seoDescription:
      "Protect your child from day one with a complete estate plan reviewed by a licensed attorney. Name a guardian, avoid probate, and finish in a few evenings.",
    hero: {
      headline: "Protect your children's future.",
      subhead:
        "Make sure your children are protected no matter what happens, with a complete estate plan reviewed and approved by <EPA name>, a licensed attorney in <state>.",
      checklist: [
        "Licensed attorney reviews every plan",
        "Named guardian for your child",
        "Create your plan online, on your time",
        "No office visit required",
      ],
      primaryCta: "Start my family estate plan",
      secondaryCta: "Book a free consultation",
      image: heroNewParents,
      imageAlt: "New parents holding their sleeping newborn at home",
    },
    quote: {
      text: "As a father and an estate planning attorney I know the importance of having a plan to protect my kids future. I've seen the turmoil created when there's no plan in place - the cost, the time, the anguish when courts are making decisions for a family they don't know.",
      author: "<EPA name>, Esq. — Estate Planning Attorney",
    },
    why: {
      eyebrow: "Why this matters",
      heading: "Most new parents mean to create an estate plan. Most never do.",
      body: "An estate plan is not something that can wait — it's the decision that determines who raises your child if something happens to you. Without a named guardian, a court decides. Without a trust, your assets could be tied up in court for months while your family waits.\n\nThe good news: you can easily protect against this starting right now.",
    },
    faq: {
      eyebrow: "Common questions",
      heading: "Common questions new parents have about their estate plan",
      items: [
        {
          question: "If both parents die, who decides who raises our child?",
          answer:
            "Without a legally documented guardianship designation in your estate plan, a court decides — not your family, not your closest friends. The judge applies a \"best interests of the child\" standard, but they have no way of knowing your values, your parenting vision, or who your child already knows and trusts. A guardianship designation in your will puts that decision in writing, legally, before it is ever needed. It is the single most important document a new parent can create.",
        },
        {
          question: "What happens to my child financially if I die without a will or trust?",
          answer:
            "Without a will or trust, your state's laws govern how your assets are distributed — and those laws were not written with your family in mind. If assets pass to a minor child, a court typically appoints a financial guardian to control that money until your child turns 18 or 21, at which point the full sum is released outright regardless of maturity. A revocable living trust lets you control when and how your child receives their inheritance, appoint a trustee you actually trust, and bypass the court process entirely.",
        },
        {
          question: "Do new parents really need a trust, or is a will enough?",
          answer:
            "A will is better than nothing — but it goes through probate, which is a public court process that can take six to eighteen months and cost thousands in legal fees before your family accesses anything. A revocable living trust avoids probate entirely: assets transfer directly to your named beneficiaries, including a trustee managing funds for your child, without court involvement. For new parents, the trust also solves a problem a will cannot — it controls how and when your child receives money, not just who gets it.",
        },
        {
          question: "How do I choose a guardian for my child, and what should I consider?",
          answer:
            "Choosing a guardian is a deeply personal decision. The legal standard is \"best interests of the child,\" but you know your child better than any court. Consider: shared values around education, discipline, and daily life; the depth of the existing relationship between the potential guardian and your child; geographic proximity and whether your child would need to change schools or leave their community; the guardian's financial stability; and whether they are genuinely willing and able to take on the role. Always have a direct conversation with the person before naming them. And always name a backup — circumstances change.",
        },
        {
          question: "When should new parents create an estate plan — before or after the baby arrives?",
          answer:
            "Before, if possible. If not, within the first few months after birth. A child born without a guardianship designation in place has no legal protection if something happens to both parents in those early weeks. Waiting for the \"right time\" is the most common reason new parents delay — and the one most likely to result in a court deciding what happens to your child. The process does not have to be completed in one sitting. Most new parents complete their plan in two to four evenings using the DeNovo platform, working at their own pace.",
        },
        {
          question: "What documents does a complete estate plan include for a new parent?",
          answer:
            "A complete estate plan for a new parent typically includes five documents. A revocable living trust, which holds your assets and controls how and when they pass to your child without going through probate. A pour-over will, which captures anything outside the trust and directs it correctly. A guardianship designation, which legally names who raises your child if you cannot. A durable power of attorney, which designates who manages your finances if you become incapacitated. And a healthcare directive, which documents your medical wishes so your family does not face those decisions alone. Each document serves a distinct purpose — together they create complete protection.",
        },
      ],
    },
    finalCta: {
      heading: "Don't wait for the right moment. For new parents, this is it.",
      subhead: "Attorney-reviewed and approved plans completed in days.",
      primaryCta: "Start my family estate plan",
      secondaryCta: "Book a free consultation instead",
    },
  },
  {
    index: "02",
    slug: "estate-planning-newly-married",
    path: "/estate-planning-newly-married",
    navLabel: "Newly Married",
    eyebrow: "Intent 02 — Newly Married",
    seoTitle: "Estate Planning for Newlyweds & Married Couples | DeNovo",
    seoDescription:
      "Just married? Protect what you're building together with a joint estate plan reviewed by a licensed attorney. No office visit required.",
    hero: {
      headline: "Protect what you're building together.",
      subhead:
        "Marriage is one of the most important moments to build an estate plan. Make sure everything you're building together goes to each other no matter what happens, with a complete estate plan reviewed and approved by <EPA name>, a licensed attorney in <state>.",
      checklist: [
        "Licensed attorney reviews every plan",
        "Joint estate plan for couples",
        "Create your plan online, on your time",
        "No office visit required",
      ],
      primaryCta: "Start our estate plan",
      secondaryCta: "Book a free consultation",
      image: heroNewlyMarried,
      imageAlt: "Newly married couple relaxing together at home",
    },
    quote: {
      text: "Marriage is the moment your lives and your finances truly join together. As a husband and an estate planning attorney, I'd never leave the 'what if' scenario to chance. I've seen couples assume the law will automatically protect their spouse and sometimes it doesn't. An estate plan makes your wishes for each other clear, legal, and impossible to ignore.",
      author: "<EPA name>, Esq. — Estate Planning Attorney",
    },
    why: {
      eyebrow: "Why this matters",
      heading: "Most couples spend months planning the wedding. Most spend no time on their estate plan.",
      body: "Marriage is one of the most significant legal events of your life, and the law does not automatically update to reflect your intentions should something happen. Without a will or trust, your state decides who inherits your assets, who controls your finances if you're incapacitated, who raises your children if you cannot, and who makes any final health care decisions. An estate plan does not require a fortune. It requires a decision to proect each other, to make your intentions legal before life makes them irrelevant.",
    },
    faq: {
      eyebrow: "Common questions",
      heading: "Common questions newlyweds have about their estate plan",
      items: [
        {
          question: "Does getting married automatically mean my spouse inherits everything if I die?",
          answer:
            "Getting married does not automatically protect your spouse the way most couples assume. Without a will or trust in place, your state's laws determine what happens to your assets and those laws vary significantly. In some states, the law may split assets between a surviving spouse and children from a previous relationship, or other relatives, even if that was never your intention. A joint revocable living trust is the most direct way to ensure everything you are building together goes to each other — clearly, legally, and without a court deciding for you.",
        },
        {
          question: "Can my spouse make financial or medical decisions for me in an emergency — even though we're married?",
          answer:
            "Marriage alone does not grant your spouse the legal authority to act on your behalf. If you become incapacitated before your estate plan is complete, your spouse would not have the legal authority to make medical decisions for you even though you are married. Without a durable power of attorney, a hospital may refuse your spouse access to your accounts or medical information. Without a healthcare directive, doctors are not legally required to follow your spouse's wishes about your treatment. Two documents — a durable power of attorney and a healthcare directive solve both problems completely.",
        },
        {
          question: "What happens to our estate plan when we have children — do we need a new one?",
          answer:
            "You do not need to start from scratch, but you do need to make meaningful additions. When children arrive, the most critical new element is a guardianship designation — the legal document that names who raises your child if both parents die. Without it, a court decides, with no input from you. A revocable living trust also needs to be updated to specify how and when your children inherit, and who manages those assets as trustee until they are old enough to do so themselves. The strongest estate plans are built for where a couple is going, not just where they are today.",
        },
        {
          question: "What happens to my pre-marital assets — my savings, investments, or property I owned before the wedding?",
          answer:
            "Pre-marital assets such as savings, investments, property, or inheritances you brought into the marriage do not automatically become joint property, and they are not automatically protected for your spouse if you die. Without an estate plan, those assets are still subject to your state's laws, which may direct them in ways you never intended. A revocable living trust lets you make explicit decisions about pre-marital assets: what goes to your spouse, what is held separately, and how any future children factor in. It is not just about your own assets either — if you are named in a parent's trust or expecting an inheritance, those details need to be part of the conversation too.",
        },
        {
          question: "Do we need separate wills, or can married couples share one estate plan?",
          answer:
            "Each spouse needs their own individual documents — but a couple typically builds around a shared structure. A joint will allows two people to create and sign one document, but joint wills are not common because they can only be modified while both spouses are alive, which creates significant complications when one spouse outlives the other. The more effective approach for most couples is a joint revocable living trust — a single trust that holds shared assets and governs distribution — combined with individual pour-over wills, powers of attorney, and healthcare directives for each spouse. This structure gives you shared control of what you're building together and individual protection for each of you personally.",
        },
        {
          question: "How soon after getting married should we create an estate plan?",
          answer:
            "As soon as possible — ideally within the first year of marriage. Many couples forget to update beneficiary designations or legal documents after the wedding, and those details can make a significant difference. Life insurance policies, 401(k)s, and IRAs pass to whoever is named as beneficiary — regardless of what your will says. If you never updated those designations after getting married, your spouse may not inherit them at all. Beyond beneficiaries, the earlier a couple creates a joint estate plan, the more control they have over decisions that grow more complex over time: buying a home, starting a family, building a business. Peace of mind is the top motivator for starting an estate plan, especially among women — and that peace of mind is available the moment the plan is complete, not years from now.",
        },
      ],
    },
    finalCta: {
      heading: "Don't wait for the right moment. The time to plan together is now.",
      subhead: "Attorney-reviewed and approved plans completed in days.",
      primaryCta: "Start our estate plan",
      secondaryCta: "Book a free consultation instead",
    },
  },
  {
    index: "03",
    slug: "estate-planning-homeowners",
    path: "/estate-planning-homeowners",
    navLabel: "Home Purchase",
    eyebrow: "Intent 03 — Home Purchase",
    seoTitle: "Estate Planning for Homeowners | Keep Your Home Out of Probate | DeNovo",
    seoDescription:
      "Bought a home? Protect your biggest asset and keep it out of probate with a living trust reviewed by a licensed attorney. No office visit required.",
    hero: {
      headline: "Most homeowners assume their family inherits their home. Most are wrong.",
      subhead:
        "Without an estate plan, your home doesn't automatically pass to the people you love. It enters a court process that can take months and cost thousands — reviewed and approved by <EPA name>, a licensed attorney in <state>, a living trust changes that.",
      checklist: [
        "Licensed attorney reviews every plan",
        "Keep your home out of probate",
        "Create your plan online, on your time",
        "No office visit required",
      ],
      primaryCta: "Start my estate plan",
      secondaryCta: "Book a free consultation",
      image: heroHomeowners,
      imageAlt: "Couple holding the keys to their new home",
    },
    quote: {
      text: "As a homeowner and an estate planning attorney, I've seen what happens when there's no plan. Families waiting months to years to access a house they're supposed to inherit. Legal fees eating into the equity someone spent years building. A simple trust would have prevented all of it.",
      author: "<EPA name>, Esq. — Estate Planning Attorney",
    },
    why: {
      eyebrow: "Why this matters",
      heading: "You just made one of the biggest financial decision of your life. This is the right time to protect it.",
      body: "Without an estate plan, your property doesn't pass directly to your family — it enters a court process first. That can take over a year, cost thousands, and leave your family in limbo over a home they may need right now. A living trust removes the court from the equation. Your home goes where you choose, when you choose.",
    },
    faq: {
      eyebrow: "Common questions",
      heading: "Common questions new homeowners have about their estate plan",
      items: [
        {
          question: "What happens to my home if I die without a will or trust?",
          answer:
            "If you die without a will or trust, your home does not automatically pass to the person you intend. Without proper documentation, your property is subject to your state's intestacy laws, which may not align with your wishes. In most states, that means a court-supervised probate process that can take six to eighteen months before your family has any legal access to the property — the ability to sell it, refinance it, or in some cases even occupy it. A revocable living trust solves this entirely. When your home is held in trust, it transfers directly to your named beneficiaries the moment you die, with no court involvement, no waiting period, and no public record.",
        },
        {
          question: "Does a will keep my home out of probate?",
          answer:
            "A will does not avoid probate — it only directs how your probated assets are distributed. Even if you have a will, your family must still go through probate. A will only dictates how your probated assets are distributed according to state laws, which may conflict with your personal wishes. That means even a perfectly written will requires your home to pass through the court system before your family can take ownership. A revocable living trust is a fundamentally different tool — it removes your home from the probate process entirely, so your successor trustee can transfer ownership to your heirs immediately, without petitioning a court.",
        },
        {
          question: "Can I put my home in a trust if I still have a mortgage?",
          answer:
            "Yes — and this is one of the most common questions new homeowners ask. Federal law, specifically the Garn-St. Germain Depository Institutions Act of 1982, protects homeowners who transfer their property into a revocable living trust. As long as the borrower remains a beneficiary and continues living in the home, the lender cannot enforce the due-on-sale clause. Your mortgage stays fully in force, your payments continue as normal, and the lender retains its security interest in the property. The practical steps: notify your lender of the transfer, update your homeowner's insurance to reflect the trust as owner, and record a new deed retitling the property in the name of the trust. Your attorney handles all of this.",
        },
        {
          question: "How do I actually transfer my home into a trust — what does the process involve?",
          answer:
            "Placing your home in a trust involves three practical steps. First, a licensed estate planning attorney drafts the trust document, naming you as the initial trustee and designating your successor trustee — the person who manages and transfers the property when you die or become incapacitated. Second, a new deed is prepared and recorded with your county, retitling the property from your individual name into the name of the trust. This step is crucial: if you skip the deed transfer, your house remains subject to probate, even if you mention it in the trust document. Third, your homeowner's insurance is updated to reflect the trust as owner. The entire process typically takes a few weeks and is handled by your attorney. You continue living in, managing, selling, or refinancing the home exactly as before.",
        },
        {
          question: "What is probate, and why do homeowners want to avoid it?",
          answer:
            "Probate is the court-supervised legal process that transfers ownership of your assets — including your home — after you die. In many states, probate can last anywhere from a few months to over a year, especially if there are legal disagreements or missing documents. Expenses can add up quickly, including court fees, attorney bills, and costs for keeping the property safe and maintained. Beyond the cost and delay, probate is a public process — the value of your home, the details of your estate, and the identities of your beneficiaries become part of the public record. A living trust results in greater privacy, as trusts are not subject to the public record process that probate entails. For most homeowners, avoiding probate is the primary reason to create a trust — and the home is usually the asset that makes it most worthwhile.",
        },
        {
          question: "What else should a homeowner include in an estate plan beyond the trust?",
          answer:
            "A revocable living trust handles your home — but a complete estate plan for a homeowner includes four additional documents that work alongside it. A pour-over will captures any assets outside the trust and ensures they flow to the right place. A durable power of attorney designates who manages your finances and property — including your home — if you become incapacitated before you die. If you financed the purchase of your home, you likely now have a significant mortgage. Life insurance can help protect your loved ones by providing funds to cover that obligation if something happens to you, allowing a surviving spouse or family member to remain in the home. And a healthcare directive documents your medical wishes so your family never faces those decisions alone. Together, these five documents — trust, will, power of attorney, healthcare directive, and reviewed life insurance — create complete protection for you, your home, and the people who depend on both.",
        },
      ],
    },
    finalCta: {
      heading: "You chose every detail of this home. Choose who it goes to.",
      subhead: "Attorney-reviewed and approved plans completed in days.",
      primaryCta: "Start my estate plan",
      secondaryCta: "Book a free consultation instead",
    },
  },
  {
    index: "04",
    slug: "estate-planning-after-loss-or-illness",
    path: "/estate-planning-after-loss-or-illness",
    navLabel: "Death / Illness",
    eyebrow: "Intent 04 — Death in the Family / Illness",
    seoTitle: "Estate Planning After a Loss or Diagnosis | DeNovo",
    seoDescription:
      "You've seen what happens without a plan. Put yours in place now with a complete estate plan reviewed by a licensed attorney. No office visit required.",
    hero: {
      headline: "Some moments make you see everything differently.",
      subhead:
        "A loss. A diagnosis. A conversation you weren't ready for. The people who depend on you need a plan in place. Make sure everything you've built goes exactly where it should, reviewed and approved by <EPA name>, a licensed attorney in <state>.",
      checklist: [
        "Licensed attorney reviews every plan",
        "Get started today",
        "Create your plan online, on your time",
        "No office visit required",
      ],
      primaryCta: "Start my estate plan",
      secondaryCta: "Book a free consultation",
      image: heroAfterLoss,
      imageAlt: "An adult child comforting their elderly parent at home",
    },
    quote: {
      text: "I've sat across from families who are already going through the hardest thing they've ever faced — and then had to tell them the estate wasn't protected. The grief doesn't stop. The legal process doesn't care. Getting your plan in place now is the one thing that lets your family focus on each other when it matters most.",
      author: "<EPA name>, Esq. — Estate Planning Attorney",
    },
    why: {
      eyebrow: "Why this matters",
      heading: "Most people mean to get to it. Not everyone does.",
      body: "You've just been reminded that time isn't guaranteed. The people who depend on you, the assets you've built, the wishes only you know — none of it is protected until it's in writing. Without a plan, a court steps in and makes decisions for a family it doesn't know. Getting your estate plan done now, while you have an opportunity to do it right, is the most important thing you can do for the people you love.",
    },
    faq: {
      eyebrow: "Common questions",
      heading: "Common questions families have about estate planning after a loss or diagnosis",
      items: [
        {
          question: "What happens to someone's assets if they die without a will or estate plan?",
          answer:
            "When someone dies without a will or estate plan, their assets are distributed according to their state's intestacy laws, not according to their wishes. A court decides who inherits the home, the savings, and everything else — and the process can take months or longer while the family waits. The people the deceased intended to provide for may receive nothing, or far less than intended, depending on how the state's rules apply to their specific family structure.",
        },
        {
          question: "How long does it take to settle an estate after someone dies?",
          answer:
            "Settling an estate after someone dies typically takes six to eighteen months, and often longer when there is no trust in place. The timeline depends on whether the estate goes through the court process, the complexity of the assets, and whether family members are in agreement. A living trust, established before death, can bypass that process entirely and transfer assets to the right people in a matter of weeks.",
        },
        {
          question: "Do I need an estate plan if I'm young or don't have many assets?",
          answer:
            "You need an estate plan regardless of age or asset level, because an estate plan isn't only about wealth — it's about who makes decisions for you if you can't. Without one, a court appoints someone to manage your finances and healthcare if you become incapacitated. It also determines who raises your children if you have them. The value of a plan isn't measured in dollars. It's measured in the decisions you've already made for the people who depend on you.",
        },
        {
          question: "Can I create an estate plan even after a serious illness diagnosis?",
          answer:
            "You can create an estate plan after a serious illness diagnosis in most cases. The legal requirement is mental capacity, not physical health. Acting as soon as possible after a diagnosis ensures you have the fullest range of options and the time to make considered decisions with your attorney. Waiting until capacity becomes uncertain removes those options. Most people are able to complete a plan within a few evenings through a guided online platform with licensed attorney review.",
        },
        {
          question: "What's the difference between a will and a living trust — and which do I need?",
          answer:
            "A will and a living trust both document your wishes, but they work differently after you die. A will goes through the court process before anything can be distributed, which takes time, costs money, and becomes part of the public record. A living trust bypasses that process entirely — assets transfer directly to the people you've named, without court involvement, often within weeks. Most people who own a home, have children, or want to avoid a lengthy legal process after their death benefit from having both.",
        },
        {
          question: "How do I start an estate plan when I'm already dealing with grief or a health crisis?",
          answer:
            "Starting an estate plan while grieving or managing a health crisis feels overwhelming, but the process doesn't have to be. A guided online platform lets you work at your own pace — evenings, weekends, whenever you have the capacity — with a licensed estate planning attorney available by secure message to answer questions as they come up. Most people complete their plan in two to four sessions. The hardest part is starting. Everything after that is just steps.",
        },
      ],
    },
    finalCta: {
      heading: "The people you love deserve a plan. This is the moment to build one.",
      subhead: "Attorney-reviewed and approved plans completed in days.",
      primaryCta: "Start my estate plan",
      secondaryCta: "Book a free consultation instead",
    },
  },
  {
    index: "05",
    slug: "estate-planning-business-owners",
    path: "/estate-planning-business-owners",
    navLabel: "Business Owner",
    eyebrow: "Intent 05 — Business Owner",
    seoTitle: "Estate Planning for Business Owners & Entrepreneurs | DeNovo",
    seoDescription:
      "Protect what you've built. Business succession and estate planning reviewed by a licensed attorney. No office visit required.",
    hero: {
      headline: "Protect what you've built.",
      subhead:
        "You've spent years building your business. Make sure it's protected and passes on exactly the way you intend, with a complete estate plan reviewed and approved by <EPA name>, a licensed attorney in <state>.",
      checklist: [
        "Licensed attorney reviews every plan",
        "Business succession built in",
        "Create your plan online, on your time",
        "No office visit required",
      ],
      primaryCta: "Start my estate plan",
      secondaryCta: "Book a free consultation",
      image: heroBusinessOwners,
      imageAlt: "Confident small business owner in their workspace",
    },
    quote: {
      text: "As a business owner, I know how much goes into building something from nothing. I also know exactly what happens when there's no plan — I've watched businesses that took decades to build unravel in months. The first estate plan I ever wrote was my own. It's what lets me focus on growing my practice knowing my partners, my team, and my family are protected.",
      author: "<EPA name>, Esq. — Estate Planning Attorney",
    },
    why: {
      eyebrow: "Why this matters",
      heading: "Most business owners have a plan for everything except this.",
      body: "Without an estate plan that accounts for your business, one unexpected event could leave your partners without a legal path forward, your employees without certainty, and your family without the protection they deserve. The business you've spent years building could be forced into a court process — or simply fall apart. Getting your plan in place now means the people who depend on you, and everything you've built, are protected no matter what happens next.",
    },
    faq: {
      eyebrow: "Common questions",
      heading: "Common questions business owners have about their estate plan",
      items: [
        {
          question: "Does my business need to be included in my estate plan?",
          answer:
            "Your business needs to be included in your estate plan because without it, there is no legal framework for what happens to your ownership interest when you die or become incapacitated. Depending on your business structure, your interest could be frozen, forced into a court process, or distributed in ways that conflict with your intentions. An estate plan that accounts for your business ensures ownership transfers clearly, on your terms, without disrupting operations or leaving your partners and family in legal uncertainty.",
        },
        {
          question: "What happens to my business if I die without an estate plan?",
          answer:
            "If you die without an estate plan, what happens to your business depends on your structure and your state's laws, not your wishes. In a partnership or multi-owner LLC, your interest may be subject to a court process before it can be transferred or sold. Your family may have no legal ability to manage or liquidate your ownership. Your partners may have no path forward. The business you built could face operational paralysis at exactly the moment it needs clear leadership.",
        },
        {
          question: "What is a business succession plan and do I need one?",
          answer:
            "A business succession plan is a legal document that defines what happens to your business when you die, become incapacitated, or exit the business. It covers who takes over, under what conditions, how ownership transfers, and at what value. Every business owner needs one, regardless of size. Without it, the people you leave behind — partners, family, employees — have no legal roadmap and no protection from the decisions a court will make in the absence of one.",
        },
        {
          question: "What is a buy-sell agreement and how does it relate to my estate plan?",
          answer:
            "A buy-sell agreement is a legally binding contract between business owners that governs what happens to an ownership interest if one owner dies, becomes incapacitated, or exits the business. It determines who can buy that interest, at what price, and on what terms. A buy-sell agreement must align with your estate plan — if they conflict, your family and your partners could end up in a legal dispute at the worst possible time. An estate planning attorney reviews both documents together to ensure they work as a single, coherent plan.",
        },
        {
          question: "Can my family inherit and run my business after I die?",
          answer:
            "Your family can inherit and run your business after you die, but only if your estate plan explicitly provides for it. Without a succession plan, your family may face legal, financial, and operational barriers to continuing or selling the business. If you have business partners, they may have rights that override your family's interests depending on your operating agreement. A properly structured estate plan defines exactly what your family inherits, what authority they have, and what options are available to them.",
        },
        {
          question: "How does my business structure affect my estate plan?",
          answer:
            "Your business structure directly affects how your ownership interest is treated in your estate plan. An LLC, S-Corp, partnership, and sole proprietorship each have different rules for ownership transfer, succession, and tax treatment. What works for one structure can create serious problems in another. An estate planning attorney reviews your specific business structure as part of building your plan, ensuring your personal estate and your business interests are aligned and legally sound from day one.",
        },
      ],
    },
    finalCta: {
      heading: "You've made harder decisions than this. Make the one that protects everything else.",
      subhead: "Attorney-reviewed and approved plans completed in days.",
      primaryCta: "Start my estate plan",
      secondaryCta: "Book a free consultation instead",
    },
  },
  {
    index: "06",
    slug: "attorney-reviewed-estate-plan",
    path: "/attorney-reviewed-estate-plan",
    navLabel: "DIY Switcher",
    eyebrow: "Intent 06 — Attorney-Reviewed Estate Plan",
    seoTitle: "Attorney-Reviewed Estate Plan | Better Than DIY Online Wills | DeNovo",
    seoDescription:
      "Not sure your online estate plan is right? Have it reviewed — or replaced — by a real licensed attorney, not a template. No office visit required.",
    hero: {
      headline: "Is your online estate plan actually right?",
      subhead:
        "Online estate planning platforms provide you a form to complete. They can't tell you if it's right for your situation and your family. Get both the convenience of an online service with the expert guidance and approval by <EPA name>, a licensed attorney in <state>.",
      checklist: [
        "Licensed attorney reviews every plan",
        "Real legal advice, not a template",
        "Create your plan online, on your time",
        "No office visit required",
      ],
      primaryCta: "Start my estate plan",
      secondaryCta: "Book a free consultation",
      image: heroDiySwitcher,
      imageAlt: "Person reviewing estate planning documents on a laptop at home",
    },
    quote: {
      text: "I review a lot of DIY estate plans from Trust & Will and others. The documents are basic templates — they don't account for the specific needs of each person, and that creates real gaps. A trust that was never funded. Beneficiary designations that lack critical detail. These aren't form errors. They're judgment calls that a platform can't make. Only a licensed attorney, working directly with you, can.",
      author: "<EPA name>, Esq. — Estate Planning Attorney",
    },
    why: {
      eyebrow: "Why this matters",
      heading: "The risk is your online plan doesn't cover your specific needs.",
      body: "A DIY estate plan that hasn't been reviewed by a licensed attorney may have gaps you can't see — conflicting beneficiary designations, missing successor trustees, clauses that don't meet your state's requirements. The plan looks finished. The problems only show up when your family needs it most.",
    },
    faq: {
      eyebrow: "Common questions",
      heading:
        "Common questions about using a DIY service like Trust & Will versus working with an estate planning attorney",
      items: [
        {
          question:
            "Is a DIY estate plan from LegalZoom, Trust & Will, or Rocket Lawyer legally valid?",
          answer:
            "A DIY estate plan from LegalZoom, Trust & Will, or Rocket Lawyer may be legally valid, but validity and adequacy are two different things. A document can meet the basic requirements for execution — signatures, witnesses, notarization — and still have gaps that create serious problems for your family. Whether your trust was properly funded, whether your beneficiary designations align with your plan, and whether your documents meet your specific state's requirements are questions a template cannot answer. A licensed attorney review is the only way to know if your plan actually does what you think it does.",
        },
        {
          question:
            "What does an attorney review of a LegalZoom, Trust & Will, or Rocket Lawyer estate plan actually include?",
          answer:
            "An attorney review of a DIY estate plan from LegalZoom, Trust & Will, or Rocket Lawyer includes a comprehensive assessment of every decision you've made — not just whether the documents were executed correctly. Your attorney checks whether your trust has been properly funded, whether your beneficiary designations are consistent with your trust and your intentions, whether your powers of attorney and healthcare directives meet your state's legal requirements, and whether there are gaps that a template wouldn't have flagged. The goal is to confirm your plan works for your specific family, your specific assets, and your specific state.",
        },
        {
          question:
            "What are the most common mistakes in LegalZoom, Trust & Will, and Rocket Lawyer estate plans?",
          answer:
            "The most common mistakes in DIY estate plans from LegalZoom, Trust & Will, and Rocket Lawyer fall into three categories. First, an unfunded trust — a trust that was created but never had assets transferred into it, meaning it provides no protection at all. Second, conflicting beneficiary designations — retirement accounts or life insurance policies that name different beneficiaries than the trust, overriding your intentions. Third, missing or inadequate provisions — guardianship clauses that don't account for every scenario, successor trustees who were never properly named, or documents that don't meet your state's specific legal requirements. None of these errors are visible in the document itself. They only surface when your family needs the plan to work.",
        },
        {
          question:
            "Can an attorney fix or update my existing LegalZoom, Trust & Will, or Rocket Lawyer estate plan?",
          answer:
            "An attorney can review, fix, and update an existing estate plan from LegalZoom, Trust & Will, or Rocket Lawyer in most cases. Depending on what the review reveals, your attorney may recommend specific amendments to your trust, updates to your beneficiary designations, or in some cases a full replacement of documents that have significant gaps. The review itself determines what is needed. In many cases, targeted updates are sufficient — but the review is essential to knowing which path is right for your situation.",
        },
        {
          question:
            "Is attorney-guided estate planning more expensive than LegalZoom, Trust & Will, or Rocket Lawyer?",
          answer:
            "Attorney-guided estate planning through an online platform is significantly more affordable than traditional law firm fees, while providing the legal review and personalized advice that LegalZoom, Trust & Will, and Rocket Lawyer cannot. The cost of an unreviewed DIY plan that has gaps is almost always higher — measured in legal fees, court costs, and family stress when those gaps surface after you're gone. The question isn't whether you can afford an attorney review. It's whether your family can afford what happens without one.",
        },
        {
          question:
            "How do I know if my LegalZoom, Trust & Will, or Rocket Lawyer trust has been properly funded?",
          answer:
            "Your trust from LegalZoom, Trust & Will, or Rocket Lawyer has been properly funded when the assets you intend it to cover — your home, bank accounts, investment accounts, and other property — have been legally transferred into the name of the trust. A trust that exists on paper but holds no assets provides no protection. It does not avoid the court process and does not control how those assets are distributed. Your attorney will review which assets are in your trust, which are not, and what steps are needed to fund it correctly based on your specific situation.",
        },
      ],
    },
    finalCta: {
      heading: "Don't settle for a template. Get a plan a real attorney stands behind.",
      subhead: "Attorney-reviewed and approved plans completed in days.",
      primaryCta: "Start my estate plan",
      secondaryCta: "Book a free consultation instead",
    },
  },
  {
    index: "07",
    slug: "estate-planning-retirement",
    path: "/estate-planning-retirement",
    navLabel: "Retirement",
    eyebrow: "Intent 07 — Retirement / Empty Nesters",
    seoTitle: "Estate Planning for Retirement & Empty Nesters | DeNovo",
    seoDescription:
      "Your life changed — your estate plan should too. Update beneficiaries, trustees, and your plan with a licensed attorney. No office visit required.",
    hero: {
      headline: "Your retirement is planned. Is your legacy?",
      subhead:
        "Most people spend decades planning for retirement and very little time planning what happens after. Make sure everything you've built reaches the right people exactly as you intend, with a complete estate plan reviewed and approved by <EPA name>, a licensed attorney in <state>.",
      checklist: [
        "Licensed attorney reviews every plan",
        "Update beneficiaries and trustees",
        "Create your plan online, on your time",
        "No office visit required",
      ],
      primaryCta: "Start my estate plan",
      secondaryCta: "Book a free consultation",
      image: heroRetirement,
      imageAlt: "Relaxed retired couple enjoying coffee on a sunny porch",
    },
    quote: {
      text: "Retirement is when I see the biggest gap between what people have built and what they've actually protected. Some have a plan written twenty years ago that no longer fits their life. Some have nothing at all. Either way, this is exactly the right moment to make sure everything you've built eventually goes to the people you love.",
      author: "<EPA name>, Esq. — Estate Planning Attorney",
    },
    why: {
      eyebrow: "Why this matters",
      heading: "Whether you have a plan or not, retirement is the moment to get it right.",
      body: "If you have an estate plan, the version you created years ago was written for a different life — assets have grown, family structures have changed, and what made sense then may not reflect what you want today. If you don't have one yet, you now have more to protect than ever before. Either way, the gaps don't show up until after you're gone, when your family is left navigating decisions you would have made differently.",
    },
    faq: {
      eyebrow: "Common questions",
      heading: "Common questions retirees have about updating their estate plan",
      items: [
        {
          question: "Do I need an estate plan if I already have a will?",
          answer:
            "Having a will does not mean your estate plan is complete. A will only controls assets that go through the court process — it does not cover retirement accounts, life insurance policies, or jointly held property, which pass according to their own beneficiary designations. A will also becomes a public document after you die. A complete estate plan typically includes a living trust, updated beneficiary designations, a power of attorney, and a healthcare directive — working together to ensure everything you own reaches the right people in the right way.",
        },
        {
          question: "How often should I update my estate plan after retirement?",
          answer:
            "You should review your estate plan every three to five years after retirement, and immediately after any major life change. The most common triggers include the death of a named trustee or beneficiary, a significant change in assets, a move to a new state, a change in family structure such as a divorce or new grandchildren, or a shift in your wishes about how your estate should be distributed. Retirement itself is one of the most important triggers — it is the moment most financial advisors recommend a full estate plan review.",
        },
        {
          question: "What happens to my retirement accounts when I die?",
          answer:
            "Your retirement accounts — including IRAs, 401(k)s, and pension plans — do not pass through your will or living trust. They transfer directly to whoever is named as beneficiary on the account, regardless of what your estate plan says. If your beneficiary designations are outdated, name a deceased person, or conflict with your trust, your retirement assets may not reach the people you intended. An estate plan review ensures your beneficiary designations are current, correctly structured, and aligned with the rest of your plan.",
        },
        {
          question: "How do I leave my estate to my children equally and fairly?",
          answer:
            "Leaving your estate to your children equally and fairly requires more than splitting assets down the middle. Equal distribution on paper can create unequal outcomes depending on asset type, tax treatment, and family circumstances. A living trust gives you precise control over how, when, and under what conditions each beneficiary receives their share. Your attorney can structure distributions to account for differences in your children's financial situations, any prior gifts you've made, and assets that are difficult to divide equally such as property or a family business.",
        },
        {
          question: "What is the difference between a trustee and a beneficiary?",
          answer:
            "A trustee and a beneficiary play different roles in your estate plan. A trustee is the person or institution responsible for managing and distributing the assets held in your trust according to your instructions. A beneficiary is the person who receives those assets. You can name yourself as trustee while you are alive and capable, with a successor trustee who takes over when you die or become incapacitated. Choosing the right trustee is one of the most important decisions in your estate plan — it determines how faithfully your wishes are carried out.",
        },
        {
          question: "Should I include charitable giving in my estate plan?",
          answer:
            "Including charitable giving in your estate plan is one of the most tax-efficient ways to support causes you care about while managing what your estate passes to your heirs. Options include naming a charity as a direct beneficiary of your trust or retirement accounts, establishing a charitable remainder trust that provides income during your lifetime, or making specific bequests in your will. Your attorney can structure charitable giving within your plan to reflect your values, minimize estate taxes where applicable, and ensure the right balance between generosity and provision for your family.",
        },
      ],
    },
    finalCta: {
      heading: "You planned for retirement. Now plan what your legacy looks like.",
      subhead: "Attorney-reviewed and approved plans completed in days.",
      primaryCta: "Start my estate plan",
      secondaryCta: "Book a free consultation instead",
    },
  },
];

void defaultChecklist;

export function getIntentBySlug(slug: string): IntentPage | undefined {
  return intents.find((i) => i.slug === slug);
}
