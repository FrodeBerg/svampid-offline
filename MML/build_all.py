import subprocess
import sys
from pathlib import Path


def run(cmd: list[str]) -> None:
    print("▶", " ".join(cmd))
    subprocess.check_call(cmd)


def main() -> None:
    root = Path(__file__).resolve().parent
    tflite_out = root.parent / "src" / "tensorflow" / "embedding_model.tflite"
    onnx_in = root.parent / "src" / "tensorflow" / "embedding_model.onnx"

    if not onnx_in.exists():
        print(f"Missing ONNX model: {onnx_in}")
        sys.exit(1)

    # 1) Compile with Embedl (requires embedl-hub installed)
    run(
        [
            "embedl-hub",
            "compile",
            "--model",
            str(onnx_in),
            "--device",
            "Samsung Galaxy S24",
            "--size",
            "1,3,224,224",
            "--runtime",
            "tflite",
        ]
    )

    # 2) Ensure model is where the app expects it
    if not tflite_out.exists():
        print(f"Expected TFLite not found: {tflite_out}")
        sys.exit(1)

    # 3) Build embeddings using the TFLite model
    run([sys.executable, str(root / "build_embeddings_tflite.py")])


if __name__ == "__main__":
    main()
