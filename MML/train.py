import json
import numpy as np
from pathlib import Path
from PIL import Image

import onnxruntime as ort
from torchvision import transforms

# =========================
# PROJECT ROOT (PORTABLE)
# =========================
PROJECT_ROOT = Path(__file__).resolve().parents[1]

TF_DIR = PROJECT_ROOT / "src" / "tensorflow"
MODEL_PATH = TF_DIR / "embedding_model.onnx"
EMBEDDINGS_PATH = TF_DIR / "embeddings.json"

# =========================
# CONFIG
# =========================
IMG_SIZE = (224, 224)

# =========================
# LOAD MODEL
# =========================
print("🔌 Loading ONNX model...")
session = ort.InferenceSession(
    MODEL_PATH.as_posix(),
    providers=["CPUExecutionProvider"]
)

input_name = session.get_inputs()[0].name
output_name = session.get_outputs()[0].name

# =========================
# PREPROCESS (same as training)
# =========================
transform = transforms.Compose([
    transforms.Resize(IMG_SIZE),
    transforms.CenterCrop(IMG_SIZE),
    transforms.ToTensor(),
    transforms.Normalize(
        mean=[0.485, 0.456, 0.406],
        std=[0.229, 0.224, 0.225],
    )
])

# =========================
# IMAGE → EMBEDDING
# =========================
def embed_image(image_path: Path) -> np.ndarray:
    img = Image.open(image_path).convert("RGB")
    img = transform(img).unsqueeze(0).numpy()  # (1,3,224,224)
    emb = session.run([output_name], {input_name: img})[0][0]
    return emb / np.linalg.norm(emb)  # L2 normalize

# =========================
# COSINE SIMILARITY
# =========================
def cosine_similarity(a: np.ndarray, b: np.ndarray) -> float:
    return float(np.dot(a, b))

# =========================
# IMAGE ↔ IMAGE COMPARISON
# =========================
def compare_images(img1: Path, img2: Path):
    emb1 = embed_image(img1)
    emb2 = embed_image(img2)

    similarity = cosine_similarity(emb1, emb2)

    print("\n🧪 Image similarity")
    print(f"Image 1: {img1.name}")
    print(f"Image 2: {img2.name}")
    print(f"Cosine similarity: {similarity:.4f}")

    return similarity

# =========================
# RUN
# =========================
if __name__ == "__main__":

    # CHANGE THESE
    IMAGE_A = PROJECT_ROOT / "MML" / "swamps" / "chanterelle" / "1.png"
    IMAGE_B = PROJECT_ROOT / "MML" / "swamps" / "chanterelle" / "0.png"

    if not IMAGE_A.exists():
        raise FileNotFoundError(f"❌ Image not found: {IMAGE_A}")

    if not IMAGE_B.exists():
        raise FileNotFoundError(f"❌ Image not found: {IMAGE_B}")

    sim = compare_images(IMAGE_A, IMAGE_B)

    # Optional interpretation
    if sim > 0.85:
        print("✅ Very similar")
    elif sim > 0.7:
        print("🟡 Somewhat similar")
    else:
        print("❌ Not similar")
