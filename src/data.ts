import { AppreciationNote, InteractiveTrivia } from "./types";

export const appreciationNotes: AppreciationNote[] = [
  {
    id: "note-1",
    title: "A True Best Friend",
    content: "When you entered our family, I didn't just get a sister-in-law—I got a best friend for life. I can share anything with you without any filter, knowing you always understand me.",
    category: "friend",
    icon: "Heart",
    bgColor: "from-pink-50 to-rose-100",
    borderColor: "border-pink-200"
  },
  {
    id: "note-2",
    title: "My Ultimate Guide & Partner in Crime",
    content: "From helping me sort out my confusion to planning standard pranks on the family, you are the absolute ultimate partner-in-crime. Your advice is gold and your support is unmatched!",
    category: "guide",
    icon: "Sparkles",
    bgColor: "from-amber-50 to-orange-100",
    borderColor: "border-amber-200"
  },
  {
    id: "note-3",
    title: "The Joy-Spreader of the House",
    content: "You bring an instant spark of laughter and comfort into the room. Your positive aura can heal any stressful day. Our home is so much brighter and happier just because you are in it!",
    category: "joy",
    icon: "Smile",
    bgColor: "from-emerald-50 to-teal-100",
    borderColor: "border-emerald-200"
  },
  {
    id: "note-4",
    title: "An Absolute Superwoman",
    content: "The balance and grace with which you handle everything is so inspiring, Ruchika Bhabhi. You handle chores, family relationships, pranks, and my endless demands with effortless elegance!",
    category: "superstar",
    icon: "Award",
    bgColor: "from-purple-50 to-indigo-100",
    borderColor: "border-purple-200"
  },
  {
    id: "note-5",
    title: "A Divine Blessing for Nanu",
    content: "I genuinely thank the universe for bringing you into our family. Having you as my Bhabhi makes me the luckiest devar in the world. Always stay exactly as beautiful and amazing as you are!",
    category: "blessing",
    icon: "Gift",
    bgColor: "from-rose-50 to-red-100",
    borderColor: "border-rose-200"
  }
];

export const interactiveTrivia: InteractiveTrivia[] = [
  {
    id: "q-1",
    question: "What is Bhabhi Ruchika's undisputed status in the entire universe?",
    options: [
      "The Sweetest person on Earth",
      "The undisputed Best Bhabhi in the World! 🏆",
      "An absolute queen of patience",
      "All of the above (Double confirmed by devar Nanu) ✅"
    ],
    correctAnswer: 3,
    funFact: "Devar Nanu certifies this with 1000% rating and a lifetime guarantee of loyalty!"
  },
  {
    id: "q-2",
    question: "What is Nanu's ultimate favorite activity involving Bhabhi?",
    options: [
      "Asking her to cook something delicious 🍲",
      "Teasing her with silly questions 😜",
      "Sharing secrets and gossip over Chai ☕",
      "All of these (especially the delicious food part!)"
    ],
    correctAnswer: 3,
    funFact: "Bhabhi's hand-made treats are scientifically proven to be 100x more delicious than any 5-star restaurant!"
  },
  {
    id: "q-3",
    question: "How does Ruchika Bhabhi respond when Nanu does something mischievous?",
    options: [
      "Gives a mock-angry stare but starts laughing anyway 😄",
      "Saves him from the family's scolding like a true shield 🛡️",
      "Join the prank and makes it twice as fun 🎭",
      "All of the above (She's the ultimate savior!)"
    ],
    correctAnswer: 3,
    funFact: "Bhabhi is Nanu's ultimate get-out-of-jail-free card!"
  }
];

export const bondSuperpowers = [
  { id: "sp-1", label: "Gourmet Magic 🍲", desc: "Turns simple ingredients into 5-star delicacies instantly" },
  { id: "sp-2", label: "Perfect Guidance 💡", desc: "Solves Nanu's life problems with a single sentence" },
  { id: "sp-3", label: "Laughter Magnet 🌸", desc: "Can turn a dull family gathering into a laughing riot" },
  { id: "sp-4", label: "Secret Vault 🔐", desc: "Safely stores all of Nanu's mischief and pranks" },
  { id: "sp-5", label: "Pure Shield 🛡️", desc: "Protects Nanu from family lectures effortlessly" }
];

export const devarDuties = [
  { id: "dd-1", label: "Snack Devourer 🍪", desc: "Eating all her delicious meals with endless compliments" },
  { id: "dd-2", label: "Prank Partner 🎭", desc: "Executing silly ideas and laughing together" },
  { id: "dd-3", label: "Chai Requestor ☕", desc: "Regularly demanding tea and heart-to-heart talks" },
  { id: "dd-4", label: "Lifetime Protector 🤝", desc: "Always standing up for his favorite Bhabhi" },
  { id: "dd-5", label: "Chief Annoyer 🤪", desc: "Keeping the house lively with playful teasing" }
];
