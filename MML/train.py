import torch
import torch.nn as nn
import torch.optim as optim
import torch.nn.functional as F
from torchvision import datasets, transforms, models
from torch.utils.data import DataLoader
import os

# =========================
# CONFIG
# =========================
DATA_DIR = "swamps"        # folder with 10 subfolders
IMG_SIZE = (224, 224)      # MobileNet input size
BATCH_SIZE = 8
EPOCHS = 10
EMBEDDING_DIM = 128
OUTPUT_ONNX_PATH = "output/embedding_model.onnx"

# Check for GPU (CUDA or MPS for Mac) or CPU
device = torch.device("cuda" if torch.cuda.is_available() else "mps" if torch.backends.mps.is_available() else "cpu")
print(f"🚀 Using device: {device}")

# =========================
# DATASET & TRANSFORM
# =========================
# PyTorch requires explicit normalization for pretrained models
data_transforms = transforms.Compose([
    transforms.Resize(IMG_SIZE),
    transforms.CenterCrop(IMG_SIZE), # Ensures exactly 224x224
    transforms.ToTensor(),
    # Standard ImageNet normalization (Mean/Std)
    transforms.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225])
])

if not os.path.exists(DATA_DIR):
    print(f"❌ Error: Directory '{DATA_DIR}' not found.")
    exit()

dataset = datasets.ImageFolder(root=DATA_DIR, transform=data_transforms)
dataloader = DataLoader(dataset, batch_size=BATCH_SIZE, shuffle=True)

class_names = dataset.classes
NUM_CLASSES = len(class_names)

print("Found classes:")
for i, name in enumerate(class_names):
    print(f"{i}: {name}")

# =========================
# DEFINE MODEL ARCHITECTURE
# =========================
class EmbeddingModel(nn.Module):
    def __init__(self, embedding_dim=128):
        super(EmbeddingModel, self).__init__()
        
        # Load Pretrained MobileNetV3 Small
        weights = models.MobileNet_V3_Small_Weights.DEFAULT
        self.backbone = models.mobilenet_v3_small(weights=weights)
        
        # Freeze the backbone (Trainable = False)
        for param in self.backbone.parameters():
            param.requires_grad = False
            
        # MobileNetV3 Small structure in PyTorch:
        # features -> avgpool -> classifier. 
        # We keep features + avgpool, discard classifier.
        # The output of avgpool in MobileNetV3-Small is 576 channels.
        
        self.features = self.backbone.features
        self.avgpool = self.backbone.avgpool
        self.flatten = nn.Flatten()
        
        # The embedding layer
        self.embedding_dense = nn.Linear(576, embedding_dim)

    def forward(self, x):
        x = self.features(x)
        x = self.avgpool(x)
        x = self.flatten(x)
        x = self.embedding_dense(x)
        
        # ✅ SAFE NORMALIZATION (Equivalent to tf.keras.layers.UnitNormalization)
        # L2 Normalize along dim 1
        x = F.normalize(x, p=2, dim=1)
        return x

# Wrapper for Training (Adds the classification head)
class TrainerModel(nn.Module):
    def __init__(self, embedding_model, num_classes):
        super(TrainerModel, self).__init__()
        self.embedding_model = embedding_model
        # Linear layer mapping embedding -> classes
        self.classifier = nn.Linear(EMBEDDING_DIM, num_classes)
    
    def forward(self, x):
        emb = self.embedding_model(x)
        # Note: No Softmax here! PyTorch CrossEntropyLoss expects raw logits.
        return self.classifier(emb)

# Initialize Models
embedding_net = EmbeddingModel(EMBEDDING_DIM).to(device)
full_model = TrainerModel(embedding_net, NUM_CLASSES).to(device)

# =========================
# TRAINING SETUP
# =========================
optimizer = optim.Adam(full_model.parameters(), lr=1e-3)
criterion = nn.CrossEntropyLoss()

print("\nStarting training...")

# =========================
# TRAIN LOOP
# =========================
full_model.train() # Set to training mode

for epoch in range(EPOCHS):
    running_loss = 0.0
    correct = 0
    total = 0
    
    for images, labels in dataloader:
        images, labels = images.to(device), labels.to(device)
        
        # Zero gradients
        optimizer.zero_grad()
        
        # Forward pass
        outputs = full_model(images)
        loss = criterion(outputs, labels)
        
        # Backward pass and optimize
        loss.backward()
        optimizer.step()
        
        # Stats
        running_loss += loss.item()
        _, predicted = torch.max(outputs.data, 1)
        total += labels.size(0)
        correct += (predicted == labels).sum().item()
        
    epoch_acc = 100 * correct / total
    print(f"Epoch [{epoch+1}/{EPOCHS}], Loss: {running_loss/len(dataloader):.4f}, Accuracy: {epoch_acc:.2f}%")

# =========================
# EXPORT TO ONNX
# =========================
print("\n💾 Exporting to ONNX...")
os.makedirs("output", exist_ok=True)

# 1. Switch to evaluation mode (IMPORTANT for BatchNorm/Dropout)
embedding_net.eval()

# 2. Create a dummy input tensor (Batch Size 1, 3 Channels, 224, 224)
dummy_input = torch.randn(1, 3, 224, 224).to(device)

# 3. Export
torch.onnx.export(
    embedding_net,
    dummy_input,
    OUTPUT_ONNX_PATH,
    export_params=True,
    opset_version=13,
    do_constant_folding=True,
    input_names=["input"],
    output_names=["embedding"],
    dynamic_axes={
        "input": {0: "batch_size"},
        "embedding": {0: "batch_size"},
    },
    external_data=False,          # ⭐ IMPORTANT
)

print(f"✅ Training complete!")
print(f"✅ ONNX model saved to: {OUTPUT_ONNX_PATH}")