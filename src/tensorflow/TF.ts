import * as tf from '@tensorflow/tfjs-core';
import '@tensorflow/tfjs-backend-cpu';
import * as tflite from '@tensorflow/tfjs-tflite/dist/tf-tflite.fesm.js';
import modelUrl from './embedding_model.tflite?url';

await tf.setBackend('cpu');
await tf.ready();

// Point TFLite WASM loader to local artifacts for offline use.
tflite.setWasmPath('/tflite-wasm/');

// Load TFLite model
const model = await tflite.loadTFLiteModel(modelUrl);

  // Convert an HTML image to tensor
export function imageToTensor(imageElement: HTMLImageElement) {
  return tf.tidy(() => {
    // 1. Läs in bild [H, W, 3] (int32)
    let tensor = tf.browser.fromPixels(imageElement);

    // 2. Resize kortsida till 256 (bevara aspekt), sedan center-crop 224x224
    const [h, w] = tensor.shape;
    const scale = 256 / Math.min(h, w);
    const newH = Math.round(h * scale);
    const newW = Math.round(w * scale);
    tensor = tf.image.resizeBilinear(tensor, [newH, newW]);

    const offsetY = Math.floor((newH - 224) / 2);
    const offsetX = Math.floor((newW - 224) / 2);
    tensor = tf.slice(tensor, [offsetY, offsetX, 0], [224, 224, 3]);

    // 3. Normalisera 0-1 (Dela med 255)
    tensor = tf.div(tensor, 255.0);

    // 4. Matcha PyTorch transforms.Normalize(mean, std)
    const mean = tf.tensor1d([0.485, 0.456, 0.406]);
    const std = tf.tensor1d([0.229, 0.224, 0.225]);
    tensor = tf.sub(tensor, mean);
    tensor = tf.div(tensor, std);

    // 5. Lägg till batch-dimension [1, 224, 224, 3]
    tensor = tf.expandDims(tensor, 0); 

    // 6. TFLite-modellen förväntar sig NCHW: [1, 3, 224, 224]
    tensor = tf.transpose(tensor, [0, 3, 1, 2]);

    return tensor;
  });
}

// Compute Euclidean distance
export function euclideanDistance(a: number[], b: number[]) {
  const len = Math.min(a.length, b.length);
  let sum = 0;
  for (let i = 0; i < len; i++) {
    const av = a[i];
    const bv = b[i];
    if (!Number.isFinite(av) || !Number.isFinite(bv)) continue;
    const diff = av - bv;
    sum += diff * diff;
  }
  return Math.sqrt(sum);
}

// Run model on image and get nearest matches
export async function imageToEmbedding(imageElement: HTMLImageElement) {
  const tensor = imageToTensor(imageElement);
  const outputTensor = model.predict(tensor) as tf.Tensor; // TFLite output
  const embedding = Array.from(await outputTensor.data()); // convert to JS array
  tensor.dispose();
  outputTensor.dispose();
  return embedding;
}
