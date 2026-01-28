import numpy as np
from pathlib import Path
from PIL import Image
import onnxruntime as ort
from torchvision import transforms

# =========================
# PROJECT ROOT
# =========================
PROJECT_ROOT = Path(__file__).resolve().parents[1]
MODEL_PATH = PROJECT_ROOT / "src" / "tensorflow" / "embedding_model.onnx"

# =========================
# LOAD MODEL
# =========================
session = ort.InferenceSession(
    MODEL_PATH.as_posix(),
    providers=["CPUExecutionProvider"]
)

input_name = session.get_inputs()[0].name
output_name = session.get_outputs()[0].name

# =========================
# PREPROCESS
# =========================
transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.CenterCrop((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize(
        mean=[0.485, 0.456, 0.406],
        std=[0.229, 0.224, 0.225],
    ),
])

# =========================
# EMBEDDING
# =========================
def embed(path: Path) -> np.ndarray:
    img = Image.open(path).convert("RGB")
    x = transform(img).unsqueeze(0).numpy()
    emb = session.run([output_name], {input_name: x})[0][0]
    return emb / np.linalg.norm(emb)

def cosine(a, b):
    return float(np.dot(a, b))

# =========================
# RUN
# =========================
if __name__ == "__main__":
    IMG_A = PROJECT_ROOT / "MML" / "swamps" / "chanterelle" / "1.png"
    IMG_B = PROJECT_ROOT / "MML" / "swamps" / "chanterelle" / "0.png"

    e1 = embed(IMG_A)
    e2 = embed(IMG_B)

    sim = cosine(e1, e2)

    print(f"\nImage A: {IMG_A.name}")
    print(f"Image B: {IMG_B.name}")
    print(f"Cosine similarity: {sim:.4f}")

    if sim > 0.85:
        print("✅ Very similar")
    elif sim > 0.7:
        print("🟡 Somewhat similar")
    else:
        print("❌ Not similar")
