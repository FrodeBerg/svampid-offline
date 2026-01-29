import os
import json
import numpy as np
from pathlib import Path
from PIL import Image
import onnxruntime as ort
from torchvision import transforms

PROJECT_ROOT = Path(__file__).resolve().parents[1]

TF_DIR = PROJECT_ROOT / "src" / "tensorflow"
DATA_DIR = PROJECT_ROOT / "MML" / "swamps"

MODEL_PATH = TF_DIR / "embedding_model.onnx"
EMBEDDINGS_PATH = TF_DIR / "embeddings.json"

TF_DIR.mkdir(parents=True, exist_ok=True)


IMG_SIZE = (224, 224)
IMAGES_PER_CLASS = 3  

print("🔌 Loading ONNX model...")
session = ort.InferenceSession(
    MODEL_PATH.as_posix(),
    providers=["CPUExecutionProvider"]
)

input_name = session.get_inputs()[0].name
output_name = session.get_outputs()[0].name

transform = transforms.Compose([
    transforms.Resize(IMG_SIZE),
    transforms.CenterCrop(IMG_SIZE),
    transforms.ToTensor(),
    transforms.Normalize(
        mean=[0.485, 0.456, 0.406],
        std=[0.229, 0.224, 0.225],
    )
])


def embed_image(path: Path):
    img = Image.open(path).convert("RGB")
    img = transform(img).unsqueeze(0).numpy() 
    emb = session.run([output_name], {input_name: img})[0][0]
    return emb 


print("🧠 Building embeddings...")
embeddings = {}

for class_dir in sorted(DATA_DIR.iterdir()):
    if not class_dir.is_dir():
        continue

    image_files = [
        p for p in class_dir.iterdir()
        if p.suffix.lower() in {".jpg", ".jpeg", ".png"}
    ]

    vectors = []
    for img_path in image_files[:IMAGES_PER_CLASS]:
        vec = embed_image(img_path)
        vectors.append(vec)

    if not vectors:
        continue

    mean_vec = np.mean(vectors, axis=0)
    mean_vec = mean_vec / np.linalg.norm(mean_vec)

    embeddings[class_dir.name] = mean_vec.tolist()

for k in embeddings:
    embeddings[k] = [round(x, 4) for x in embeddings[k]]

with open(EMBEDDINGS_PATH, "w") as f:
    json.dump(embeddings, f, separators=(",", ":"))

print("embeddings.json saved")
print(f"Path: {EMBEDDINGS_PATH}")
print(f"Classes embedded: {len(embeddings)}")
