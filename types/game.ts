export interface GameplayVideoSlot {
  /** YouTube embed URL, itch.io iframe src, or direct path to .mp4 / .webm in /public */
  embedUrl?: string;
  posterImage?: string;
  placeholderTitle?: string;
  placeholderDescription?: string;
  placeholderNote?: string;
}

export interface DevlogSection {
  title: string;
  subtitle?: string;
  content: string[];
  image?: string;
  imageCaption?: string;
  isVideoPlaceholder?: boolean;
  videoPlaceholderDetails?: {
    title: string;
    description: string;
    note?: string;
  };
  keyTakeaways?: string[];
  codeSnippet?: string;
  /** Renders Age of Chess menu preview (from USS + textures) instead of a static image */
  aocTitlePreview?: boolean;
}

export interface GameProject {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  genre: string;
  role: string;
  platform: string;
  year: string;
  description: string;
  primaryFocus: string;
  teamSize: number;
  myContribution: string[];
  tools: string[];
  itchUrl: string;
  githubUrl?: string;
  coverImage: string;
  screenshots: string[];
  highlights: string[];
  devlog: DevlogSection[];
  /** Reserved area under the project title for a hero gameplay video (embed or placeholder). */
  headerGameplayVideo?: GameplayVideoSlot;
}
