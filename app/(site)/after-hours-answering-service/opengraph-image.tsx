import { OG_SIZE, solutionOgImage } from '@/components/og/solutionOgImage';
import { SOLUTIONS } from '@/lib/solutions';

export const runtime = 'nodejs';
export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = SOLUTIONS[0].title;

export default function Image() {
  return solutionOgImage(SOLUTIONS[0]);
}
