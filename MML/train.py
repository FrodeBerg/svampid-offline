from pathlib import Path
import torch
import torch.nn as nn
import torch.optim as optim
import torch.nn.functional as F
from torchvision import datasets, transforms, models
from torch.utils.data import DataLoader

# =========================
# PROJECT ROOT
# =========================
PROJECT_ROOT = Path(__file__).resolve().parents[1]

DATA_DIR = PROJECT_ROOT / "MML" / "swamps"
OUTPUT_ONNX_PATH = PROJECT_ROOT / "src" / "tensorflow" / "embedding_model.onnx"
OUTPUT_ONNX_PATH.parent.mkdir(parents=True, exist_ok=True)

# =========================
# CONFIG
# =========================
IMG_SIZE = (224, 224)
BATCH_SIZE = 8
EPOCHS = 10
EMBEDDING_DIM = 128

# =========================
# DEVICE
# =========================
device = torch.device(
    "cuda" if torch.cuda.is_available()
    else "mps" if torch.backends.mps.is_available()
    else "cpu"
)
print(f"🚀 Using device: {device}")

# =========================
# DATA
# =========================
transform = transforms.Compose([
    transforms.Resize(IMG_SIZE),
    transforms.CenterCrop(IMG_SIZE),
    transforms.ToTensor(),
    transforms.Normalize(
        mean=[0.485, 0.456, 0.406],
        std=[0.229, 0.224, 0.225],
    ),
])

dataset = datasets.ImageFolder(DATA_DIR, transform=transform)
dataloader = DataLoader(dataset, batch_size=BATCH_SIZE, shuffle=True)

NUM_CLASSES = len(dataset.classes)

# =========================
# MODELS
# =========================
class EmbeddingModel(nn.Module):
    def __init__(self, dim):
        super().__init__()
        backbone = models.mobilenet_v3_small(
            weights=models.MobileNet_V3_Small_Weights.DEFAULT
        )
        for p in backbone.parameters():
            p.requires_grad = False

        self.features = backbone.features
        self.pool = backbone.avgpool
        self.fc = nn.Linear(576, dim)

    def forward(self, x):
        x = self.features(x)
        x = self.pool(x).flatten(1)
        x = self.fc(x)
        return F.normalize(x, dim=1)


class Trainer(nn.Module):
    def __init__(self, embedder, num_classes):
        super().__init__()
        self.embedder = embedder
        self.head = nn.Linear(EMBEDDING_DIM, num_classes)

    def forward(self, x):
        return self.head(self.embedder(x))


embedder = EmbeddingModel(EMBEDDING_DIM).to(device)
model = Trainer(embedder, NUM_CLASSES).to(device)

optimizer = optim.Adam(model.parameters(), lr=1e-3)
loss_fn = nn.CrossEntropyLoss()

# =========================
# TRAIN
# =========================
model.train()
for epoch in range(EPOCHS):
    total, correct, loss_sum = 0, 0, 0.0

    for x, y in dataloader:
        x, y = x.to(device), y.to(device)

        optimizer.zero_grad()
        out = model(x)
        loss = loss_fn(out, y)
        loss.backward()
        optimizer.step()

        loss_sum += loss.item()
        correct += (out.argmax(1) == y).sum().item()
        total += y.size(0)

    print(
        f"Epoch {epoch+1}/{EPOCHS} | "
        f"Loss {loss_sum/len(dataloader):.4f} | "
        f"Acc {100*correct/total:.2f}%"
    )

# =========================
# EXPORT ONNX
# =========================
embedder.eval()
dummy = torch.randn(1, 3, 224, 224).to(device)

torch.onnx.export(
    embedder,
    dummy,
    OUTPUT_ONNX_PATH.as_posix(),
    input_names=["input"],
    output_names=["embedding"],
    dynamic_axes={"input": {0: "batch"}, "embedding": {0: "batch"}},
    opset_version=13,
    do_constant_folding=True,
    external_data=False,
)

print(f"✅ ONNX saved to {OUTPUT_ONNX_PATH}")
