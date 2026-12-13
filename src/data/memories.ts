export type MemoryCategory = 'then-now' | 'candid' | 'joy';

export interface MemoryPhoto {
  id: string;
  indexLabel: string;
  src: string;
  title: string;
  subtitle: string;
  story: string;
  category: MemoryCategory;
  categoryLabel: string;
  momentTag: string;
  objectPosition: string;
  tiltClass: string;
}

export interface BirthdayLetter {
  id: string;
  number: string;
  prompt: string;
  salutation: string;
  title: string;
  body: string[];
  closing: string;
  postscript: string;
}

export interface LoveReason {
  id: string;
  number: string;
  heading: string;
  note: string;
  photoId: string;
}

export const MEMORY_PHOTOS: MemoryPhoto[] = [
  {
    id: 'seven-year-favorite',
    indexLabel: '01',
    src: '/assets/aistudio/photo_6120413261518803825_y_9e0026e8.jpg',
    title: 'My favorite photo for nearly 7 years',
    subtitle: 'Red tracksuit & the flower bush',
    story:
      'This photo has been sitting in my gallery for almost 7 years now. You standing in front of all those bright flowers in your red tracksuit with the peace sign—it has been my favorite photo of you ever since I started loving you.',
    category: 'then-now',
    categoryLabel: 'Little You & Now',
    momentTag: '7 Years Saved',
    objectPosition: '50% 42%',
    tiltClass: 'md:-rotate-1',
  },
  {
    id: 'golden-hour-pagoda',
    indexLabel: '02',
    src: '/assets/aistudio/Screenshot_2026-12-13_095149_5d55c884.png',
    title: 'Pretty in the afternoon sun',
    subtitle: 'Under the trees in warm sunlight',
    story:
      'You looked back over your shoulder right when the late sun hit your face. You looked so pretty here I always come back to look at it.',
    category: 'joy',
    categoryLabel: 'Favorite Smiles',
    momentTag: 'Outdoors',
    objectPosition: '50% 35%',
    tiltClass: 'md:rotate-1',
  },
  {
    id: 'little-sunshine-beach',
    indexLabel: '03',
    src: '/assets/aistudio/Screenshot_2026-12-13_094532_7a6e2236.png',
    title: 'Little you at the beach',
    subtitle: 'Big smile + bunny ears',
    story:
      'Look at that happy grin on the pebble beach with someone putting bunny ears behind your head. You had the cutest smile even when you were little.',
    category: 'then-now',
    categoryLabel: 'Little You & Now',
    momentTag: 'Kid Photo',
    objectPosition: '50% 42%',
    tiltClass: 'md:-rotate-1',
  },
  {
    id: 'white-dress-beach-ball',
    indexLabel: '04',
    src: '/assets/aistudio/Screenshot_2026-12-13_094510_b853018e.png',
    title: 'Holding your big beach ball',
    subtitle: 'Little white dress & big eyes',
    story:
      'Tiny you hugging that giant beach ball like it was your favorite toy in the world. It makes me smile every time I look at it.',
    category: 'then-now',
    categoryLabel: 'Little You & Now',
    momentTag: 'Kid Photo',
    objectPosition: '50% 30%',
    tiltClass: 'md:rotate-1',
  },
  {
    id: 'signature-peace-smile',
    indexLabel: '05',
    src: '/assets/aistudio/Screenshot_2026-12-13_094952_1517db07.png',
    title: 'My favorite smile',
    subtitle: 'Peace sign & happy eyes',
    story:
      'Even just a quick photo while out shopping, and your smile still makes my whole day way better.',
    category: 'joy',
    categoryLabel: 'Favorite Smiles',
    momentTag: 'Selfie',
    objectPosition: '50% 28%',
    tiltClass: 'md:-rotate-1',
  },
  {
    id: 'cozy-fleece-car',
    indexLabel: '06',
    src: '/assets/aistudio/Screenshot_2026-12-13_094830_7d0441bc.png',
    title: 'Cozy in the backseat',
    subtitle: 'Grey jacket & blue nails',
    story:
      'Sunlight on your hair while you look down at your phone in your soft grey fleece. I really love calm little car rides like this with you.',
    category: 'candid',
    categoryLabel: 'Cute & Cozy',
    momentTag: 'Car Ride',
    objectPosition: '50% 25%',
    tiltClass: 'md:rotate-1',
  },
  {
    id: 'visor-mirror-frame',
    indexLabel: '07',
    src: '/assets/aistudio/Screenshot_2026-12-13_094713_1310c86d.png',
    title: 'Car mirror selfie',
    subtitle: 'Caught in the little mirror',
    story:
      'Just you taking a quick photo in the car sun-visor mirror, and somehow it still looks super cute.',
    category: 'candid',
    categoryLabel: 'Cute & Cozy',
    momentTag: 'Mirror',
    objectPosition: '50% 35%',
    tiltClass: 'md:-rotate-1',
  },
  {
    id: 'garden-pink-glasses',
    indexLabel: '08',
    src: '/assets/aistudio/Screenshot_2026-12-13_094605_6f4e5977.png',
    title: 'In the garden',
    subtitle: 'Pink glasses & green leaves',
    story:
      'Standing in front of all those green leaves with one tiny pink flower behind you. No makeup tricks or filters, just naturally pretty.',
    category: 'then-now',
    categoryLabel: 'Little You & Now',
    momentTag: 'Outdoors',
    objectPosition: '50% 32%',
    tiltClass: 'md:rotate-1',
  },
  {
    id: 'cute-car-pout',
    indexLabel: '09',
    src: '/assets/aistudio/Screenshot_2026-12-13_095210_31170d39.png',
    title: 'Your cute little pout',
    subtitle: 'Acting grumpy in the car',
    story:
      'Even when you make this pouty face behind your pink glasses, you still look way too cute to take seriously.',
    category: 'candid',
    categoryLabel: 'Cute & Cozy',
    momentTag: 'Playful',
    objectPosition: '50% 30%',
    tiltClass: 'md:-rotate-1',
  },
  {
    id: 'up-close-gentle-eyes',
    indexLabel: '10',
    src: '/assets/aistudio/Screenshot_2026-12-13_094647_75ab92be.png',
    title: 'Up close',
    subtitle: 'Sweet face & soft eyes',
    story:
      'One of my favorite close-ups of you. Just your sweet eyes and soft look that always makes me feel at home.',
    category: 'candid',
    categoryLabel: 'Cute & Cozy',
    momentTag: 'Close-Up',
    objectPosition: '50% 30%',
    tiltClass: 'md:rotate-1',
  },
  {
    id: 'fluffy-puppy-cuddle',
    indexLabel: '11',
    src: '/assets/aistudio/Screenshot_2026-12-13_094802_549cdcde.png',
    title: 'Just like a warm hug',
    subtitle: 'Squishy cheeks & puppy eyes',
    story:
      'Two fluffy puppies squished cheek-to-cheek—because being around you feels just as warm, soft, and comforting as this photo.',
    category: 'joy',
    categoryLabel: 'Favorite Smiles',
    momentTag: 'Cozy Mood',
    objectPosition: '50% 50%',
    tiltClass: 'md:-rotate-1',
  },
];

export const LOVE_REASONS: LoveReason[] = [
  {
    id: 'reason-0',
    number: '01',
    heading: 'Nearly 7 years of keeping your flower photo',
    note: 'I have kept that photo of you in the red tracksuit in my gallery for almost 7 years. Even after all this time, looking at it still gives me the exact same warm feeling.',
    photoId: 'seven-year-favorite',
  },
  {
    id: 'reason-1',
    number: '02',
    heading: 'Your smile makes any boring day good',
    note: 'Even in the middle of a normal store run, one big smile from you instantly puts me in a good mood.',
    photoId: 'signature-peace-smile',
  },
  {
    id: 'reason-2',
    number: '03',
    heading: 'How good you look in your pink glasses',
    note: 'Whether you are looking at your phone in your grey fleece or making a funny face, those clear pink glasses are so cute on you.',
    photoId: 'cozy-fleece-car',
  },
  {
    id: 'reason-3',
    number: '04',
    heading: 'Your funny little car pout',
    note: 'When you pretend to be grumpy and pout like this, it takes about two seconds before I am smiling at you.',
    photoId: 'cute-car-pout',
  },
  {
    id: 'reason-4',
    number: '05',
    heading: 'How pretty you look in the afternoon sun',
    note: 'That photo of you under the green trees with the sun behind you—I could look at it a hundred times and still think, wow.',
    photoId: 'golden-hour-pagoda',
  },
  {
    id: 'reason-5',
    number: '06',
    heading: 'You still have that happy little-kid laugh',
    note: 'Seeing your beach photos from when you were small makes me love you even more. I never want you to lose that bright smile.',
    photoId: 'little-sunshine-beach',
  },
  {
    id: 'reason-6',
    number: '07',
    heading: 'Just sitting next to you feels nice',
    note: 'We do not even have to be doing anything big. A quiet car ride with you already feels like the best part of my day.',
    photoId: 'visor-mirror-frame',
  },
  {
    id: 'reason-7',
    number: '08',
    heading: 'How sweet and warm your heart is',
    note: 'Like those two fluffy puppies cuddled together—you make everyone around you feel loved and safe.',
    photoId: 'fluffy-puppy-cuddle',
  },
];

export const BIRTHDAY_LETTERS: BirthdayLetter[] = [
  {
    id: 'why-special',
    number: '01',
    prompt: 'Open when you want to know how much I love you',
    salutation: 'Hey babe,',
    title: 'Nearly 7 Years & Still My Favorite',
    body: [
      'That photo of you in the red tracksuit in front of the flowers has been in my gallery for nearly 7 years now, and it is still my favorite photo of you since the day I started loving you.',
      'I love every side of you—from back then all the way to today, whether you are smiling in the sun, cozy in your grey jacket, or making your cute grumpy pout in the car.',
    ],
    closing: 'I love you so, so much.',
    postscript: 'P.S. Look at photo #01—still my favorite after all these years.',
  },
  {
    id: 'childhood-echo',
    number: '02',
    prompt: 'Open when you look at your kid photos',
    salutation: 'To little you,',
    title: 'You Grew Up So Sweet',
    body: [
      'Looking at tiny you holding that big beach ball, and grinning on the beach with bunny ears behind your head, honestly makes my heart so soft.',
      'That cute little girl grew into the sweetest, prettiest woman, and I feel so lucky I get to celebrate your birthday with you.',
    ],
    closing: 'Happy Birthday to the best part of my life.',
    postscript: 'P.S. Never stop smiling like that beach photo.',
  },
  {
    id: 'year-ahead',
    number: '03',
    prompt: 'Open for my wish for your new age',
    salutation: 'For your birthday & this whole year,',
    title: 'What I Wish for You',
    body: [
      'This year, I hope you get slow, peaceful mornings, good food, sunny days that make you happy, and lots of reasons to laugh.',
      'Whatever you want to do or dream about this year, I am right here cheering for you and holding your hand through all of it.',
    ],
    closing: 'Here is to a really happy year for us.',
    postscript: 'P.S. Make a big wish when you blow out the candles.',
  },
  {
    id: 'always-keep',
    number: '04',
    prompt: 'Open on a day you feel tired or down',
    salutation: 'Whenever you have a rough day,',
    title: 'Just Remember This',
    body: [
      'Come back and look at these photos whenever a day feels heavy. Remember that you are someone’s favorite thought every morning and favorite smile every night.',
      'And if I am not right next to you, just imagine the biggest, warmest hug like those two fluffy puppies in the last photo.',
    ],
    closing: 'Always on your side, always loving you.',
    postscript: 'P.S. You mean the world to me.',
  },
];
