export type ShowcaseMediaType = 'video' | 'image';

export interface ShowcaseItem {
  id: string;
  type: ShowcaseMediaType;
  src: string;
  poster?: string;
  alt: string;
  featured: boolean;
  order: number;
  width: number;
  height: number;
}

const BASE_DIR = '/insta%20and%20ai%20video%20images';

/**
 * Teck Solar AI Videos & Creatives Showcase
 * Interleaved order: image -> video -> image across the bento grid.
 */
export const showcaseItems: ShowcaseItem[] = [
  {
    id: 'image-1',
    type: 'image',
    src: `${BASE_DIR}/WhatsApp%20Image%202026-11-30%20at%202.27.27%20PM.jpeg`,
    alt: 'Teck Solar creative 1',
    featured: false,
    order: 1,
    width: 1280,
    height: 1600,
  },
  {
    id: 'video-1',
    type: 'video',
    src: `${BASE_DIR}/WhatsApp%20Video%202026-11-30%20at%202.27.34%20PM.mp4`,
    alt: 'Teck Solar AI video showcase 1',
    featured: true,
    order: 2,
    width: 1080,
    height: 1920,
  },
  {
    id: 'image-2',
    type: 'image',
    src: `${BASE_DIR}/WhatsApp%20Image%202026-11-30%20at%202.27.29%20PM.jpeg`,
    alt: 'Teck Solar creative 2',
    featured: false,
    order: 3,
    width: 1280,
    height: 1600,
  },
  {
    id: 'image-3',
    type: 'image',
    src: `${BASE_DIR}/WhatsApp%20Image%202026-11-30%20at%202.27.36%20PM.jpeg`,
    alt: 'Teck Solar creative 3',
    featured: false,
    order: 4,
    width: 1279,
    height: 1600,
  },
  {
    id: 'video-2',
    type: 'video',
    src: `${BASE_DIR}/WhatsApp%20Video%202026-11-30%20at%202.27.50%20PM.mp4`,
    alt: 'Teck Solar AI video showcase 2',
    featured: false,
    order: 5,
    width: 1080,
    height: 1920,
  },
  {
    id: 'image-4',
    type: 'image',
    src: `${BASE_DIR}/WhatsApp%20Image%202026-11-30%20at%202.27.51%20PM.jpeg`,
    alt: 'Teck Solar creative 4',
    featured: false,
    order: 6,
    width: 1280,
    height: 1600,
  },
  {
    id: 'image-5',
    type: 'image',
    src: `${BASE_DIR}/WhatsApp%20Image%202026-11-30%20at%202.27.53%20PM.jpeg`,
    alt: 'Teck Solar creative 5',
    featured: false,
    order: 7,
    width: 1280,
    height: 1600,
  },
  {
    id: 'video-3',
    type: 'video',
    src: `${BASE_DIR}/WhatsApp%20Video%202026-11-30%20at%202.27.56%20PM.mp4`,
    alt: 'Teck Solar AI video showcase 3',
    featured: false,
    order: 8,
    width: 1080,
    height: 1920,
  },
  {
    id: 'image-6',
    type: 'image',
    src: `${BASE_DIR}/WhatsApp%20Image%202026-11-30%20at%202.27.56%20PM.jpeg`,
    alt: 'Teck Solar creative 6',
    featured: false,
    order: 9,
    width: 1279,
    height: 1600,
  },
  {
    id: 'image-7',
    type: 'image',
    src: `${BASE_DIR}/WhatsApp%20Image%202026-11-30%20at%202.28.02%20PM.jpeg`,
    alt: 'Teck Solar creative 7',
    featured: false,
    order: 10,
    width: 1280,
    height: 1600,
  },
  {
    id: 'video-4',
    type: 'video',
    src: `${BASE_DIR}/WhatsApp%20Video%202026-11-30%20at%202.28.02%20PM.mp4`,
    alt: 'Teck Solar AI video showcase 4',
    featured: false,
    order: 11,
    width: 1080,
    height: 1920,
  },
  {
    id: 'image-8',
    type: 'image',
    src: `${BASE_DIR}/WhatsApp%20Image%202026-11-30%20at%202.28.10%20PM.jpeg`,
    alt: 'Teck Solar creative 8',
    featured: false,
    order: 12,
    width: 1280,
    height: 1600,
  },
  {
    id: 'image-9',
    type: 'image',
    src: `${BASE_DIR}/WhatsApp%20Image%202026-11-30%20at%202.32.45%20PM.jpeg`,
    alt: 'Teck Solar creative 9',
    featured: false,
    order: 13,
    width: 1280,
    height: 1600,
  },
  {
    id: 'image-10',
    type: 'image',
    src: `${BASE_DIR}/WhatsApp%20Image%202026-11-30%20at%202.32.45%20PM%20(1).jpeg`,
    alt: 'Teck Solar creative 10',
    featured: false,
    order: 14,
    width: 1280,
    height: 1600,
  },
];
