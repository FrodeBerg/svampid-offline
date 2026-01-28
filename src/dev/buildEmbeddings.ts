import { imageToEmbedding } from "@/tensorflow/TF";

type EmbeddingMap = Record<string, number[]>;

const IMAGE_GLOB = import.meta.glob("/MML/swamps/**/*.{png,jpg,jpeg}", {
  as: "url",
  eager: true
}) as Record<string, string>;

function l2Normalize(vec: number[]) {
  let sum = 0;
  for (let i = 0; i < vec.length; i++) {
    const v = vec[i];
    if (!Number.isFinite(v)) continue;
    sum += v * v;
  }
  const norm = Math.sqrt(sum) || 1;
  return vec.map((v) => (Number.isFinite(v) ? v / norm : 0));
}

function average(vectors: number[][]) {
  const out = new Array(vectors[0]?.length ?? 0).fill(0);
  for (const v of vectors) {
    for (let i = 0; i < out.length; i++) out[i] += v[i] ?? 0;
  }
  const denom = vectors.length || 1;
  for (let i = 0; i < out.length; i++) out[i] /= denom;
  return out;
}

async function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = url;
  });
}

async function embedFromUrl(url: string) {
  const img = await loadImage(url);
  return await imageToEmbedding(img);
}

function classNameFromPath(path: string) {
  const parts = path.split("/").filter(Boolean);
  const swampsIndex = parts.lastIndexOf("swamps");
  return swampsIndex >= 0 ? parts[swampsIndex + 1] : "unknown";
}

async function buildEmbeddings(imagesPerClass = 3) {
  const byClass: Record<string, string[]> = {};
  for (const path of Object.keys(IMAGE_GLOB)) {
    const className = classNameFromPath(path);
    if (!byClass[className]) byClass[className] = [];
    byClass[className].push(path);
  }

  const embeddings: EmbeddingMap = {};
  for (const className of Object.keys(byClass).sort()) {
    const paths = byClass[className].slice(0, imagesPerClass);
    const vectors: number[][] = [];
    for (const path of paths) {
      const url = IMAGE_GLOB[path];
      const emb = await embedFromUrl(url);
      vectors.push(emb);
      await new Promise((r) => setTimeout(r, 0));
    }
    if (vectors.length === 0) continue;
    const mean = l2Normalize(average(vectors));
    embeddings[className] = mean.map((v) => Math.round(v * 10000) / 10000);
  }

  const blob = new Blob([JSON.stringify(embeddings)], {
    type: "application/json"
  });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "embeddings.json";
  link.click();
  URL.revokeObjectURL(link.href);

  console.log("[embeddings] saved", Object.keys(embeddings).length);
  return embeddings;
}

// Dev-only helper: call `window.buildEmbeddings()` in console.
(window as any).buildEmbeddings = buildEmbeddings;
console.log("[dev] buildEmbeddings() ready");
