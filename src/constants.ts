import { Track } from "./types";

export const DUMMY_TRACKS: Track[] = [
  {
    id: "1",
    title: "Anti-Hero",
    artist: "Taylor Swift",
    coverUrl: "https://picsum.photos/seed/swift1/400/400",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  },
  {
    id: "2",
    title: "Blank Space",
    artist: "Taylor Swift",
    coverUrl: "https://picsum.photos/seed/swift2/400/400",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  },
  {
    id: "3",
    title: "Cruel Summer",
    artist: "Taylor Swift",
    coverUrl: "https://picsum.photos/seed/swift3/400/400",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
  },
  {
    id: "4",
    title: "Shake It Off",
    artist: "Taylor Swift",
    coverUrl: "https://picsum.photos/seed/swift4/400/400",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
  },
  {
    id: "5",
    title: "Style",
    artist: "Taylor Swift",
    coverUrl: "https://picsum.photos/seed/swift5/400/400",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"
  },
  {
    id: "6",
    title: "Karma",
    artist: "Taylor Swift",
    coverUrl: "https://picsum.photos/seed/swift6/400/400",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3"
  }
];

export const GRID_SIZE = 20;
export const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 }
];
export const INITIAL_DIRECTION = "UP";
export const GAME_SPEED = 100;
