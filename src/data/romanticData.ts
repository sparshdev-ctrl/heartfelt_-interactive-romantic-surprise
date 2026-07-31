import { MemoryItem, PolaroidItem, LoveReason, SongTrack, Milestone, FutureDream, LoveCoupon } from '../types';

import heroImg from '../assets/images/couple_memory_hero_1785498315337.jpg';
import cozyImg from '../assets/images/couple_polaroid_cozy_1785498327876.jpg';
import albumImg from '../assets/images/album_art_love_song_1785498339384.jpg';
import dreamImg from '../assets/images/future_dreams_sunset_1785498353411.jpg';

export const ROMANTIC_IMAGES = {
  hero: heroImg,
  cozy: cozyImg,
  album: albumImg,
  dream: dreamImg,
};

// Default relationship start date: October 14, 2022
export const DEFAULT_START_DATE = '2026-01-13T19:30:00';

export const MEMORY_TIMELINE: MemoryItem[] = [
  {
    id: 'm1',
    date: 'Dec 20, 2025',
    title: 'The First Message',
    description: 'That single notification popped up on my screen, and I was completely unaware that the person on the other end was about to change my entire life.',
    location: 'Our Chat Log',
    imageUrl: 'https://images.unsplash.com/photo-1577563908411-5077b6dc7624?q=80&w=1000&auto=format&fit=crop',
    tag: 'Firsts'
  },
  {
    id: 'm2',
    date: 'Dec 24, 2025',
    title: 'Hearing Your Voice',
    description: 'Your very first voice note. It was a Tamil song you always sing. The moment I heard your soft voice through my headphones, I instantly felt its melodious magic.',
    location: 'First Song In DM',
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop',
    tag: 'Cozy'
  },
  {
    id: 'm3',
    date: 'Dec 28, 2025',
    title: 'First Gift to You',
    description: 'The day of your school project submission. You were incredibly nervous, but it was my absolute pleasure to help you through it.',
    location: 'Virtual Project Help',
    imageUrl: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=1000&auto=format&fit=crop',
    tag: 'Firsts'
  },
  {
    id: 'm4',
    date: 'Jan 03, 2026',
    title: 'When You First Complimented Me',
    description: 'It was that picture of me in a black suit—the one currently on my profile. You know exactly what you said...',
    location: 'Our Personal Chat',
    imageUrl: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1000&auto=format&fit=crop',
    tag: 'Adventures'
  },
  {
    id: 'm5',
    date: 'Jan 13, 2026',
    title: 'Mai Jo Bolu Dhyaan Se Sunna...',
    description: 'You left me completely surprised with that sentence, only to playfully suggest someone else right after.',
    location: 'Our Personal Chat',
    imageUrl: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=1000&auto=format&fit=crop',
    tag: 'Adventures'
  },
  {
    id: 'm6',
    date: 'Jan 13, 2026',
    title: 'Our First Confession',
    description: 'Confessing my love to you was extremely challenging back then due to the restrictions you faced, but we surpassed it all with our love.',
    location: 'Virtual Confession',
    imageUrl: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=1000&auto=format&fit=crop',
    tag: 'Adventures'
  },
  {
    id: 'm7',
    date: 'Jan 23, 2026',
    title: 'The Surprise Breakup',
    description: 'The day you were afraid things wouldn\'t work out. You were overthinking the promise you made to your mom, but we made it through.',
    location: 'Late Night Call',
    imageUrl: 'https://images.unsplash.com/photo-1520694478166-daaaaec95b69?q=80&w=1000&auto=format&fit=crop',
    tag: 'Adventures'
  },
  {
    id: 'm8',
    date: 'Mar 28, 2026',
    title: 'Our First "Shared" Meal',
    description: 'I ordered momos for you. It was the first meal I ever sent you, packed with so much love and happiness.',
    location: 'Surprise Delivery',
    imageUrl: 'https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?q=80&w=1000&auto=format&fit=crop',
    tag: 'Cozy'
  },
  {
    id: 'm9',
    date: 'Jun 04, 2026',
    title: 'The Great War',
    description: 'That was a horrible day for both of us. I ignored you for the whole day, which made you cry. Thankfully, Gattu helped us reunite—all thanks to her.',
    location: 'Our Personal Chat',
    imageUrl: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=1000&auto=format&fit=crop',
    tag: 'Adventures'
  },
  {
    id: 'm10',
    date: 'July 13, 2026',
    title: 'Our 6-Month Anniversary',
    description: 'Looking back, there are only lovely, sweet, and sour moments filled with passionate trust and an unbreakable bond. I am dreaming of the day the screen finally disappears and I can hold you for a real anniversary celebration.',
    location: 'Shared Dreams',
    imageUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1000&auto=format&fit=crop',
    tag: 'Firsts'
  }
];

export const POLAROID_GALLERY: PolaroidItem[] = [
  { id: 'p1', imageUrl: '/images/eyes.jpg', caption: 'Your Beautiful Eyes 🥺', date: 'The day i requested your killer eyes', rotation: -2.5 },
  { id: 'p2', imageUrl: '/images/tease.jpg', caption: 'My Favorite pic 💕', date: 'Saved instantly', rotation: 3.1 },
  { id: 'p3', imageUrl: '/images/lockscreen.jpg', caption: 'Locking Your Smile On My Phone Forever 🌙', date: 'Always Watching you', rotation: -1.8 },
  { id: 'p4', imageUrl: '/images/clumsy.jpg', caption: 'Looking so clumsy clumsy 🎬', date: 'Playfully capturing moments', rotation: 2.2 },
  { id: 'p5', imageUrl: '/images/black.jpg', caption: 'Your Silliest Face 😂', date: 'Forever blackmail material', rotation: -3.0 },
  { id: 'p6', imageUrl: '/images/beauty.jpg', caption: 'Far from me but glowing with love ✈️', date: 'Worth every single look ', rotation: 1.5 },
  { id: 'p7', imageUrl: '/images/cute.jpg', caption: 'Your Sweet Surprise 🎁', date: 'Felt so unfiltered today', rotation: -2.0 },
  { id: 'p8', imageUrl: '/images/shitaan.jpg', caption: 'Blinking Eyes At Every Moment ', date: 'Still didn\'t want to stop kissing', rotation: 2.8 },
  { id: 'p9', imageUrl: '/images/seductive.jpg', caption: 'Increasing Tempretaure With Every Look', date: 'My Lovely Model', rotation: -1.2 },
  { id: 'p10', imageUrl: '/images/mine.jpg', caption: 'Thats The Proof That You are Always With Me ☀️', date: 'The Ripped Photograph', rotation: 3.5 },
  { id: 'p11', imageUrl: '/images/glow.jpg', caption: 'The Cute Girl 🎧', date: 'Before Having Me In Life', rotation: -2.8 },
  { id: 'p12', imageUrl: '/images/damn.jpg', caption: 'Your Radiant Smile 💖', date: 'Can\'t wait to see it in person', rotation: 1.0 }
];
export const REASONS_WHY: LoveReason[] = [
  { id: 1, title: 'Your Infectious Laugh', reason: 'Hearing your laugh through my headphones lights up my room and melts away all my worries.' },
  { id: 2, title: 'Kind Heart', reason: 'You care so deeply for everyone around you, and your compassion shines through every message you send.' },
  { id: 3, title: 'Your Beautiful Selfies', reason: 'Every time my phone lights up with a new picture of you, I feel like the luckiest person in the universe.' },
  { id: 4, title: 'Our Inside Jokes', reason: 'We can share a single obscure meme or type one word, and we both burst out laughing.' },
  { id: 5, title: 'Your Virtual Hugs', reason: 'Even miles away, the warmth of your words wraps around me and makes me feel completely loved.' },
  { id: 6, title: 'Unwavering Belief', reason: 'You believe in my dreams through every screen, even on days when I struggle to believe in myself.' },
  { id: 7, title: 'Good Morning Texts', reason: 'Waking up to your sweet messages is the greatest joy and the absolute best way to start my day.' },
  { id: 8, title: 'Your Passion', reason: 'The way your face lights up on video calls whenever you talk about things you love completely inspires me.' },
  { id: 9, title: 'Late Night Chats', reason: 'Our 12 AM deep conversations where time zones disappear and we talk about the universe, life, and our destiny.' },
  { id: 10, title: 'Unmatched Kindness', reason: 'You notice the tiny details in my voice and always know exactly what to type to brighten my day.' },
  { id: 11, title: 'Virtual Romance', reason: 'Pressing The Romantic Button in Our lovely day by having romantic thoughts everyday.' },
  { id: 12, title: 'Your Sweet Voice Notes', reason: 'Listening to your voice messages over and over is like listening to my favorite peaceful lullaby.' },
  { id: 13, title: 'How Caring You Are', reason: 'The sweet way you always text to make sure I got home safe or remind me to eat my meals.' },
  { id: 14, title: 'You Are My Best Friend', reason: 'Despite the distance, you are the closest partner, confidante, and friend I have ever had.' },
  { id: 15, title: 'Your Adorable Expressions', reason: 'Seeing your smiles and funny faces on FaceTime instantly makes whatever kind of day I am having better.' },
  { id: 16, title: 'Your Random Calls', reason: 'Seeing your name pop up on my screen for an unexpected call makes my heart leap every single time.' },
  { id: 17, title: 'Sharing Our Worlds', reason: 'Sending each other pictures of our meals and daily views makes me feel like I am right there with you.' },
  { id: 18, title: 'Forgiving Heart', reason: 'You handle the challenges of distance and miscommunications with gentle patience, understanding, and love.' },
  { id: 19, title: 'Constant Encouragement', reason: 'Even from afar, you are my biggest cheerleader in every single accomplishment.' },
  { id: 20, title: 'Anticipating Our First Hug', reason: 'Just dreaming about the exact moment I finally get to hold you in my arms keeps me going every single day.' },
  { id: 21, title: 'Making Me a Better Person', reason: 'Loving you across the distance inspires me every day to grow kinder, stronger, and more patient.' },
  { id: 22, title: 'Your Texts', reason: 'The way you type, your emojis, and your random life updates make you the cutest human alive.' },
  { id: 23, title: 'Shared Dreams', reason: 'Planning the day we finally meet and building our future roadmap is the most exciting journey of my life.' },
  { id: 24, title: 'Our Watch Sessions', reason: 'Whether we are playing a game together or just hanging out online, you make every second incredibly fun.' },
  { id: 25, title: 'Unforgettable Digital Memories', reason: 'Every screenshot, saved snap, and hours-long call log with you is a cherished page from our unique fairytale.' },
  { id: 26, title: 'Your Thoughtful Surprises', reason: 'You remember tiny things I mentioned months ago and send the sweetest pictures when I least expect it.' },
  { id: 27, title: 'Comfortable Place', reason: 'We are each other\'s comfortable place and always heal each others hours of pain in just minutes by helping.' },
  { id: 28, title: 'Your Playful Energy', reason: 'You send me the funniest reels and bring out my silly, uninhibited inner child without any judgment.' },
  { id: 29, title: 'My Safe Space', reason: 'Whenever I hear your voice or see your name on my screen, the entire world feels peaceful and safe.' },
  { id: 30, title: 'Worth Every Mile', reason: 'Because I would cross any distance and wait however long it takes, just to spend the rest of my life with you.' }
];

export const SONGS_PLAYLIST: SongTrack[] = [
  {
    id: 's1',
    title: 'Chand Mera Dil',
    artist: 'Amitabh Bhattacharya',
    albumArt: albumImg,
    duration: '3:15',
    genre: 'Modern Bollywood',
    note: 'A beautiful new take on a golden classic, just as our love keeps feeling brand new every single day.',
    synthMelody: 'romantic',
    audioSrc: '/audio/Chand Mera Dil.mp3'
  },
  {
    id: 's2',
    title: 'Tum Hi Ho',
    artist: 'Arijit Singh',
    albumArt: heroImg,
    duration: '4:22',
    genre: 'Bollywood Romantic',
    note: 'Because you are my everything, my peace, and my home.',
    synthMelody: 'serenade',
    audioSrc: '/audio/Tum Hi Ho Aashiqui 2.mp3'
  },
  {
    id: 's3',
    title: 'Barbaad',
    artist: 'Jubin Nautiyal',
    albumArt: cozyImg,
    duration: '3:50',
    genre: 'Modern Bollywood',
    note: 'Lost in your love, in the best way possible. I would happily lose myself in you every single day.',
    synthMelody: 'waltz',
    audioSrc: '/audio/Barbaad.mp3'
  },
  {
    id: 's4',
    title: 'Kaise Hua',
    artist: 'Vishal Mishra',
    albumArt: dreamImg,
    duration: '3:54',
    genre: 'Soulful Acoustic',
    note: 'I still wonder how I got so lucky to find someone as incredibly amazing as you.',
    synthMelody: 'starlight',
    audioSrc: '/audio/Kaise Hua.mp3'
  }
];

export const RELATIONSHIP_MILESTONES: Milestone[] = [
  {
    id: 'ms1',
    date: 'December 20, 2025',
    title: 'The Spark',
    description: 'Our very first Chat.First Approach From Yur end, and thus we had started our conversations.',
    icon: 'Sparkles',
    highlight: 'First Text'
  },
  {
    id: 'ms2',
    date: 'January 13, 2026',
    title: 'First "I Love You"',
    description: 'Under the Pressure Of Choices, the words slipped out so naturally because it was undeniable.',
    icon: 'Heart',
    highlight: 'Three Words, Eight Letters'
  },
  {
    id: 'ms3',
    date: 'June 04, 2026',
    title: 'The Break-Up',
    description: 'Our first Grudge that left us broken.Although that was my fault,And made u promise to never to that again, and give you endless laughter.',
    icon: 'Broken Heart',
    highlight: 'First Grudge'
  },
  {
    id: 'ms4',
    date: 'July 13, 2026',
    title: '0.5 Year Milestone',
    description: '182 days of smiles, growth,online hugs, and endless support. Toasting to our strong foundation.',
    icon: 'Award',
    highlight: '182 Days of Love'
  },
  {
    id: 'ms5',
    date: 'National Girlfriend\'s Day Today',
    title: 'Celebrating You Today',
    description: 'Today is dedicated entirely to honoring the extraordinary woman who brightens every single day.',
    icon: 'Crown',
    highlight: 'Happy Girlfriend\'s Day!'
  }
];

export const FUTURE_DREAMS: FutureDream[] = [
  {
    id: 'fd1',
    title: 'First International Trip',
    subtitle: 'Paris, Switzerland & Mauritius',
    description: 'Deep Kissing On Eiffel Tower,Having Snow Ball Fight in Mountains And Fun Together At Beach.',
    imageUrl: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1000&auto=format&fit=crop',
    targetYear: '2030',
    icon: 'Plane'
  },
  {
    id: 'fd2',
    title: 'Our Sanctuary Home',
    subtitle: 'A Cozy Home build with warm hugs and sweet memories together.',
    description: 'Designing a warm place to rest in the arms of partners where everthing is shared between thm with love,passion and agony.',
    imageUrl: dreamImg,
    targetYear: '2031',
    icon: 'Home'
  },
  {
    id: 'fd3',
    title: 'The Dream Wedding',
    subtitle: 'Surrounded by Fairy Lights & Flowers',
    description: 'Exchanging promises surrounded by our favorite people, white roses, live string quartets, and endless dancing.',
    imageUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1000&auto=format&fit=crop',
    targetYear: 'Forever Next',
    icon: 'Ring'
  },
 {
    id: 'fd4',
    title: 'Growing Our Family',
    subtitle: 'A Boy and a Girl',
    description: 'Dreaming of the day we build our family together, welcoming a beautiful boy and a sweet little girl into the world three years apart. I cannot wait to fill our home with endless laughter, tiny footsteps, and love.',
    imageUrl: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?q=80&w=1000&auto=format&fit=crop',
    targetYear: 'Our Future',
    icon: 'Home'
  },
  {
    id: 'fd5',
    title: 'Growing Old Together',
    subtitle: 'Rocking Chairs & Decades of Stories',
    description: 'Holding hands at 80 years old on our porch, looking at our photo albums and smiling at a lifetime of beautiful love.',
    imageUrl: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=1000&auto=format&fit=crop',
    targetYear: 'Infinity',
    icon: 'Infinity'
  }
];

export const LOVE_LETTER_CONTENT = {
  greeting: 'My Dearest Love,',
  paragraphs: [
    'Happy Girlfriend\'s Day! Today is a celebration of you—the incredible, beautiful, kind-hearted soul who brought color, warmth, and magic into my life.',
    'Before you came along, I never realized how much happiness a single person could bring into a room simply by walking in. Your smile is my daily dose of sunshine, your voice is my peace, and your arms are my safe haven.',
    'Thank you for every laugh we share, every quiet moment, every embrace when things get tough, and every adventure we take. Loving you is the easiest, most natural thing I have ever done.',
    'I promise to love you fiercely, stand by you through every storm, celebrate every win with you, and make you feel cherished today, tomorrow, and every day for the rest of our lives.',
    'You are my soulmate, my best friend, and my entire world.'
  ],
  closing: 'Forever & Always Yours,',
  signature: '❤️ Your Biggest Fan & Partner'
};

export const SURPRISE_COUPONS: LoveCoupon[] = [
  {
    id: 'c1',
    title: '1x Breakfast In Bed 🥞',
    description: 'Redeemable anytime for fresh pancakes, berries, and hot coffee served right to bed.',
    code: 'LOVE-BREAKFAST-2026',
    icon: 'Coffee'
  },
  {
    id: 'c2',
    title: '1x Late Night Ice Cream Run 🍦',
    description: 'Valid for a midnight drive to get your absolute favorite dessert with double toppings.',
    code: 'SWEET-TOOTH-PASS',
    icon: 'IceCream'
  },
  {
    id: 'c3',
    title: 'Unlimited Hugs & Cuddles 🤗',
    description: 'No expiration date! Valid for instant long warm embraces whenever requested.',
    code: 'WARM-HUG-EVERLASTING',
    icon: 'HeartHandshake'
  },
  {
    id: 'c4',
    title: '1x Master Foot & Back Massage 💆‍♀️',
    description: '30 minutes of total relaxation with soothing oils, candle light, and peaceful music.',
    code: 'SPA-DELUXE-DAY',
    icon: 'Sparkles'
  },
  {
    id: 'c5',
    title: 'Winner Of Next Argument 🏆',
    description: 'Instant victory token! Redeem to instantly win any friendly debate without discussion.',
    code: 'VICTORY-PASS-GOLD',
    icon: 'Crown'
  },
  {
    id: 'c6',
    title: 'Surprise Movie & Date Night 🍿',
    description: 'You pick the movie, I provide the snacks, blankets, and full undivided attention.',
    code: 'CINEMA-VIP-DATE',
    icon: 'Film'
  }
];

export const ROMANTIC_QUOTES = [
  "In all the world, there is no heart for me like yours. In all the world, there is no love for you like mine. — Maya Angelou",
  "Whatever our souls are made of, yours and mine are the same. — Emily Brontë",
  "I saw that you were perfect, and so I loved you. Then I saw that you were not perfect and I loved you even more. — Angelita Lim",
  "If I had a flower for every time I thought of you... I could walk through my garden forever. — Alfred Tennyson",
  "To love and be loved is to feel the sun from both sides. — David Viscott"
];
