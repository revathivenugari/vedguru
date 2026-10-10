// ---------------------------------------------------------------------------
// Shishya Dashboard — Seed Data
// ---------------------------------------------------------------------------

export type Lesson = {
  id: string;
  number: number;
  title: string;
  description: string;
  duration: number; // minutes
  type: "lecture" | "practice" | "assessment" | "qa";
  status: "completed" | "current" | "upcoming";
};

export type SessionNote = {
  id: string;
  lessonId: string;
  lessonTitle: string;
  date: string;
  guruName: string;
  content: string;
  highlights: string[];
  homework: string;
};

export type Article = {
  id: string;
  emoji: string;
  tag: string;
  tagColor: string;
  tagBg: string;
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  content: string; // full article body
};

export type Message = {
  id: string;
  from: "me" | "other";
  text: string;
  time: string;
  date: string;
};

export type Thread = {
  id: string;
  name: string;
  role: "guru" | "admin";
  emoji: string;
  lastMessage: string;
  lastTime: string;
  unread: number;
  messages: Message[];
};

// ── Enrolled Course ──────────────────────────────────────────────────────────
export const ENROLLED_COURSE = {
  id: "course-001",
  title: "Sandhyavandanam Basics",
  emoji: "🌅",
  guruName: "Pandit Venkatesh Rao",
  guruEmoji: "🧘",
  totalSessions: 12,
  completedSessions: 5,
  language: "Tamil",
  level: "Beginner",
  startedOn: "Aug 1, 2026",
  nextSession: "Tomorrow, 6:30 AM",
};

// ── Syllabus Lessons ─────────────────────────────────────────────────────────
export const SYLLABUS: Lesson[] = [
  { id: "l-001", number: 1,  title: "Introduction to Sandhyavandanam",   description: "History, significance and overview of the three-time ritual",            duration: 45, type: "lecture",    status: "completed" },
  { id: "l-002", number: 2,  title: "Achamanam — Ritual Sipping",        description: "Correct method, mantras and meaning of Achamanam",                       duration: 45, type: "practice",   status: "completed" },
  { id: "l-003", number: 3,  title: "Marjanam & Pranayamam",             description: "Sprinkling water and breath control with Gayatri",                        duration: 50, type: "practice",   status: "completed" },
  { id: "l-004", number: 4,  title: "Arghya Pradanam — Morning",         description: "Offering water to the sun at sunrise with proper stance",                  duration: 60, type: "practice",   status: "completed" },
  { id: "l-005", number: 5,  title: "Gayatri Japa — Part 1",             description: "Correct svara (tonal accent) for Gayatri Mantra",                         duration: 60, type: "practice",   status: "completed" },
  { id: "l-006", number: 6,  title: "Gayatri Japa — Part 2 & Count",     description: "108 repetitions, mala usage and concentration techniques",                duration: 60, type: "practice",   status: "current"   },
  { id: "l-007", number: 7,  title: "Madhyahnika Sandhya",               description: "The midday ritual — differences and special mantras",                     duration: 50, type: "lecture",    status: "upcoming"  },
  { id: "l-008", number: 8,  title: "Sayam Sandhya",                     description: "Evening ritual, Pradosham timing and significance",                       duration: 50, type: "practice",   status: "upcoming"  },
  { id: "l-009", number: 9,  title: "Common Mistakes & Corrections",     description: "Review of errors, pronunciation refinement",                              duration: 45, type: "qa",         status: "upcoming"  },
  { id: "l-010", number: 10, title: "Meaning Deep Dive",                 description: "Sanskrit meaning of each mantra — why we say what we say",                duration: 60, type: "lecture",    status: "upcoming"  },
  { id: "l-011", number: 11, title: "Full Run-Through Practice",         description: "Complete Sandhyavandanam from start to finish without prompts",            duration: 60, type: "practice",   status: "upcoming"  },
  { id: "l-012", number: 12, title: "Assessment & Certification",        description: "Final assessment, Q&A and completion certificate",                        duration: 45, type: "assessment", status: "upcoming"  },
];

// ── Session Notes ────────────────────────────────────────────────────────────
export const SESSION_NOTES: SessionNote[] = [
  {
    id: "n-001",
    lessonId: "l-001",
    lessonTitle: "Introduction to Sandhyavandanam",
    date: "Aug 3, 2026",
    guruName: "Pandit Venkatesh Rao",
    content: "Arjun showed great enthusiasm in today's introductory session. We covered the origin of Sandhyavandanam from the Taittiriya Aranyaka and its connection to the Brahma Yagna. He understood the significance of the three sandhyas and why each is performed at different times.",
    highlights: [
      "Understands the purpose of all 3 sandhyas (pratah, madhyahna, sayam)",
      "Good grasp of the Vedic calendar concept (muhurta)",
      "Asks thoughtful questions about Sanskrit meanings",
    ],
    homework: "Watch the sunrise tomorrow without any distractions. Observe the transition from darkness to light and reflect on its spiritual significance. Write 3 lines about what you felt.",
  },
  {
    id: "n-002",
    lessonId: "l-002",
    lessonTitle: "Achamanam — Ritual Sipping",
    date: "Aug 6, 2026",
    guruName: "Pandit Venkatesh Rao",
    content: "Today we practiced Achamanam with water. Arjun initially struggled with the correct finger positioning for the three sips, but improved significantly by the end of the session. The key focus was on keeping the palm in the proper 'Brahma Thirtha' shape and the correct mantra for each sip.",
    highlights: [
      "Brahma Thirtha hand position now correct",
      "Mantra recitation for all 3 sips memorised",
      "Needs to work on speed — currently too slow between sips",
    ],
    homework: "Practice Achamanam 3 times every morning before breakfast for the next 3 days. Focus on smooth, continuous flow without pausing between the three sips.",
  },
  {
    id: "n-003",
    lessonId: "l-003",
    lessonTitle: "Marjanam & Pranayamam",
    date: "Aug 10, 2026",
    guruName: "Pandit Venkatesh Rao",
    content: "Excellent session today. Arjun's Pranayamam breath control has improved. We covered the specific mantras for Marjanam (sprinkling water on head) and the complete Pranayamam sequence with Gayatri. His ability to coordinate breath, mantra and mudra simultaneously is developing well.",
    highlights: [
      "Pranayamam sequence correct — good breath control",
      "Marjanam mantra memorised fully",
      "Coordination between mudra and mantra improving",
      "Pronunciation of 'Tat savitur varenyam' still needs work",
    ],
    homework: "Recite the full Pranayamam mantra 10 times daily, focusing on the correct pronunciation of 'varenyam' — the 'r' sound should be rolled slightly. Record yourself once and listen back.",
  },
  {
    id: "n-004",
    lessonId: "l-004",
    lessonTitle: "Arghya Pradanam — Morning",
    date: "Aug 14, 2026",
    guruName: "Pandit Venkatesh Rao",
    content: "We practiced the Arghya offering today. Arjun understood the astronomical significance of facing east and offering water at sunrise. The physical posture (standing on one leg briefly) was challenging but he is making progress. We also discussed why copper vessels are traditionally used.",
    highlights: [
      "Understands the solar symbolism of Arghya",
      "Hand position for water offering correct",
      "Mantra recitation during offering is smooth",
      "Needs to practice standing posture — balance needs work",
    ],
    homework: "If possible, wake up before sunrise tomorrow and offer water facing east. Even a small cup of water at the window is fine. The intention and timing matter most. Send me a message after you do it.",
  },
  {
    id: "n-005",
    lessonId: "l-005",
    lessonTitle: "Gayatri Japa — Part 1",
    date: "Aug 18, 2026",
    guruName: "Pandit Venkatesh Rao",
    content: "Today was focused on the Gayatri Mantra's three svaras (tonal accents). This is one of the most important and commonly incorrectly done parts of Sandhyavandanam. Arjun is naturally musical which is helping — he picked up the udatta and anudatta distinctions faster than most students.",
    highlights: [
      "Udatta tone on 'varenyam' and 'bhargo' correctly placed",
      "Anudatta on 'savitur' and 'devasya' — needs more practice",
      "Svarita on 'dhimahi' — getting there",
      "Overall rhythm and musicality is good",
    ],
    homework: "Listen to the reference recording I shared on WhatsApp 5 times. Then record yourself reciting the Gayatri once. Compare both recordings. Focus specifically on the three words: savitur, varenyam, dhimahi.",
  },
];

// ── Blog Articles ────────────────────────────────────────────────────────────
export const ARTICLES: Article[] = [
  {
    id: "a-001",
    emoji: "🌅",
    tag: "Practice Guide",
    tagColor: "var(--saffron)",
    tagBg: "var(--saffron-pale)",
    title: "Why Sandhyavandanam Should Be Done at Sunrise — The Science & Tradition",
    excerpt: "Ancient Vedic texts prescribe Sandhyavandanam at three specific times of day. Modern science is beginning to explain why these moments are uniquely significant.",
    readTime: "5 min read",
    date: "Aug 20, 2026",
    content: `The three sandhya times — sunrise (pratah), noon (madhyahna), and sunset (sayam) — are not arbitrary. They correspond to exact astronomical junctions called "sandhya kalas," moments when the sun transitions between states.

**The Science of Transition Moments**

At sunrise and sunset, the atmosphere undergoes rapid electromagnetic changes. The Earth's ionosphere shifts, affecting the resonant frequencies that govern brainwave states. Vedic rishis may have intuited what modern neuroscience now measures: that the human brain is most receptive to deep meditation and mantra at these transitional moments.

Studies in chronobiology show that cortisol levels are lowest and melatonin transitions are most pronounced exactly at sunrise — making the mind naturally still and focused.

**The Tradition**

The Taittiriya Aranyaka (2.1.1) states: "One should perform Sandhyavandanam at the junction of day and night." The Sanskrit word "sandhya" itself means junction or meeting point — evoking the in-between state where two worlds meet.

This liminal quality is sacred in Vedic thought. The guru-shishya tradition has always placed enormous importance on timing. A mantra recited at the right sandhya time carries 1000 times the effect of the same mantra recited at other times, according to Dharma Shastras.

**Practical Guidance**

- Pratah Sandhya: Begin just before sunrise, complete by the time the sun fully appears
- Madhyahna: Exactly at solar noon (not clock noon)
- Sayam: Begin just before sunset, complete after the stars appear

If you miss the exact moment, it is still beneficial to complete the ritual — but prioritise getting the timing right for at least one sandhya per day.

**Starting Small**

For beginners, mastering the morning Sandhyavandanam alone is a complete practice. Once this becomes natural, the noon and evening rituals can be added gradually.`,
  },
  {
    id: "a-002",
    emoji: "🔤",
    tag: "Sanskrit",
    tagColor: "var(--maroon)",
    tagBg: "#FAE8E8",
    title: "Understanding Svaras: The Tonal Accents That Give Vedic Chanting Its Power",
    excerpt: "The three svaras — udatta, anudatta, and svarita — are not just musical notation. They carry precise phonetic and spiritual meaning passed down for millennia.",
    readTime: "7 min read",
    date: "Aug 15, 2026",
    content: `When you hear a trained Vedic pandit chant and feel something resonate in your chest — that is the svaras at work. These tonal accents are not decorative. They are structural to how Vedic Sanskrit was designed to function.

**The Three Svaras**

1. **Udatta (उदात्त)** — High tone. The word means "raised." This syllable is recited at a higher pitch. In the Gayatri Mantra, "varenyam" carries a prominent udatta.

2. **Anudatta (अनुदात्त)** — Low tone. "Following the udatta." This is the base tone, slightly lower than normal speech. It grounds the mantra.

3. **Svarita (स्वरित)** — Falling tone. A combination that starts at the udatta level and falls. It creates the characteristic "wave" quality of Vedic chanting.

**Why They Matter**

The Vedic oral tradition was preserved for thousands of years without writing. The svaras were the preservation mechanism — each phoneme encoded with tonal information that made it nearly impossible to forget or distort. Changing a svara changes the meaning entirely, and in ritual contexts, the effect as well.

The Panini Shiksha states: "A mantra recited without svaras is like a body without a soul."

**For Sandhyavandanam Students**

The Gayatri Mantra has precisely placed svaras that have been preserved across all Vedic schools. Learning them is non-negotiable for correct practice.

Your guru will have a specific regional tradition — Tamil, Telugu, Karnataka Brahmins each have slight variations in svara placement, all of which are valid within their sampradaya.

**How to Learn**

The best method is oral transmission from a trained guru. Secondary support: listen to recordings of your sampradaya's tradition, not generalised recordings from other regions.`,
  },
  {
    id: "a-003",
    emoji: "🏡",
    tag: "Daily Life",
    tagColor: "var(--gold)",
    tagBg: "var(--gold-pale)",
    title: "How to Set Up a Simple Home Puja Corner — A Beginner's Guide",
    excerpt: "You don't need a large space or expensive items. Here's a practical, traditional guide to creating a sacred corner in any modern home.",
    readTime: "4 min read",
    date: "Aug 10, 2026",
    content: `Many people feel they need to wait until they have a "proper" puja room before starting a regular practice. This is a misconception. The Vedic tradition is highly adaptable to living circumstances — the inner intention matters infinitely more than the outer setup.

**The Minimum Requirements**

Traditionally, a puja space requires only:
- A clean, elevated surface (a small wooden platform or shelf)
- An idol or image of your ishta devata
- A lamp (diya) — even a small brass one is sufficient
- Fresh flowers if possible, or tulsi leaves

That's it. Everything else is supplementary.

**Direction and Placement**

The puja corner should ideally face east (you face west when praying) or north (you face south). Avoid south-facing setups as per Vastu principles.

Height matters: the idol should be at eye level or slightly above when you are seated for puja. Placing it too low or on the floor is not traditional.

**What to Avoid**

- Sharing the puja space with clutter, shoes, or unrelated objects
- Placing the puja corner in the bedroom (separate room or corner of living area is better)
- Using broken or chipped idols — tradition holds that these should be respectfully immersed in flowing water

**Daily Maintenance**

A puja corner that is maintained daily — even just lighting a diya for 5 minutes — carries more spiritual energy than an elaborate setup that is used only on festival days.

Wipe the surface daily. Offer fresh flowers or tulsi. Light the lamp at sunrise and sunset if possible.

**For Sandhyavandanam Practitioners**

Your Sandhyavandanam practice itself is your primary sadhana. A puja corner supports and anchors this practice — it gives you a dedicated physical space that your mind begins to associate with stillness and sacred attention over time.`,
  },
  {
    id: "a-004",
    emoji: "📿",
    tag: "Mantra",
    tagColor: "#2563EB",
    tagBg: "#EFF6FF",
    title: "The Meaning of the Gayatri Mantra — Word by Word",
    excerpt: "Most practitioners recite the Gayatri without fully understanding its meaning. Here is a complete word-by-word Sanskrit breakdown.",
    readTime: "6 min read",
    date: "Aug 5, 2026",
    content: `ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि धियो यो नः प्रचोदयात्

**Word by Word**

**ॐ (Om)** — The primordial sound. The syllable from which all creation emerges. Represents the Brahman (universal consciousness).

**भूः (Bhuh)** — Earth (physical plane of existence)
**भुवः (Bhuvah)** — Atmosphere (intermediate plane)
**स्वः (Svah)** — Heaven (celestial plane)

These three together are the Vyahritis — the three cosmic planes into which the Gayatri mantra projects.

**तत् (Tat)** — That (referring to the divine, the ineffable)
**सवितुः (Savituh)** — Of Savita (the solar deity, the creative sun)
**वरेण्यम् (Varenyam)** — Worthy of worship, most excellent

**भर्गः (Bhargah)** — Radiance, effulgence, the purifying light
**देवस्य (Devasya)** — Of the divine, of the deity
**धीमहि (Dhimahi)** — We meditate upon (first person plural, "we" — collective meditation)

**धियः (Dhiyah)** — Intellect, understanding, our faculties of knowing
**यः (Yah)** — Who, that which
**नः (Nah)** — Ours, our (plural)
**प्रचोदयात् (Prachodayat)** — May inspire, may direct, may stimulate

**The Complete Meaning**

"We meditate upon the radiant divine light of Savita, who is worthy of worship across all three planes of existence. May that light inspire and direct our intelligence."

**Why This Matters**

Understanding the meaning transforms the Gayatri from a sound pattern into a living prayer. When you recite "dhimahi" (we meditate), you are consciously aligning with that act. When you recite "prachodayat" (may it inspire our intellect), you are making a genuine request for clarity and guidance.

This is why your guru emphasises meaning alongside pronunciation — the mantra is not a spell, it is a conversation with the divine.`,
  },
];

// ── Message Threads ──────────────────────────────────────────────────────────
export const MESSAGE_THREADS: Thread[] = [
  {
    id: "thread-guru",
    name: "Pandit Venkatesh Rao",
    role: "guru",
    emoji: "🧘",
    lastMessage: "Very good Arjun. Practice the Gayatri 10 times tomorrow morning.",
    lastTime: "Yesterday",
    unread: 2,
    messages: [
      { id: "m-001", from: "other", text: "Namaste Arjun. Welcome to your first session. How are you feeling?", time: "9:05 AM", date: "Aug 3" },
      { id: "m-002", from: "me",    text: "Namaste Guruji. Very excited and a little nervous! Thank you for taking me as a student.", time: "9:07 AM", date: "Aug 3" },
      { id: "m-003", from: "other", text: "No need to be nervous. We will go step by step. The tradition is patient. 🙏", time: "9:08 AM", date: "Aug 3" },
      { id: "m-004", from: "me",    text: "Guruji, I practiced Achamanam 3 times this morning as you asked. I think my hand position is better now.", time: "7:45 AM", date: "Aug 7" },
      { id: "m-005", from: "other", text: "Excellent! That consistency is exactly what builds the practice. I noticed improvement in our last session as well.", time: "8:20 AM", date: "Aug 7" },
      { id: "m-006", from: "other", text: "For tomorrow's session, please keep a small copper vessel with water ready. We will practice the Arghya offering.", time: "8:22 AM", date: "Aug 7" },
      { id: "m-007", from: "me",    text: "Understood Guruji. I will get one today. Which type of copper vessel should I buy?", time: "8:35 AM", date: "Aug 7" },
      { id: "m-008", from: "other", text: "Any small copper glass or 'tamra patra' works. You can find it at a pooja shop. Not expensive.", time: "9:00 AM", date: "Aug 7" },
      { id: "m-009", from: "me",    text: "Guruji, I tried recording myself chanting the Gayatri. My 'varenyam' is still not right. Can you correct me in next session?", time: "6:55 AM", date: "Aug 19" },
      { id: "m-010", from: "other", text: "Yes, we will focus on that. Send me the recording if you can — I will listen before our session.", time: "7:30 AM", date: "Aug 19" },
      { id: "m-011", from: "other", text: "Very good Arjun. Practice the Gayatri 10 times tomorrow morning.", time: "8:00 AM", date: "Aug 19" },
    ],
  },
  {
    id: "thread-admin",
    name: "VedGuru Support",
    role: "admin",
    emoji: "🛡️",
    lastMessage: "Your next session is confirmed for tomorrow at 6:30 AM.",
    lastTime: "2 days ago",
    unread: 0,
    messages: [
      { id: "a-001", from: "other", text: "Welcome to VedGuru, Arjun! 🙏 We're glad to have you. Your account is set up and your first session with Pandit Venkatesh Rao is confirmed.", time: "10:00 AM", date: "Aug 1" },
      { id: "a-002", from: "me",    text: "Thank you! How do I join the video call for the session?", time: "10:15 AM", date: "Aug 1" },
      { id: "a-003", from: "other", text: "You will see a 'Join' button on your dashboard 15 minutes before the session starts. The link is also sent to your email.", time: "10:20 AM", date: "Aug 1" },
      { id: "a-004", from: "me",    text: "Got it. What if there is a technical issue during the session?", time: "10:22 AM", date: "Aug 1" },
      { id: "a-005", from: "other", text: "Message us here immediately. We monitor all active sessions and will help resolve any issue within 5 minutes.", time: "10:25 AM", date: "Aug 1" },
      { id: "a-006", from: "other", text: "Your next session is confirmed for tomorrow at 6:30 AM.", time: "7:00 PM", date: "Aug 18" },
    ],
  },
];
