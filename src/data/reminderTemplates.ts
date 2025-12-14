export interface ReminderTemplate {
  id: number;
  title: string;
  message: string;
  reason: string;
  emoji: string;
  theme: string;
}

export const reminderTemplates: ReminderTemplate[] = [
  {
    id: 1,
    title: "Your Language, Your Story",
    message: "Every word you learn in Yorùbá is a bridge to your ancestors, a thread that connects you to generations of wisdom, resilience, and culture.\n\nWhen you practice today, you're not just memorizing vocabulary — you're reclaiming a piece of your identity that the world tried to silence.\n\nYour heritage lives in the tones, the proverbs, and the greetings that have been spoken for centuries.\n\nEven a few minutes of practice helps you carry that legacy forward with pride.\n\nLog in to Zabbot now and keep that connection alive.",
    reason: "Yorùbá is more than words — it's your heritage, your identity, your roots. Speaking your ancestral language strengthens your sense of belonging and cultural pride.",
    emoji: "🌍",
    theme: "Heritage & Identity"
  },
  {
    id: 2,
    title: "One Lesson, Every Day",
    message: "Great languages are built with small, consistent steps — and Yorùbá is no different.\n\nLogging in today helps your brain stay connected to the sounds, tones, and rhythm of the language.\n\nEven one short lesson strengthens your confidence and keeps your learning streak alive.\n\nConsistency is what transforms beginners into fluent speakers, one day at a time.\n\nEvery word you practice brings you closer to speaking naturally with family and community.\n\nOpen Zabbot now and take today's step forward.",
    reason: "Consistency is the secret to fluency. Even 5 minutes keeps your momentum going. Small daily habits compound into remarkable progress over time.",
    emoji: "🔥",
    theme: "Daily Consistency"
  },
  {
    id: 3,
    title: "Make Grandma Proud",
    message: "Imagine the smile on your grandmother's face when you greet her in perfect Yorùbá — the joy, the surprise, the pride in her eyes.\n\nSpeaking with elders in their native language creates deeper bonds and lasting memories that transcend generations.\n\nEvery phrase you learn brings you closer to meaningful conversations with the people who shaped your family's story.\n\nYour elders carry wisdom that's best shared in the language of their hearts.\n\nToday's lesson could be the one that unlocks your next heartfelt conversation.\n\nLog in to Zabbot and practice the words that matter most.",
    reason: "Speaking with elders in their language creates deeper bonds and lasting memories. It shows respect, builds trust, and opens doors to stories they've been waiting to share.",
    emoji: "👵",
    theme: "Family Connection"
  },
  {
    id: 4,
    title: "Pass It On",
    message: "Your children and their children deserve to know their roots — the language, the stories, the proverbs that shaped your family for generations.\n\nBy learning Yorùbá today, you're not just building your own skills — you're becoming the bridge that carries culture into the future.\n\nLanguages fade when they're not spoken, but they thrive when passed from parent to child, from elder to youth.\n\nEvery word you master is a gift you can give to the next generation.\n\nYou have the power to ensure your culture doesn't end with you.\n\nOpen Zabbot now and learn today so you can teach tomorrow.",
    reason: "You're not just learning a language — you're preserving culture for generations. Every word you learn is a seed planted for your children and grandchildren.",
    emoji: "🌱",
    theme: "Cultural Preservation"
  },
  {
    id: 5,
    title: "Perfect Your Pronunciation",
    message: "Yorùbá is a tonal language — the same word can mean completely different things depending on how you say it.\n\nZabbot's AI listens carefully to every tone, every syllable, and gives you instant feedback to help you sound authentic.\n\nNo more guessing if you're saying it right — our technology guides you to natural, confident pronunciation.\n\nWith each practice session, your accent becomes more polished and your speech more fluid.\n\nSounding natural in Yorùbá isn't just about words — it's about rhythm, melody, and cultural expression.\n\nLog in today and hear the difference in your voice.",
    reason: "Yorùbá is a tonal language — our AI helps you sound authentic, not textbook. Mastering tones is the key to being understood and respected as a speaker.",
    emoji: "🎯",
    theme: "AI Pronunciation"
  },
  {
    id: 6,
    title: "Learn Through Stories",
    message: "Today's lesson features a powerful Yorùbá proverb — wisdom and language woven together in a single, memorable phrase.\n\nProverbs, folktales, and cultural stories have been the traditional way Yorùbá has been taught for centuries.\n\nWhen you learn through stories, words stick in your memory because they carry meaning, emotion, and cultural context.\n\nEvery proverb you master connects you to the philosophical richness of Yorùbá thought.\n\nLanguage learned through culture is language that stays with you for life.\n\nOpen Zabbot now and discover the story waiting for you today.",
    reason: "Proverbs, folktales, and cultural stories make learning meaningful and memorable. They teach you not just how to speak, but how to think in Yorùbá.",
    emoji: "📖",
    theme: "Stories & Proverbs"
  },
  {
    id: 7,
    title: "Look How Far You've Come",
    message: "Take a moment to appreciate your journey — you've already made incredible progress since you started learning Yorùbá.\n\nEvery lesson completed, every word practiced, every tone mastered has brought you closer to your goal.\n\nProgress isn't always visible day-to-day, but looking back, you can see how much you've grown.\n\nYour dedication is paying off, and today's lesson will add another milestone to your achievement.\n\nDon't let this momentum fade — keep climbing and see how far you can go.\n\nLog in to Zabbot now and celebrate your progress with one more lesson.",
    reason: "Every milestone you hit proves you can do this. Keep climbing! Recognizing your progress fuels the motivation to continue.",
    emoji: "📈",
    theme: "Progress & Milestones"
  },
  {
    id: 8,
    title: "5 Minutes Is All You Need",
    message: "Between meetings? Waiting in line? Riding the train? That's more than enough time for today's quick Yorùbá lesson.\n\nZabbot is designed to fit your life — not the other way around. Our bite-sized lessons respect your busy schedule.\n\nYou don't need hours of free time to make real progress; you just need a few focused minutes each day.\n\nThose small pockets of time add up to fluency faster than you might think.\n\nLearning a language shouldn't feel like a burden — it should feel like a refreshing break in your day.\n\nOpen Zabbot now and turn your spare moments into meaningful progress.",
    reason: "Zabbot fits your schedule, not the other way around. Learn anytime, anywhere. Busy people can still become fluent speakers.",
    emoji: "⚡",
    theme: "Busy Schedule"
  },
  {
    id: 9,
    title: "Speak With Confidence",
    message: "The next time someone speaks Yorùbá around you, imagine being ready to join the conversation with confidence.\n\nReal fluency means real conversations — greetings at family gatherings, jokes with friends, negotiations at the market.\n\nZabbot prepares you for the moments that matter, teaching you practical phrases you'll actually use.\n\nEvery lesson builds your confidence to speak up instead of staying silent.\n\nLanguage isn't just about understanding — it's about participating, connecting, and belonging.\n\nLog in today and practice the skills that will make you a confident Yorùbá speaker.",
    reason: "Real fluency means real conversations. We prepare you for the moments that matter — when speaking up makes all the difference.",
    emoji: "💬",
    theme: "Real Conversations"
  },
  {
    id: 10,
    title: "You've Already Started",
    message: "The hardest part of learning any language is beginning — and you've already done that.\n\nYou made the decision to reconnect with your heritage, and that courage deserves to be honored with consistency.\n\nEvery day you continue is a victory; every day you stop makes starting again harder.\n\nYour future self will thank you for the effort you put in today, tomorrow, and the day after.\n\nMomentum is everything in language learning — don't let today be the day you lost yours.\n\nOpen Zabbot now and keep the flame of your Yorùbá journey burning bright.",
    reason: "Momentum is everything. Don't let today be the day you stopped. You've already invested in yourself — now protect that investment.",
    emoji: "✨",
    theme: "Keep Going"
  }
];
