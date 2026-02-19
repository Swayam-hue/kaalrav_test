from PIL import Image
import os

# ─── CONFIG ───────────────────────────────────────────────────────────────────
INPUT_DIR  = r"D:/kaalrav26/frontend/public/sponsors/"   # folder with source images
OUTPUT_DIR = r"D:/imagekit/assets/sponsors/"  # folder for output .webp files
QUALITY    = 85   # WebP quality (1–100), 85 is a good balance
# ──────────────────────────────────────────────────────────────────────────────

SUPPORTED = {".jpg", ".jpeg", ".png", ".bmp", ".tiff", ".gif"}

def convert_to_webp(input_dir: str, output_dir: str, quality: int = 85):
    os.makedirs(output_dir, exist_ok=True)

    files = [f for f in os.listdir(input_dir) if os.path.splitext(f)[1].lower() in SUPPORTED]

    if not files:
        print("No supported image files found in the input directory.")
        return

    print(f"Found {len(files)} image(s). Converting...\n")

    for filename in files:
        input_path  = os.path.join(input_dir, filename)
        stem        = os.path.splitext(filename)[0]          # filename without extension
        output_path = os.path.join(output_dir, stem + ".webp")

        try:
            with Image.open(input_path) as img:
                img.save(output_path, "WEBP", quality=quality)
            print(f"  [OK]  {filename}  ->  {stem}.webp")
        except Exception as e:
            print(f"  [ERR] {filename}  -- ERROR: {e}")

    print(f"\nDone! WebP files saved to: {output_dir}")


if __name__ == "__main__":
    convert_to_webp(INPUT_DIR, OUTPUT_DIR, QUALITY)
