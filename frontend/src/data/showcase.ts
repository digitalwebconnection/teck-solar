export type ShowcaseMediaType = 'video' | 'image';

export interface ShowcaseItem {
  id: string;
  type: ShowcaseMediaType;
  src: string;
  poster: string;
  alt: string;
  featured: boolean;
  order: number;
  width: number;
  height: number;
}

const BASE_DIR = '/showcase-media';

/**
 * Teck Solar AI Videos & Creatives Showcase
 * Optimized WebP creatives and H.264 faststart MP4 videos with WebP posters.
 */
export const showcaseItems: ShowcaseItem[] = [
  {
    id: 'image-01',
    type: 'image',
    src: `${BASE_DIR}/solar-creative-01.webp`,
    poster: `${BASE_DIR}/solar-creative-01.webp`,
    alt: 'Teck Solar rooftop solar and battery creative 1',
    featured: false,
    order: 1,
    width: 1280,
    height: 1600,
  },
  {
    id: 'video-01',
    type: 'video',
    src: `${BASE_DIR}/solar-video-01.mp4`,
    poster: `${BASE_DIR}/solar-video-01-poster.webp`,
    alt: 'Teck Solar AI video showcase 1',
    featured: true,
    order: 2,
    width: 1080,
    height: 1920,
  },
  {
    id: 'image-02',
    type: 'image',
    src: `${BASE_DIR}/solar-creative-02.webp`,
    poster: `${BASE_DIR}/solar-creative-02.webp`,
    alt: 'Teck Solar rooftop solar and battery creative 2',
    featured: false,
    order: 3,
    width: 1280,
    height: 1600,
  },
  {
    id: 'image-03',
    type: 'image',
    src: `${BASE_DIR}/solar-creative-03.webp`,
    poster: `${BASE_DIR}/solar-creative-03.webp`,
    alt: 'Teck Solar rooftop solar and battery creative 3',
    featured: false,
    order: 4,
    width: 1279,
    height: 1600,
  },
  {
    id: 'video-02',
    type: 'video',
    src: `${BASE_DIR}/solar-video-02.mp4`,
    poster: `${BASE_DIR}/solar-video-02-poster.webp`,
    alt: 'Teck Solar AI video showcase 2',
    featured: false,
    order: 5,
    width: 1080,
    height: 1920,
  },
  {
    id: 'image-04',
    type: 'image',
    src: `${BASE_DIR}/solar-creative-04.webp`,
    poster: `${BASE_DIR}/solar-creative-04.webp`,
    alt: 'Teck Solar rooftop solar and battery creative 4',
    featured: false,
    order: 6,
    width: 1280,
    height: 1600,
  },
  {
    id: 'image-05',
    type: 'image',
    src: `${BASE_DIR}/solar-creative-05.webp`,
    poster: `${BASE_DIR}/solar-creative-05.webp`,
    alt: 'Teck Solar rooftop solar and battery creative 5',
    featured: false,
    order: 7,
    width: 1280,
    height: 1600,
  },
  {
    id: 'video-03',
    type: 'video',
    src: `${BASE_DIR}/solar-video-03.mp4`,
    poster: `${BASE_DIR}/solar-video-03-poster.webp`,
    alt: 'Teck Solar AI video showcase 3',
    featured: false,
    order: 8,
    width: 1080,
    height: 1920,
  },
  {
    id: 'image-06',
    type: 'image',
    src: `${BASE_DIR}/solar-creative-06.webp`,
    poster: `${BASE_DIR}/solar-creative-06.webp`,
    alt: 'Teck Solar rooftop solar and battery creative 6',
    featured: false,
    order: 9,
    width: 1279,
    height: 1600,
  },
  {
    id: 'image-07',
    type: 'image',
    src: `${BASE_DIR}/solar-creative-07.webp`,
    poster: `${BASE_DIR}/solar-creative-07.webp`,
    alt: 'Teck Solar rooftop solar and battery creative 7',
    featured: false,
    order: 10,
    width: 1280,
    height: 1600,
  },
  {
    id: 'video-04',
    type: 'video',
    src: `${BASE_DIR}/solar-video-04.mp4`,
    poster: `${BASE_DIR}/solar-video-04-poster.webp`,
    alt: 'Teck Solar AI video showcase 4',
    featured: false,
    order: 11,
    width: 1080,
    height: 1920,
  },
  {
    id: 'image-08',
    type: 'image',
    src: `${BASE_DIR}/solar-creative-08.webp`,
    poster: `${BASE_DIR}/solar-creative-08.webp`,
    alt: 'Teck Solar rooftop solar and battery creative 8',
    featured: false,
    order: 12,
    width: 1280,
    height: 1600,
  },
  {
    id: 'image-09',
    type: 'image',
    src: `${BASE_DIR}/solar-creative-09.webp`,
    poster: `${BASE_DIR}/solar-creative-09.webp`,
    alt: 'Teck Solar rooftop solar and battery creative 9',
    featured: false,
    order: 13,
    width: 1280,
    height: 1600,
  },
  {
    id: 'image-10',
    type: 'image',
    src: `${BASE_DIR}/solar-creative-10.webp`,
    poster: `${BASE_DIR}/solar-creative-10.webp`,
    alt: 'Teck Solar rooftop solar and battery creative 10',
    featured: false,
    order: 14,
    width: 1280,
    height: 1600,
  },
];
