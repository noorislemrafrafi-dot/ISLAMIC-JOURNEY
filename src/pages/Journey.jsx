
import { useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Crown,
  MapPin,
  ScrollText,
  Sparkles,
  X,
} from "lucide-react";
import "./Journey.css";

const prophets = [
  {
    id: 1,
    name: "Adam",
    arabic: "آدم عليه السلام",
    title: "The Beginning of Humanity",
    description:
      "The first human being and the first prophet. Discover the creation of Adam, his life in Paradise, and the beginning of humanity on Earth.",
    lesson: "Repentance, humility and the mercy of Allah.",
    reference: "Al-Baqarah 2:30–39",
    period: "The beginning",
    image: "/images/prophets/adam-eden.png",
  },
  {
    id: 2,
    name: "Idris",
    arabic: "إدريس عليه السلام",
    title: "A Prophet of Truthfulness",
    description:
      "The Quran describes Idris as a man of truth and a prophet. Explore what the Quran tells us about him.",
    lesson: "Truthfulness, patience and devotion.",
    reference: "Maryam 19:56–57",
    period: "Early humanity",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 3,
    name: "Nuh",
    arabic: "نوح عليه السلام",
    title: "The Call to Faith",
    description:
      "Discover Prophet Nuh's long call to his people, their response, and the great flood described in the Quran.",
    lesson: "Patience, perseverance and trust in Allah.",
    reference: "Surah Nuh 71:1–28",
    period: "Early humanity",
    image:
      "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 4,
    name: "Hud",
    arabic: "هود عليه السلام",
    title: "The People of 'Ad",
    description:
      "Learn about the people of 'Ad, their strength, their rejection of the message, and Prophet Hud's warning.",
    lesson: "Gratitude and humility before Allah.",
    reference: "Surah Hud 11:50–60",
    period: "Ancient Arabia",
    image:
      "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 5,
    name: "Salih",
    arabic: "صالح عليه السلام",
    title: "The Sign of the She-Camel",
    description:
      "Discover the people of Thamud and the sign given to them through the she-camel.",
    lesson: "Recognising Allah's signs and obeying His guidance.",
    reference: "Al-A'raf 7:73–79",
    period: "Ancient Arabia",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 6,
    name: "Ibrahim",
    arabic: "إبراهيم عليه السلام",
    title: "The Friend of Allah",
    description:
      "Explore the story of Ibrahim: his search for truth, his rejection of idols, his trials and his devotion to Allah.",
    lesson: "Faith, courage and complete trust in Allah.",
    reference: "Surah Ibrahim 14:35–41",
    period: "Ancient times",
    image:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 7,
    name: "Lut",
    arabic: "لوط عليه السلام",
    title: "A Call to Righteousness",
    description:
      "Learn about Prophet Lut's message to his people and the consequences of their rejection.",
    lesson: "Integrity and standing firm for what is right.",
    reference: "Surah Hud 11:77–83",
    period: "Ancient times",
    image:
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 8,
    name: "Ismail",
    arabic: "إسماعيل عليه السلام",
    title: "A Story of Submission",
    description:
      "Discover the story of Ismail, his devotion, his patience, and his connection to the building of the Ka'bah.",
    lesson: "Obedience, patience and sincerity.",
    reference: "As-Saffat 37:100–111",
    period: "Ancient times",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 9,
    name: "Ishaq",
    arabic: "إسحاق عليه السلام",
    title: "A Blessed Gift",
    description:
      "Learn about the glad tidings of Ishaq and the blessings Allah bestowed upon Ibrahim's family.",
    lesson: "Hope and gratitude for Allah's blessings.",
    reference: "Hud 11:71–73",
    period: "Ancient times",
    image:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 10,
    name: "Yaqub",
    arabic: "يعقوب عليه السلام",
    title: "The Father of Patience",
    description:
      "Discover the family of Yaqub and his remarkable patience through the trials involving his son Yusuf.",
    lesson: "Beautiful patience and hope in Allah.",
    reference: "Yusuf 12:83–87",
    period: "Ancient times",
    image:
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 11,
    name: "Yusuf",
    arabic: "يوسف عليه السلام",
    title: "The Most Beautiful Story",
    description:
      "Follow the story of Yusuf: his childhood dream, separation from his family, trials, and eventual reunion.",
    lesson: "Patience, forgiveness and trust in Allah's plan.",
    reference: "Surah Yusuf 12:1–111",
    period: "Ancient times",
    image:
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 12,
    name: "Ayyub",
    arabic: "أيوب عليه السلام",
    title: "A Model of Patience",
    description:
      "Discover the story of Ayyub and his supplication to Allah during hardship.",
    lesson: "Patience, gratitude and never losing hope.",
    reference: "Al-Anbiya 21:83–84",
    period: "Ancient times",
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 13,
    name: "Shuayb",
    arabic: "شعيب عليه السلام",
    title: "Justice in Trade",
    description:
      "Learn about Shuayb's message to the people of Madyan and his call for honesty in business and trade.",
    lesson: "Honesty, fairness and justice.",
    reference: "Al-A'raf 7:85–93",
    period: "Ancient times",
    image:
      "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 14,
    name: "Musa",
    arabic: "موسى عليه السلام",
    title: "The Journey to Freedom",
    description:
      "Explore the story of Musa: his early life, his mission, his encounter with Pharaoh, and the deliverance of his people.",
    lesson: "Courage, faith and reliance on Allah.",
    reference: "Surah Al-Qasas 28:1–35",
    period: "Ancient Egypt",
    image:
    "/images/prophets/Golden Nile at Sunset.png",
  },
  {
    id: 15,
    name: "Harun",
    arabic: "هارون عليه السلام",
    title: "A Supportive Brother",
    description:
      "Discover Harun's role alongside Musa and his mission to help guide the Children of Israel.",
    lesson: "Brotherhood, cooperation and wisdom.",
    reference: "Ta-Ha 20:29–36",
    period: "Ancient Egypt",
    image:
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 16,
    name: "Dhul-Kifl",
    arabic: "ذو الكفل عليه السلام",
    title: "Among the Righteous",
    description:
      "The Quran mentions Dhul-Kifl among the patient and righteous. Discover the verses in which he is remembered.",
    lesson: "Patience and righteousness.",
    reference: "Al-Anbiya 21:85–86",
    period: "Historical chronology uncertain",
    image:
      "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 17,
    name: "Dawud",
    arabic: "داود عليه السلام",
    title: "A King and a Prophet",
    description:
      "Learn about Dawud, the Zabur, his worship, and the wisdom and judgement Allah granted him.",
    lesson: "Justice, gratitude and remembrance.",
    reference: "Sad 38:17–26",
    period: "Historical chronology uncertain",
    image:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 18,
    name: "Sulayman",
    arabic: "سليمان عليه السلام",
    title: "Wisdom and a Great Kingdom",
    description:
      "Discover the kingdom of Sulayman, the gifts Allah granted him, and the story of the Queen of Sheba.",
    lesson: "Gratitude and using blessings wisely.",
    reference: "An-Naml 27:15–44",
    period: "Historical chronology uncertain",
    image:
      "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 19,
    name: "Ilyas",
    arabic: "إلياس عليه السلام",
    title: "Calling People Back to Allah",
    description:
      "Learn about Ilyas and his call to people who had turned towards the worship of Ba'l.",
    lesson: "Faithfulness and standing for truth.",
    reference: "As-Saffat 37:123–132",
    period: "Historical chronology uncertain",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 20,
    name: "Al-Yasa",
    arabic: "اليسع عليه السلام",
    title: "Among the Chosen",
    description:
      "Discover the Quranic mention of Al-Yasa among the honoured and righteous servants of Allah.",
    lesson: "Faith and perseverance in goodness.",
    reference: "Al-An'am 6:86",
    period: "Historical chronology uncertain",
    image:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 21,
    name: "Yunus",
    arabic: "يونس عليه السلام",
    title: "The Prayer in the Darkness",
    description:
      "Discover the story of Yunus, his time in the great fish, his supplication, and the repentance of his people.",
    lesson: "Hope, repentance and the mercy of Allah.",
    reference: "Al-Anbiya 21:87–88",
    period: "Historical chronology uncertain",
    image:
      "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 22,
    name: "Zakariya",
    arabic: "زكريا عليه السلام",
    title: "A Prayer Answered",
    description:
      "Learn about Zakariya's sincere supplication and the glad tidings of Yahya.",
    lesson: "Never give up making dua.",
    reference: "Maryam 19:2–11",
    period: "Before Isa عليه السلام",
    image:
      "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 23,
    name: "Yahya",
    arabic: "يحيى عليه السلام",
    title: "Wisdom from Childhood",
    description:
      "Discover what the Quran tells us about Yahya, his purity, wisdom and devotion.",
    lesson: "Purity, compassion and devotion.",
    reference: "Maryam 19:12–15",
    period: "Before Isa عليه السلام",
    image:
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 24,
    name: "Isa",
    arabic: "عيسى عليه السلام",
    title: "The Messiah",
    description:
      "Explore the miraculous birth of Isa, his message, the miracles Allah granted him, and his place in Islam.",
    lesson: "Faith, mercy and devotion to Allah.",
    reference: "Surah Maryam 19:16–36",
    period: "First century",
    image:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 25,
    name: "Muhammad",
    arabic: "محمد ﷺ",
    title: "The Final Messenger",
    description:
      "Discover the life and message of Prophet Muhammad ﷺ, the final messenger sent as a mercy to the worlds.",
    lesson: "Mercy, excellent character and following the guidance of Allah.",
    reference: "Surah Al-Ahzab 33:40",
    period: "570–632 CE",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1000&q=85",
  },
];


const adamStorySections = [
  {
    title: "The creation of Adam",
    subtitle: "A beginning by the will of Allah",
    text: "Allah informed the angels that He would place a khalifah on Earth. He created Adam from clay, as described in several passages of the Quran. The angels asked about the wisdom of this creation, and Allah declared that He knew what they did not know.",
    reflection: "Human life is not accidental. The Quran invites us to recognise our origin, our responsibility and our dependence on our Creator.",
    reference: "Al-Baqarah 2:30; Al-Hijr 15:26–29; Sad 38:71–72",
    scene: "A quiet, vast landscape of earth and mountains beneath the first light"
  },
  {
    title: "Knowledge as a gift",
    subtitle: "Allah taught Adam the names",
    text: "Allah taught Adam the names of things, then showed the angels the limits of their knowledge. They acknowledged that they knew only what Allah had taught them. Allah then commanded the angels to prostrate before Adam as an act of obedience to His command. They obeyed, except Iblis, who refused out of arrogance.",
    reflection: "Knowledge is a gift from Allah. True honour is not arrogance or status, but humility and obedience to Him.",
    reference: "Al-Baqarah 2:31–34; Al-A'raf 7:11–12",
    scene: "A symbolic scene of light falling across an ancient garden and open earth"
  },
  {
    title: "The garden and the test",
    subtitle: "A command, a choice and a whisper",
    text: "Adam and his spouse were told to dwell in the Garden and enjoy its provisions, while staying away from a particular tree. The Quran does not identify the tree's species. Iblis whispered to them, and they ate from it. They became aware of their vulnerability and turned back to Allah.",
    reflection: "Every human being faces choices. When we make a mistake, we should not let it lead us away from Allah; we should return to Him sincerely.",
    reference: "Al-Baqarah 2:35–36; Al-A'raf 7:19–22; Ta-Ha 20:120–121",
    scene: "A peaceful garden with trees, streams and soft morning light"
  },
  {
    title: "The first repentance",
    subtitle: "A prayer of humility and hope",
    text: "Adam and his spouse acknowledged their wrong and asked Allah for forgiveness and mercy. Allah accepted Adam's repentance. Their story teaches that the door of repentance is open to those who turn back sincerely.",
    reflection: "Do not despair after a mistake. Admit it, seek forgiveness and take the next step towards what is right.",
    dua: "رَبَّنَا ظَلَمْنَا أَنْفُسَنَا وَإِنْ لَمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ",
    duaMeaning: "Our Lord, we have wronged ourselves. If You do not forgive us and have mercy upon us, we will surely be among the losers.",
    reference: "Al-A'raf 7:23; Al-Baqarah 2:37",
    scene: "Sunlight breaking through clouds over a quiet green valley"
  },
  {
    title: "A new life on Earth",
    subtitle: "Guidance for humanity",
    text: "Allah sent Adam and his spouse down to Earth, where human life would unfold. Allah promised that guidance would come, and that whoever follows His guidance would have no fear nor grief. Adam's story is therefore also the beginning of humanity's responsibility to seek and follow divine guidance.",
    reflection: "Our journey on Earth is a test, but we are not left without direction. Allah's guidance is the way forward.",
    reference: "Al-Baqarah 2:38–39; Ta-Ha 20:123–124",
    scene: "A wide valley at sunrise, opening towards a distant horizon"
  }
];

const prophetStorySections = {
  2: [
    {
      scene: "A prophet remembered for truth",
      title: "A prophet remembered for truth",
      subtitle: "A truthful and elevated servant",
      text: "The Quran introduces Idris عليه السلام with a concise but honourable description: he was a man of truth and a prophet. The Quran does not give us a detailed chronology of his life, so this chapter stays close to what Allah has revealed rather than filling the gaps with uncertain reports.",
      reference: "Maryam 19:56",
      reflection: "Truthfulness is not a small quality. It is a way of living with sincerity before Allah and people.",
    },
    {
      scene: "A raised station",
      title: "A raised station",
      subtitle: "An honour from Allah",
      text: "Allah says that He raised Idris to a high station. The verse does not explain the details of this raising, and Muslims should avoid presenting unverified explanations as certain history.",
      reference: "Maryam 19:57",
      reflection: "A believer seeks honour through faithfulness and obedience, not fame.",
    },
    {
      scene: "What we can learn",
      title: "What we can learn",
      subtitle: "A life of sincerity",
      text: "Although the Quranic account is brief, its words are powerful: truthfulness and prophethood are the qualities Allah chose to preserve in Idris's remembrance. Let his mention encourage us to speak truthfully and remain devoted.",
      reference: "Maryam 19:56–57; Al-Anbiya 21:85–86",
      reflection: "A short account can carry a lasting lesson: be truthful, patient and devoted.",
    },
  ],
  3: [
    {
      scene: "A call that lasted",
      title: "A call that lasted",
      subtitle: "Calling his people to Allah",
      text: "Allah sent Nuh عليه السلام to warn his people and call them to worship Allah alone. The Quran describes his persistent invitation, by night and by day, openly and privately. His story is one of extraordinary perseverance.",
      reference: "Nuh 71:1–9; Al-A'raf 7:59",
      reflection: "Keep calling toward what is right with patience, wisdom and sincerity.",
    },
    {
      scene: "The ark and the flood",
      title: "The ark and the flood",
      subtitle: "Trusting Allah's command",
      text: "When the people persisted in rejection, Allah commanded Nuh to build the ark under His guidance. The flood came as Allah had decreed, and those who believed were saved. The Quran recounts the event without requiring us to invent details beyond revelation.",
      reference: "Hud 11:36–44; Al-Mu'minun 23:27–29",
      reflection: "True reliance on Allah includes obeying His command even when others do not understand.",
    },
    {
      scene: "A painful family moment",
      title: "A painful family moment",
      subtitle: "Faith is a personal choice",
      text: "The Quran describes Nuh's plea concerning his son and Allah's answer that righteousness is not guaranteed by family ties. This is a deeply human moment, teaching that every person is accountable for their own response to guidance.",
      reference: "Hud 11:42–46; At-Tahrim 66:10",
      reflection: "Love your family, make dua for them, and remember that guidance belongs to Allah.",
    },
  ],
  4: [
    {
      scene: "Among the people of 'Ad",
      title: "Among the people of 'Ad",
      subtitle: "Strength is a trust",
      text: "Hud عليه السلام was sent to the people of 'Ad. They were known in the Quran for their might, yet Hud called them to worship Allah alone, seek His forgiveness and turn away from arrogance.",
      reference: "Hud 11:50–52; Al-A'raf 7:65–66",
      reflection: "Strength and prosperity should lead to gratitude, not pride.",
    },
    {
      scene: "A warning against arrogance",
      title: "A warning against arrogance",
      subtitle: "The call to remember the Giver",
      text: "Hud reminded his people of Allah's blessings and warned them not to turn away from the truth. Their response was rejection and mockery, but Hud remained firm in his message.",
      reference: "Ash-Shu'ara 26:123–140; Al-Ahqaf 46:21–23",
      reflection: "Do not let confidence in your own power make you forget the One who gave it.",
    },
    {
      scene: "The outcome of the people",
      title: "The outcome of the people",
      subtitle: "Deliverance through faith",
      text: "The Quran tells how the people who rejected Hud were overtaken by a destructive wind, while Hud and those who believed were saved by Allah's mercy.",
      reference: "Hud 11:58; Al-Haqqah 69:6–8; Fussilat 41:15–16",
      reflection: "The lasting measure of success is faith and obedience, not worldly power.",
    },
  ],
  5: [
    {
      scene: "A message to Thamud",
      title: "A message to Thamud",
      subtitle: "Worship Allah alone",
      text: "Salih عليه السلام was sent to Thamud, who were warned to worship Allah and not spread corruption. He reminded them that they had been settled on the earth and given the ability to build and dwell in it.",
      reference: "Al-A'raf 7:73–74; Hud 11:61",
      reflection: "Blessings are responsibilities. Use what you have in ways that please Allah.",
    },
    {
      scene: "The she-camel as a sign",
      title: "The she-camel as a sign",
      subtitle: "Respecting Allah's limits",
      text: "Allah gave the people of Thamud the she-camel as a clear sign and instructed them to let her drink. Salih warned them not to harm her, but they defied the command.",
      reference: "Al-A'raf 7:73; Ash-Shu'ara 26:155–156; Al-Qamar 54:27–29",
      reflection: "When Allah makes a command clear, do not treat it lightly.",
    },
    {
      scene: "A community's choice",
      title: "A community's choice",
      subtitle: "The consequence of rejection",
      text: "The people plotted against the sign and rejected the warning. The Quran describes the punishment that followed and the deliverance of Salih and the believers by Allah's mercy.",
      reference: "Hud 11:65–68; An-Naml 27:45–53",
      reflection: "A person's choices matter. Turn back before wrongdoing becomes a path.",
    },
  ],
  6: [
    {
      scene: "A friend of Allah",
      title: "A friend of Allah",
      subtitle: "Seeking truth with a pure heart",
      text: "Ibrahim عليه السلام is presented in the Quran as a devoted believer who turned away from idolatry and called his people to worship the Creator. His story begins with a clear search for truth and a rejection of what cannot deserve worship.",
      reference: "Al-An'am 6:74–79; Maryam 19:41–48",
      reflection: "Seek truth sincerely and direct worship to Allah alone.",
    },
    {
      scene: "The trials of faith",
      title: "The trials of faith",
      subtitle: "A trust placed in Allah",
      text: "Ibrahim faced opposition and a series of tests. The Quran recalls his willingness to obey Allah, including the command involving his son, while making clear that Allah replaced the sacrifice with a great offering.",
      reference: "As-Saffat 37:99–111; Al-Baqarah 2:124",
      reflection: "Faith is shown through trust and obedience, especially when a test is difficult.",
    },
    {
      scene: "Building the Sacred House",
      title: "Building the Sacred House",
      subtitle: "A prayer for generations",
      text: "Ibrahim and Ismail raised the foundations of the Ka'bah and prayed that Allah accept their work. They asked for a community devoted to Him and for a messenger among their descendants.",
      reference: "Al-Baqarah 2:125–129; Ibrahim 14:35–41",
      reflection: "Build good things with humility, and ask Allah to accept your efforts.",
    },
  ],
  7: [
    {
      scene: "A guest and a warning",
      title: "A guest and a warning",
      subtitle: "The visit of the messengers",
      text: "The Quran recounts that messengers came to Ibrahim with glad tidings and news of their mission. They also informed him of the coming punishment of the people of Lut. The account is presented as revelation, without adding imagined dialogue or scenery.",
      reference: "Hud 11:69–76; Al-Hijr 15:51–60",
      reflection: "Allah's wisdom is greater than what we can immediately understand.",
    },
    {
      scene: "A people who crossed limits",
      title: "A people who crossed limits",
      subtitle: "Calling people away from wrongdoing",
      text: "Lut عليه السلام warned his people against grave wrongdoing and called them to fear Allah. The Quran describes his people's rejection and their attempt to drive him and his followers away.",
      reference: "Al-A'raf 7:80–84; Ash-Shu'ara 26:160–175",
      reflection: "Do not normalize wrongdoing because it becomes common around you.",
    },
    {
      scene: "Deliverance and accountability",
      title: "Deliverance and accountability",
      subtitle: "Allah knows what is hidden",
      text: "Allah saved Lut and his believing family, except his wife, who was among those who remained behind. The Quran reminds readers that the outcome was a sign and a warning.",
      reference: "Hud 11:77–83; Al-Ankabut 29:32–35",
      reflection: "Stand with truth and remember that every person is accountable before Allah.",
    },
  ],
  8: [
    {
      scene: "A son raised in obedience",
      title: "A son raised in obedience",
      subtitle: "A shared devotion to Allah",
      text: "Ismail عليه السلام is remembered in the Quran for truthfulness, keeping promises and calling his family to prayer and charity. He was also part of the sacred story of Ibrahim's obedience to Allah.",
      reference: "Maryam 19:54–55; As-Saffat 37:102–107",
      reflection: "Keep your promises and encourage those you love toward prayer and goodness.",
    },
    {
      scene: "The test of sacrifice",
      title: "The test of sacrifice",
      subtitle: "Submission and mercy",
      text: "The Quran describes Ibrahim telling his son of the vision and the son's willing response. When they submitted to Allah, He called out and ransomed the son with a great sacrifice.",
      reference: "As-Saffat 37:100–111",
      reflection: "Sincere submission to Allah is accompanied by trust in His mercy.",
    },
    {
      scene: "The foundations of the Ka'bah",
      title: "The foundations of the Ka'bah",
      subtitle: "A prayer for acceptance",
      text: "Ismail helped Ibrahim raise the foundations of the House. Together they asked Allah to accept their work and make them and their descendants submit to Him.",
      reference: "Al-Baqarah 2:125–129",
      reflection: "Do good deeds without pride, and ask Allah to accept them.",
    },
  ],
  9: [
    {
      scene: "Glad tidings",
      title: "Glad tidings",
      subtitle: "A gift beyond expectation",
      text: "The Quran tells that angels gave Ibrahim and his wife the glad tidings of Ishaq, despite their advanced age. Ishaq عليه السلام was a prophet and among the righteous.",
      reference: "Hud 11:69–73; Al-Hijr 15:53–56",
      reflection: "Never consider Allah's mercy limited by what seems impossible to people.",
    },
    {
      scene: "A blessed family line",
      title: "A blessed family line",
      subtitle: "Guidance continued",
      text: "Allah blessed Ibrahim with Ishaq and Yaqub and placed prophethood and scripture among his descendants. The Quran remembers this family as recipients of divine favour.",
      reference: "Al-Ankabut 29:27; Maryam 19:49–50; Al-An'am 6:84",
      reflection: "Be grateful for guidance and work to pass goodness to the next generation.",
    },
    {
      scene: "A life within a greater story",
      title: "A life within a greater story",
      subtitle: "The legacy of faith",
      text: "The Quran does not give a long narrative of Ishaq's individual life. It places him within the story of a family devoted to Allah and identifies him among the prophets and righteous.",
      reference: "As-Saffat 37:112–113; Sad 38:45–47",
      reflection: "A life of faith can leave a legacy that reaches far beyond one generation.",
    },
  ],
  10: [
    {
      scene: "A father and a prophet",
      title: "A father and a prophet",
      subtitle: "Guidance within the family",
      text: "Yaqub عليه السلام was a prophet and the father of Yusuf and his brothers. The Quran shows him advising his sons, trusting Allah and responding to family trials with patience.",
      reference: "Yusuf 12:4–6; 12:67; Al-Anbiya 21:72–73",
      reflection: "Guide your family with wisdom, and place your trust in Allah.",
    },
    {
      scene: "A long test of patience",
      title: "A long test of patience",
      subtitle: "Beautiful patience",
      text: "When Yusuf was lost, Yaqub grieved deeply but turned to Allah for help. He described his response as beautiful patience and did not give up hope in Allah's mercy.",
      reference: "Yusuf 12:16–18; 12:83–87",
      reflection: "Patience does not mean having no sorrow; it means turning to Allah through sorrow.",
    },
    {
      scene: "Reunion and gratitude",
      title: "Reunion and gratitude",
      subtitle: "Hope in Allah's mercy",
      text: "Allah reunited Yaqub with Yusuf and restored his family. Yaqub recognized Allah's favour and acknowledged that Allah had been gracious to him.",
      reference: "Yusuf 12:90–100",
      reflection: "Do not despair of Allah's relief, even when a trial lasts a long time.",
    },
  ],
  11: [
    {
      scene: "A dream and a beginning",
      title: "A dream and a beginning",
      subtitle: "A story unfolding by Allah's wisdom",
      text: "Yusuf عليه السلام saw a dream in his youth and his father advised him not to tell his brothers. The Quran then describes jealousy, separation and a series of events through which Allah guided Yusuf.",
      reference: "Yusuf 12:4–18",
      reflection: "Wisdom includes knowing when to speak and when to keep something private.",
    },
    {
      scene: "Integrity in hardship",
      title: "Integrity in hardship",
      subtitle: "Choosing what pleases Allah",
      text: "In Egypt, Yusuf faced temptation and injustice. He sought Allah's protection, remained firm in faith and was imprisoned despite his innocence. His character remained upright through hardship.",
      reference: "Yusuf 12:23–35; 12:36–42",
      reflection: "Integrity is most meaningful when doing right is difficult.",
    },
    {
      scene: "From prison to responsibility",
      title: "From prison to responsibility",
      subtitle: "Forgiveness and gratitude",
      text: "Allah brought Yusuf out of prison and granted him responsibility. When his family came, he forgave his brothers and recognized Allah's care throughout his life.",
      reference: "Yusuf 12:43–57; 12:88–101",
      reflection: "Use success with humility, forgive when able, and remember Allah in every chapter of life.",
    },
  ],
  12: [
    {
      scene: "A servant tested",
      title: "A servant tested",
      subtitle: "Turning to Allah in hardship",
      text: "Ayyub عليه السلام is remembered for patience. The Quran tells that he called upon his Lord during suffering, acknowledging Allah as the Most Merciful.",
      reference: "Al-Anbiya 21:83–84",
      reflection: "When hardship comes, speak to Allah and seek His mercy.",
    },
    {
      scene: "Relief by Allah's mercy",
      title: "Relief by Allah's mercy",
      subtitle: "A way out from difficulty",
      text: "Allah answered Ayyub's call, removed his suffering and restored blessings to him. The Quran presents this as mercy from Allah and a reminder for worshippers.",
      reference: "Sad 38:41–44; Al-Anbiya 21:84",
      reflection: "Relief comes from Allah, sometimes in ways we cannot foresee.",
    },
    {
      scene: "The meaning of patience",
      title: "The meaning of patience",
      subtitle: "Remembered among the excellent",
      text: "Allah describes Ayyub as patient and an excellent servant who repeatedly turned back to Him. His story is not a lesson to deny pain, but to remain connected to Allah through it.",
      reference: "Sad 38:44; Al-Anbiya 21:83–84",
      reflection: "Patience is steadfastness with hope, not the absence of pain.",
    },
  ],
  13: [
    {
      scene: "A messenger to Madyan",
      title: "A messenger to Madyan",
      subtitle: "Honesty in worship and trade",
      text: "Shu'ayb عليه السلام called the people of Madyan to worship Allah alone and to give full measure and weight. He warned them against cheating people and spreading corruption.",
      reference: "Hud 11:84–86; Al-A'raf 7:85",
      reflection: "Faith should shape how we treat people, including in business.",
    },
    {
      scene: "A call to reform",
      title: "A call to reform",
      subtitle: "Goodness in public life",
      text: "Shu'ayb reminded his people not to sit on every path threatening others or turning people away from Allah's way. He called them to remember how Allah had increased their numbers and blessings.",
      reference: "Al-A'raf 7:86; Ash-Shu'ara 26:176–184",
      reflection: "A good community is built on fairness, safety and respect.",
    },
    {
      scene: "Steadfastness amid rejection",
      title: "Steadfastness amid rejection",
      subtitle: "Trust in Allah's judgement",
      text: "His people mocked his prayer and threatened to expel him and the believers. Shu'ayb declared his reliance upon Allah and asked Him to judge between them with truth.",
      reference: "Hud 11:87–93; Al-A'raf 7:88–89",
      reflection: "Stand for justice with courage and entrust the outcome to Allah.",
    },
  ],
  14: [
    {
      scene: "A mission to Pharaoh",
      title: "A mission to Pharaoh",
      subtitle: "Speak truth to power",
      text: "Allah sent Musa عليه السلام with clear signs and commanded him to go to Pharaoh, who had oppressed the Children of Israel. Musa asked Allah to ease his task and strengthen him through his brother Harun.",
      reference: "Ta-Ha 20:24–36; Al-Qasas 28:34–35",
      reflection: "Ask Allah for strength and clarity when facing a difficult responsibility.",
    },
    {
      scene: "Signs and liberation",
      title: "Signs and liberation",
      subtitle: "The sea parted by Allah's command",
      text: "Musa presented Allah's signs, but Pharaoh persisted in arrogance. Allah commanded Musa to lead the Children of Israel out, and the sea was parted so they could cross; Pharaoh and his forces were overtaken.",
      reference: "Al-A'raf 7:103–136; Ash-Shu'ara 26:52–68",
      reflection: "No tyranny is beyond Allah's power, and deliverance belongs to Him.",
    },
    {
      scene: "Guidance after rescue",
      title: "Guidance after rescue",
      subtitle: "A people learning to remain faithful",
      text: "After their rescue, the Children of Israel received guidance and faced further tests. The Quran recounts Musa's time at the appointed meeting and the revelation of the Scripture.",
      reference: "Al-Baqarah 2:51–61; Al-A'raf 7:142–145; Ta-Ha 20:83–98",
      reflection: "Being rescued from hardship is a beginning: remain grateful and obedient.",
    },
  ],
  15: [
    {
      scene: "A supporter of Musa",
      title: "A supporter of Musa",
      subtitle: "A brother chosen for the mission",
      text: "Harun عليه السلام was Musa's brother and a prophet. Musa asked Allah to appoint Harun as his helper, strengthening his mission through his brother's eloquence and support.",
      reference: "Ta-Ha 20:29–36; Al-Qasas 28:34–35",
      reflection: "Support good work with sincerity and use your strengths to help others.",
    },
    {
      scene: "Leading the people in Musa's absence",
      title: "Leading the people in Musa's absence",
      subtitle: "A difficult responsibility",
      text: "When Musa went to meet his Lord, he left Harun among the people. Harun tried to stop them from following the calf and urged them to obey him and wait for Musa's return.",
      reference: "Al-A'raf 7:142–150; Ta-Ha 20:90–94",
      reflection: "Leadership sometimes means patiently resisting pressure from the crowd.",
    },
    {
      scene: "A reminder of brotherhood",
      title: "A reminder of brotherhood",
      subtitle: "Working together for truth",
      text: "The Quran shows Musa and Harun united in their mission, each carrying responsibility and turning to Allah. Their story honours cooperation in the service of guidance.",
      reference: "Al-Furqan 25:35; Maryam 19:53",
      reflection: "Good companionship strengthens people in difficult duties.",
    },
  ],
  16: [
    {
      scene: "A name among the patient",
      title: "A name among the patient",
      subtitle: "Remembered with the righteous",
      text: "Dhul-Kifl عليه السلام is mentioned in the Quran among the patient and the righteous. The Quran gives only a brief account, so details of his biography should not be stated as certain when revelation does not establish them.",
      reference: "Al-Anbiya 21:85–86; Sad 38:48",
      reflection: "Be patient and righteous even when your deeds are not widely known.",
    },
    {
      scene: "A place among the chosen",
      title: "A place among the chosen",
      subtitle: "Allah knows His servants",
      text: "Allah includes Dhul-Kifl among those who received mercy and were admitted among the righteous. The Quran's brief mention itself is a reminder that Allah knows the sincere servants of every age.",
      reference: "Al-Anbiya 21:86",
      reflection: "Seek Allah's approval rather than public recognition.",
    },
    {
      scene: "What the Quran leaves open",
      title: "What the Quran leaves open",
      subtitle: "Careful learning",
      text: "Scholars have discussed the identity and details associated with Dhul-Kifl, while the Quran itself gives a concise mention. This journey therefore focuses on the qualities explicitly stated in revelation.",
      reference: "Al-Anbiya 21:85–86; Sad 38:48",
      reflection: "Respect what is known, and be honest about what is not known.",
    },
  ],
  17: [
    {
      scene: "A king and a prophet",
      title: "A king and a prophet",
      subtitle: "Wisdom and gratitude",
      text: "Dawud عليه السلام was given prophethood, wisdom and a kingdom. Allah taught him and granted him blessings, including the ability to judge with justice.",
      reference: "Sad 38:17–26; Al-An'am 6:84",
      reflection: "When Allah grants authority, use it with justice and gratitude.",
    },
    {
      scene: "A voice in remembrance",
      title: "A voice in remembrance",
      subtitle: "Creation glorifies Allah",
      text: "The Quran tells that the mountains and birds joined Dawud in glorifying Allah. He was also taught the making of armour, a provision and protection for people.",
      reference: "Saba 34:10–11; Al-Anbiya 21:79–80",
      reflection: "Use your talents and skills in ways that benefit others and remember Allah.",
    },
    {
      scene: "Judgement and repentance",
      title: "Judgement and repentance",
      subtitle: "Returning quickly to Allah",
      text: "The Quran recounts a test involving two disputants and Dawud's realization. He sought forgiveness, fell in prostration and turned back to Allah.",
      reference: "Sad 38:21–25",
      reflection: "When you recognize a mistake, return to Allah sincerely and act justly.",
    },
  ],
  18: [
    {
      scene: "A kingdom unlike any other",
      title: "A kingdom unlike any other",
      subtitle: "A gift from Allah",
      text: "Sulayman عليه السلام inherited Dawud's knowledge and was granted a remarkable kingdom. He recognized that these blessings were a test and a favour from Allah.",
      reference: "An-Naml 27:15–19; Sad 38:30–35",
      reflection: "Great blessings should make the heart more grateful, not more proud.",
    },
    {
      scene: "Understanding creation",
      title: "Understanding creation",
      subtitle: "Mercy and responsibility",
      text: "The Quran describes Sulayman's understanding of the speech of a creature and his smile at its words. He asked Allah to help him be grateful for His favour.",
      reference: "An-Naml 27:18–19",
      reflection: "Gratitude means recognizing blessings and using them responsibly.",
    },
    {
      scene: "The Queen of Sheba",
      title: "The Queen of Sheba",
      subtitle: "A call toward submission to Allah",
      text: "Sulayman's letter invited the Queen of Sheba to come in submission to Allah. After seeing Allah's signs, she recognized the truth and submitted with Sulayman to Allah, Lord of the worlds.",
      reference: "An-Naml 27:20–44",
      reflection: "Invite others with wisdom, clarity and humility.",
    },
  ],
  19: [
    {
      scene: "A call to his people",
      title: "A call to his people",
      subtitle: "Remembering Allah's blessings",
      text: "Ilyas عليه السلام called his people to worship Allah and abandon the false deity Ba'l. He challenged them to leave what they had made and return to their Creator.",
      reference: "As-Saffat 37:123–126",
      reflection: "Do not let inherited habits replace sincere worship of Allah.",
    },
    {
      scene: "A clear message",
      title: "A clear message",
      subtitle: "Worship the best of creators",
      text: "Ilyas reminded his people that Allah is their Lord and the Lord of their forefathers. The Quran records the people's rejection and the prophet's call to abandon false worship.",
      reference: "As-Saffat 37:125–127",
      reflection: "Keep the message of tawhid clear and consistent.",
    },
    {
      scene: "A lasting remembrance",
      title: "A lasting remembrance",
      subtitle: "Peace upon the faithful",
      text: "Allah says that Ilyas was among His believing servants and that peace was upon him. His remembrance is preserved with honour in the Quran.",
      reference: "As-Saffat 37:130–132",
      reflection: "A life devoted to faith is honoured by Allah.",
    },
  ],
  20: [
    {
      scene: "Among the righteous",
      title: "Among the righteous",
      subtitle: "A brief but honoured mention",
      text: "Al-Yasa' عليه السلام is named in the Quran among the excellent and chosen. The Quran does not provide a detailed narrative of his life, so this chapter avoids adding uncertain biographical details.",
      reference: "Al-An'am 6:86; Sad 38:48",
      reflection: "Being counted among the righteous is a greater honour than worldly fame.",
    },
    {
      scene: "A continuation of guidance",
      title: "A continuation of guidance",
      subtitle: "Prophets across generations",
      text: "The Quran places Al-Yasa' among prophets who were favoured by Allah. His mention reminds us that guidance continued through many generations, even when every detail of each life is not preserved for us.",
      reference: "Al-An'am 6:84–90",
      reflection: "Value the guidance Allah sends, even when its bearers' stories are not fully known.",
    },
    {
      scene: "What we can learn",
      title: "What we can learn",
      subtitle: "Faithfulness without speculation",
      text: "The safest account of Al-Yasa' is the one established by the Quran: he was among the excellent and chosen. We can honour him without turning uncertain reports into facts.",
      reference: "Sad 38:48; Al-An'am 6:86",
      reflection: "Speak carefully about religion and distinguish revelation from speculation.",
    },
  ],
  21: [
    {
      scene: "A prayer from the depths",
      title: "A prayer from the depths",
      subtitle: "Calling upon Allah in darkness",
      text: "Yunus عليه السلام left his people and boarded a ship. He was cast into the sea and swallowed by a great fish. In the darkness, he called upon Allah with a prayer of tawhid and repentance.",
      reference: "Al-Anbiya 21:87; As-Saffat 37:139–142",
      reflection: "Even in the darkest moment, the door of turning back to Allah is open.",
    },
    {
      scene: "The supplication of Yunus",
      title: "The supplication of Yunus",
      subtitle: "There is no god but You",
      text: "Yunus called: 'There is no deity except You; glory be to You. Indeed, I have been among the wrongdoers.' Allah answered him and delivered him from distress.",
      reference: "Al-Anbiya 21:87–88",
      reflection: "Admit your need before Allah and glorify Him with sincerity.",
    },
    {
      scene: "Returning to his people",
      title: "Returning to his people",
      subtitle: "Mercy and a new beginning",
      text: "Allah caused Yunus to be cast onto the shore in a weakened state and provided for him. He was sent to a large community who believed, and they were allowed to enjoy life for a time.",
      reference: "As-Saffat 37:145–148; Yunus 10:98",
      reflection: "Never underestimate the power of sincere repentance and a community's return to faith.",
    },
  ],
  22: [
    {
      scene: "A prayer for a successor",
      title: "A prayer for a successor",
      subtitle: "Hope despite old age",
      text: "Zakariya عليه السلام saw Allah's care for Maryam and prayed for a righteous child, though he and his wife were advanced in age. He asked Allah quietly and with hope.",
      reference: "Maryam 19:2–6; Al-Imran 3:38–40",
      reflection: "Let the blessings you witness strengthen your hope in Allah.",
    },
    {
      scene: "The glad tidings of Yahya",
      title: "The glad tidings of Yahya",
      subtitle: "A gift by Allah's command",
      text: "Allah gave Zakariya the glad tidings of Yahya, a name not previously given to anyone. Zakariya was shown a sign and praised Allah for answering his prayer.",
      reference: "Maryam 19:7–11; Al-Imran 3:39–41",
      reflection: "Keep making dua; Allah hears even the quietest prayer.",
    },
    {
      scene: "A life devoted to worship",
      title: "A life devoted to worship",
      subtitle: "A righteous family",
      text: "The Quran describes Zakariya, Yahya and their family as people who hastened to good deeds, called upon Allah with hope and fear, and were humble before Him.",
      reference: "Al-Anbiya 21:89–90",
      reflection: "A home becomes strong through worship, humility and good deeds.",
    },
  ],
  23: [
    {
      scene: "A blessed birth",
      title: "A blessed birth",
      subtitle: "A sign from Allah",
      text: "The Quran tells of Yahya's miraculous birth as an answer to Zakariya's prayer. Allah granted him wisdom while he was still a child and made him compassionate, pure and dutiful.",
      reference: "Maryam 19:7–15; Al-Imran 3:39",
      reflection: "Youth is not a barrier to wisdom, devotion or noble character.",
    },
    {
      scene: "A life of purity",
      title: "A life of purity",
      subtitle: "Gentleness and devotion",
      text: "Allah describes Yahya as tender-hearted, pure and dutiful to his parents, and not arrogant or disobedient. These qualities form the heart of the Quranic portrait of his character.",
      reference: "Maryam 19:13–14",
      reflection: "Strength of character includes gentleness, humility and kindness to parents.",
    },
    {
      scene: "Peace upon him",
      title: "Peace upon him",
      subtitle: "Honoured in the Quran",
      text: "The Quran records peace upon Yahya on the day he was born, the day he dies and the day he is raised alive. His story is preserved as a reminder of purity and devotion.",
      reference: "Maryam 19:15",
      reflection: "Ask Allah for a heart that remains sincere through every stage of life.",
    },
  ],
  24: [
    {
      scene: "Maryam and the glad tidings",
      title: "Maryam and the glad tidings",
      subtitle: "A miraculous birth by Allah's command",
      text: "The Quran tells that angels gave Maryam the glad tidings of a pure son, Isa the Messiah. Isa's birth was a sign of Allah's power, and the Quran honours Maryam's devotion and purity.",
      reference: "Al-Imran 3:42–47; Maryam 19:16–22",
      reflection: "Allah's power is not limited by the ordinary patterns people expect.",
    },
    {
      scene: "A messenger with clear signs",
      title: "A messenger with clear signs",
      subtitle: "Calling to worship Allah",
      text: "Isa عليه السلام was sent to the Children of Israel with signs by Allah's permission. He confirmed the Torah, received the Gospel and called people to worship Allah, his Lord and theirs.",
      reference: "Al-Imran 3:49–51; Al-Ma'idah 5:46–47; Az-Zukhruf 43:63–64",
      reflection: "Miracles point to Allah's power; the message is to worship Him alone.",
    },
    {
      scene: "The truth about Isa",
      title: "The truth about Isa",
      subtitle: "A messenger, not divine",
      text: "The Quran honours Isa as the Messiah, son of Maryam, a messenger of Allah. It rejects claims that he is Allah or part of a trinity, and teaches that Allah raised him. Muslims affirm what Allah revealed without inventing details about matters unseen.",
      reference: "An-Nisa 4:157–171; Al-Ma'idah 5:72–75; 5:116–117",
      reflection: "Love and honour Isa as a mighty messenger while keeping worship for Allah alone.",
    },
  ],
  25: [
    {
      scene: "The final messenger",
      title: "The final messenger",
      subtitle: "Mercy sent to the worlds",
      text: "Muhammad ﷺ is the Messenger of Allah and the final prophet. The Quran describes him as a mercy to the worlds and confirms that he is the seal of the prophets.",
      reference: "Al-Anbiya 21:107; Al-Ahzab 33:40; Saba 34:28",
      reflection: "Follow the final messenger through faith, mercy and obedience to Allah.",
    },
    {
      scene: "The revelation and the mission",
      title: "The revelation and the mission",
      subtitle: "A call to guidance",
      text: "Allah revealed the Quran to Muhammad ﷺ as guidance and a criterion. He called people to worship Allah alone, conveyed the message faithfully and taught through his example. The Quran describes his noble character.",
      reference: "Al-Ma'idah 5:67; Al-Qalam 68:4; Al-Jumu'ah 62:2",
      reflection: "Learn the Quran, live its guidance and cultivate noble character.",
    },
    {
      scene: "A model of mercy and faith",
      title: "A model of mercy and faith",
      subtitle: "Following his example",
      text: "Allah instructs believers to obey the Messenger and presents him as an excellent example for those who hope in Allah and the Last Day. His mission completed the line of prophethood.",
      reference: "Al-Ahzab 33:21; An-Nisa 4:80; Al-Ahzab 33:40",
      reflection: "Send blessings upon the Prophet ﷺ and follow his Sunnah with knowledge and sincerity.",
    },
  ],
};

function Journey() {
  const [selectedProphet, setSelectedProphet] = useState(null);
  const [search, setSearch] = useState("");
  const [storyStep, setStoryStep] = useState(0);
  const [completedProphets, setCompletedProphets] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("islamic-journey-completed-prophets") || "[]");
    } catch {
      return [];
    }
  });

  const saveCompletedProphet = (prophetId) => {
    setCompletedProphets((previous) => {
      const updated = previous.includes(prophetId) ? previous : [...previous, prophetId];
      localStorage.setItem("islamic-journey-completed-prophets", JSON.stringify(updated));
      return updated;
    });
  };

  const continueToNextProphet = () => {
    if (!selectedProphet) return;
    saveCompletedProphet(selectedProphet.id);
    const nextProphet = prophets.find((prophet) => prophet.id === selectedProphet.id + 1);
    if (nextProphet) {
      openStory(nextProphet);
    } else {
      setSelectedProphet(null);
    }
  };

  const filteredProphets = prophets.filter((prophet) =>
    `${prophet.name} ${prophet.title}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const openStory = (prophet) => {
    setStoryStep(0);
    setSelectedProphet(prophet);
  };

  const currentStorySections = selectedProphet ? (selectedProphet.id === 1 ? adamStorySections : prophetStorySections[selectedProphet.id] || []) : [];

  return (
    <div className="journey-page">
      <section className="journey-hero">
        <div className="journey-hero-overlay" />

        <div className="journey-hero-content">
          <span className="journey-eyebrow">
            <Sparkles size={14} />
            A JOURNEY THROUGH REVELATION
          </span>

          <h1>
            The Prophets'
            <br />
            <em>Journey</em>
          </h1>

          <p className="journey-hero-arabic" dir="rtl" lang="ar">
            سِيَرُ الأَنْبِيَاءِ وَالْمُرْسَلِينَ
          </p>

          <p className="journey-hero-description">
            Discover the stories of the prophets, explore their
            journeys, and find the timeless guidance they brought
            to humanity.
          </p>

          <button
            className="journey-start-button"
            onClick={() =>
              document
                .getElementById("prophets-timeline")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Begin the journey
            <ArrowDown size={17} />
          </button>
        </div>

        <div className="journey-hero-bottom">
          <span>25 PROPHETS NAMED IN THE QURAN</span>
          <span>ONE MESSAGE · WORSHIP ALLAH</span>
        </div>
      </section>

      <section className="journey-introduction">
        <div className="journey-intro-symbol">۞</div>

        <span className="journey-small-label">
          THROUGH THE AGES
        </span>

        <h2>One message, many generations.</h2>

        <p>
          Across generations, Allah sent prophets to guide humanity.
          Their stories teach us about faith, patience, courage,
          gratitude and the mercy of our Creator.
        </p>

        <div className="journey-intro-note">
          <BookOpen size={19} />
          <span>
            Every story is a journey into the guidance preserved
            in the Quran.
          </span>
        </div>
      </section>

      <section className="journey-progress-overview" aria-label="Your journey progress">
        <div className="journey-progress-copy">
          <span className="journey-small-label">YOUR JOURNEY</span>
          <strong>{completedProphets.length} of 25 chapters explored</strong>
          <p>Every chapter brings a new lesson to carry with you.</p>
        </div>
        <div className="journey-progress-meter">
          <div className="journey-progress-track">
            <span style={{ width: `${Math.min(100, (completedProphets.length / 25) * 100)}%` }} />
          </div>
          <span>{Math.round((completedProphets.length / 25) * 100)}% complete</span>
        </div>
      </section>

      <section className="prophets-section" id="prophets-timeline">
        <div className="prophets-heading">
          <div>
            <span className="journey-small-label">
              EXPLORE THEIR STORIES
            </span>
            <h2>The Prophets</h2>
            <p>
              Discover the lives and lessons of the prophets named
              in the Holy Quran.
            </p>
          </div>

          <div className="prophets-count">
            <span>25</span>
            <small>PROPHETS</small>
          </div>
        </div>

        <div className="journey-search">
          <BookOpen size={18} />
          <input
            type="text"
            placeholder="Find a prophet or a story..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              aria-label="Clear search"
            >
              <X size={17} />
            </button>
          )}
        </div>

        <div className="prophets-grid">
          {filteredProphets.map((prophet) => (
            <article className="prophet-card" key={prophet.id}>
              <div className="prophet-image-wrap">
                <img
                  src={prophet.image}
                  alt={`Historical landscape representing the setting of the story of Prophet ${prophet.name}`}
                  loading="lazy"
                />

                <span className="prophet-number">
                  {String(prophet.id).padStart(2, "0")}
                </span>

                {completedProphets.includes(prophet.id) && (
                  <span className="prophet-completion"><CheckCircle2 size={13} /> Explored</span>
                )}

                <span className="prophet-image-caption">
                  {prophet.period}
                </span>
              </div>

              <div className="prophet-card-content">
                <span className="prophet-arabic" lang="ar" dir="rtl">
                  {prophet.arabic}
                </span>

                <h3>Prophet {prophet.name}</h3>

                <h4>{prophet.title}</h4>

                <p>{prophet.description}</p>

                <button
                  className="prophet-read-button"
                  onClick={() => openStory(prophet)}
                >
                  Discover the story
                  <ArrowRight size={16} />
                </button>
              </div>
            </article>
          ))}
        </div>

        {filteredProphets.length === 0 && (
          <div className="journey-empty">
            <BookOpen size={30} />
            <h3>No story found</h3>
            <p>Try searching for another prophet's name.</p>
          </div>
        )}
      </section>

      <section className="journey-ending">
        <div className="journey-ending-decoration">۞</div>
        <span className="journey-small-label">A MESSAGE FOR EVERY GENERATION</span>

        <h2>
          Their stories ended in history.
          <br />
          Their guidance lives on.
        </h2>

        <p>
          Take time to learn, reflect and carry their lessons
          into your own journey of faith.
        </p>

        <span className="journey-ending-arabic" lang="ar" dir="rtl">
          وَاللَّهُ يَهْدِي مَن يَشَاءُ إِلَىٰ صِرَاطٍ مُّسْتَقِيمٍ
        </span>
      </section>

      {selectedProphet && (
        <div
          className="story-modal-backdrop"
          onClick={() => setSelectedProphet(null)}
        >
          <article
            className="story-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="story-modal-close"
              onClick={() => setSelectedProphet(null)}
              aria-label="Close story"
            >
              <X size={21} />
            </button>

            <div className="story-modal-image">
              <img
                src={selectedProphet.image}
                alt={`Historical landscape representing Prophet ${selectedProphet.name}'s story`}
              />
              <div className="story-modal-image-shade" />
              <span>THE PROPHETS' JOURNEY</span>
            </div>

            {currentStorySections.length > 0 ? (
              <div className="story-modal-content adam-story-content">
                <span className="journey-small-label">CHAPTER {String(selectedProphet.id).padStart(2, "0")} · THE PROPHETS' JOURNEY</span>
                <h2>Prophet {selectedProphet.name}</h2>
                <span className="story-modal-arabic" lang="ar" dir="rtl">{selectedProphet.arabic}</span>
                <p className="adam-story-intro">
                  Follow this Quran-centred chapter through {currentStorySections.length} parts. Read, reflect, and take its guidance into your own journey.
                </p>

                <div className="adam-story-progress" aria-label={`Chapter ${storyStep + 1} of ${currentStorySections.length}`}>
                  <div className="adam-story-progress-track">
                    <span style={{ width: `${((storyStep + 1) / currentStorySections.length) * 100}%` }} />
                  </div>
                  <div className="adam-story-progress-label">
                    <span>PART {String(storyStep + 1).padStart(2, "0")}</span>
                    <span>{String(currentStorySections.length).padStart(2, "0")} PARTS</span>
                  </div>
                </div>

                <div className="adam-story-scene">
                  <img src={selectedProphet.image} alt="Atmospheric landscape illustration for the story of Prophet Adam; not a historical reconstruction" />
                  <div className="adam-story-scene-shade" />
                  <span>{currentStorySections[storyStep].scene}</span>
                </div>

                <div className="adam-story-section-heading">
                  <span className="journey-small-label">THE STORY</span>
                  <h3>{currentStorySections[storyStep].title}</h3>
                  <h4>{currentStorySections[storyStep].subtitle}</h4>
                </div>
                <p className="adam-story-paragraph">{currentStorySections[storyStep].text}</p>

                {currentStorySections[storyStep].dua && (
                  <div className="adam-story-dua">
                    <span className="journey-small-label">A SUPPLICATION TO REMEMBER</span>
                    <p lang="ar" dir="rtl">{currentStorySections[storyStep].dua}</p>
                    <span>{currentStorySections[storyStep].duaMeaning}</span>
                  </div>
                )}

                <div className="story-detail-box adam-reference-box">
                  <div><BookOpen size={19} /><strong>Quran references</strong></div>
                  <span>{currentStorySections[storyStep].reference}</span>
                </div>

                <div className="adam-reflection">
                  <div><Sparkles size={18} /><strong>Pause and reflect</strong></div>
                  <p>{currentStorySections[storyStep].reflection}</p>
                </div>

                <p className="adam-story-caution">
                  This chapter follows the Quranic account. Details not established by the Quran are not presented as fact. The landscape is an artistic atmosphere, not a verified historical reconstruction.
                </p>

                <div className="adam-story-navigation">
                  <button
                    className="adam-story-prev"
                    onClick={() => setStoryStep((step) => Math.max(0, step - 1))}
                    disabled={storyStep === 0}
                  >
                    <ArrowLeft size={16} /> Previous
                  </button>
                  {storyStep < currentStorySections.length - 1 ? (
                    <button className="adam-story-next" onClick={() => setStoryStep((step) => Math.min(currentStorySections.length - 1, step + 1))}>
                      Continue <ArrowRight size={16} />
                    </button>
                  ) : (
                    <button className="adam-story-next" onClick={continueToNextProphet}>
                      {selectedProphet.id < 25 ? `Continue to ${prophets.find((prophet) => prophet.id === selectedProphet.id + 1)?.name}` : "Complete the journey"}
                      <ArrowRight size={16} />
                    </button>
                  )}
                </div>
                <button className="story-back-button" onClick={() => setSelectedProphet(null)}>
                  <ArrowLeft size={16} /> Back to the journey
                </button>
              </div>
            ) : (
              <div className="story-modal-content">
                <span className="journey-small-label">
                  CHAPTER {String(selectedProphet.id).padStart(2, "0")}
                </span>
                <h2>Prophet {selectedProphet.name}</h2>
                <span className="story-modal-arabic" lang="ar" dir="rtl">{selectedProphet.arabic}</span>
                <h3>{selectedProphet.title}</h3>
                <p>{selectedProphet.description}</p>
                <div className="story-detail-box">
                  <div><BookOpen size={19} /><strong>Quran reference</strong></div>
                  <span>{selectedProphet.reference}</span>
                </div>
                <div className="story-detail-box">
                  <div><Sparkles size={19} /><strong>A lesson to reflect on</strong></div>
                  <span>{selectedProphet.lesson}</span>
                </div>
                <div className="story-modal-note">
                  <CheckCircle2 size={18} />
                  <p>This chapter is presented through Quran-referenced sections. Where the Quran gives only a brief account, we keep the story brief rather than filling gaps with uncertain details.</p>
                </div>
                <button className="story-back-button" onClick={() => setSelectedProphet(null)}>
                  <ArrowLeft size={16} /> Back to the journey
                </button>
              </div>
            )}
          </article>
        </div>
      )}
    </div>
  );
}

export default Journey;
