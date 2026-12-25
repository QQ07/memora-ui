export interface MemoryPhoto {
  id: string;
  src: string;
  alt: string;
  date: string;
  location?: string;
  width: number;
  height: number;
  year?: string;
}

export interface JournalEntry {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  photoId: string | null;
  body: string;
}

export interface MemoryAlbum {
  id: string;
  title: string;
  count: number;
  cover: string;
  description: string;
}

export const photos: MemoryPhoto[] = [
  {
    id: "coast",
    src: "/memories/coast.jpg",
    alt: "A quiet path through a green coastal landscape",
    date: "October 18, 2025",
    location: "Big Sur, California",
    width: 1200,
    height: 1500,
    year: "2025",
  },
  {
    id: "market",
    src: "/memories/dinner.jpg",
    alt: "Warmly lit dinner table in a neighborhood restaurant",
    date: "October 12, 2025",
    location: "San Francisco, California",
    width: 1000,
    height: 720,
    year: "2025",
  },
  {
    id: "flowers",
    src: "/memories/flowers.jpg",
    alt: "Wildflowers opening in the afternoon light",
    date: "September 29, 2025",
    location: "Point Reyes, California",
    width: 1000,
    height: 1300,
    year: "2025",
  },
  {
    id: "mountain",
    src: "/memories/mountain.jpg",
    alt: "Golden evening light falling across a mountain valley",
    date: "September 14, 2025",
    location: "Yosemite, California",
    width: 1200,
    height: 840,
    year: "2025",
  },
  {
    id: "coffee",
    src: "/memories/coffee.jpg",
    alt: "A cup of coffee on a small wooden table",
    date: "August 26, 2025",
    location: "Home",
    width: 1000,
    height: 1250,
    year: "2025",
  },
  {
    id: "lake",
    src: "/memories/lake.jpg",
    alt: "A blue alpine lake beneath a wide mountain range",
    date: "July 07, 2025",
    location: "Lake Tahoe, California",
    width: 1200,
    height: 850,
    year: "2025",
  },
  {
    id: "porch",
    src: "/memories/porch.jpg",
    alt: "Sunlit cottage porch surrounded by greenery",
    date: "June 19, 2025",
    location: "Sonoma, California",
    width: 1000,
    height: 1350,
    year: "2025",
  },
  {
    id: "ocean",
    src: "/memories/ocean.jpg",
    alt: "Soft ocean waves rolling toward the shore",
    date: "May 03, 2025",
    location: "Santa Cruz, California",
    width: 1200,
    height: 800,
    year: "2025",
  },
  {
    id: "autumn",
    src: "/memories/autumn.jpg",
    alt: "A winding path beneath red and golden autumn leaves",
    date: "November 14, 2024",
    location: "Golden Gate Park, San Francisco",
    width: 1000,
    height: 1350,
    year: "2024",
  },
];

export const journalEntries: JournalEntry[] = [
  {
    id: "first-light",
    title: "A little more time outside",
    excerpt:
      "We took the long way back from the water and found the kind of quiet that stays with you.",
    date: "October 18, 2025",
    photoId: "coast",
    body: "We took the long way back from the water and found the kind of quiet that stays with you. The wind was gentle, the trail smelled like salt and eucalyptus, and nobody was in a hurry.",
  },
  {
    id: "sunday-table",
    title: "Sunday around the table",
    excerpt:
      "Dinner stretched into the evening. There was too much food, a borrowed recipe, and nowhere else to be.",
    date: "October 12, 2025",
    photoId: "market",
    body: "Dinner stretched into the evening. There was too much food, a borrowed recipe, and nowhere else to be. I want to remember how the room felt after everyone had arrived.",
  },
  {
    id: "field-notes",
    title: "The field behind the house",
    excerpt:
      "The flowers are changing every week. I keep thinking I will come back tomorrow, and then I do.",
    date: "September 29, 2025",
    photoId: "flowers",
    body: "The flowers are changing every week. I keep thinking I will come back tomorrow, and then I do. A small ritual, without meaning to make it one.",
  },
];

export const albums: MemoryAlbum[] = [
  {
    id: "weekends-away",
    title: "Weekends away",
    count: 48,
    cover: photos[5].src,
    description: "Little escapes, long drives, and unfamiliar roads.",
  },
  {
    id: "everyday",
    title: "Everyday, lately",
    count: 126,
    cover: photos[4].src,
    description: "The small things that made an ordinary day.",
  },
  {
    id: "people",
    title: "Around the table",
    count: 32,
    cover: photos[1].src,
    description: "Good food and the people I love most.",
  },
  {
    id: "outside",
    title: "Out in the open",
    count: 57,
    cover: photos[0].src,
    description: "Fresh air, open skies, and time to wander.",
  },
];

export const memoriesOnThisDay: MemoryPhoto[] = [
  {
    ...photos[0],
    id: "coast-on-this-day",
    date: "November 14, 2025",
    alt: "A quiet November walk along the Big Sur coast",
    year: "2025",
  },
  {
    ...photos[8],
    id: "autumn-on-this-day",
    date: "November 14, 2024",
    year: "2024",
  },
];

export const journalOnThisDay: JournalEntry = {
  id: "morning-note-2023",
  title: "The first cold morning",
  excerpt:
    "Coffee by the window, the house still quiet, and a long list that could wait.",
  date: "November 14, 2023",
  photoId: "coffee",
  body: "Coffee by the window, the house still quiet, and a long list that could wait. It felt good to let the morning be its own thing.",
};
