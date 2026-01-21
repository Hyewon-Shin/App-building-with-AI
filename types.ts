
export enum ArtStyle {
  REALISTIC = 'Realistic Photo',
  ANIME = 'Anime Style',
  CINEMATIC = 'Cinematic Movie Shot',
  PIXAR = '3D Animation Style',
  SKETCH = 'Romantic Pencil Sketch',
  OIL_PAINTING = 'Classic Oil Painting'
}

export interface CoupleData {
  person1: string;
  person2: string;
  style: ArtStyle;
}

export interface GenerationResult {
  imageUrl: string;
  prompt: string;
}
