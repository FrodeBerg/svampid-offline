import { Mushroom, mushrooms,  } from '@/data/mushrooms';
import { imageToEmbedding } from '@/tensorflow/TF';

export type AnalysisResult = {
  mushroom: Mushroom;
  similarity: number; 
};

export async function analyzeImage(imageFile: File): Promise<AnalysisResult[]> {
  const imageElement = await loadImageFromFile(imageFile);
  const embedding = await imageToEmbedding(imageElement);
  const selected = findNearestMushrooms(embedding);

  return selected;
}

function findNearestMushrooms(embedding: number[]): AnalysisResult[] {
  const query = normalizeVector(embedding);
  return mushrooms
    .map((mushroom) => ({
      mushroom,
      similarity: cosineSimilarity(query, normalizeVector(mushroom.embedding))
    }))
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, 2);
}

function normalizeVector(vec: number[]) {
  let sum = 0;
  for (let i = 0; i < vec.length; i++) {
    const v = vec[i];
    if (!Number.isFinite(v)) continue;
    sum += v * v;
  }
  const norm = Math.sqrt(sum) || 1;
  return vec.map((v) => (Number.isFinite(v) ? v / norm : 0));
}

function cosineSimilarity(a: number[], b: number[]) {
  const len = Math.min(a.length, b.length);
  let dot = 0;
  for (let i = 0; i < len; i++) {
    dot += a[i] * b[i];
  }
  return dot;
}

async function loadImageFromFile(file: File): Promise<HTMLImageElement> {
  const url = URL.createObjectURL(file);
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = (err) => {
      URL.revokeObjectURL(url);
      reject(err);
    };
    img.src = url;
  });
}

export function isValidImageFile(file: File): boolean {
  const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/heic'];
  return validTypes.includes(file.type);
}

export function createImagePreview(file: File): string {
  return URL.createObjectURL(file);
}

export function revokeImagePreview(url: string): void {
  URL.revokeObjectURL(url);
}
