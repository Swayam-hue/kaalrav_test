
import os
from PIL import Image, ImageOps

GALLERY_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "assets", "gallery")
MAX_SIZE = (1920, 1920)
QUALITY = 85

def fix_orientation():
    if not os.path.exists(GALLERY_DIR):
        print(f"Directory not found: {GALLERY_DIR}")
        return

    # Find all original files
    files = [f for f in os.listdir(GALLERY_DIR) if "_original" in f and f.lower().endswith(('.jpg', '.jpeg', '.png'))]
    
    print(f"Found {len(files)} original files to process...")

    for original_filename in files:
        original_path = os.path.join(GALLERY_DIR, original_filename)
        
        # Determine target filename (remove _original)
        # Handle the case where extension might be .JPG or .jpg or .jpeg
        base_name, ext = os.path.splitext(original_filename)
        # Remove _original suffix
        if base_name.endswith("_original"):
            target_base = base_name[:-9] # len("_original") is 9
        else:
            continue
            
        target_filename = target_base + ext
        target_path = os.path.join(GALLERY_DIR, target_filename)

        print(f"Reprocessing {original_filename} -> {target_filename}...")
        
        try:
            with Image.open(original_path) as img:
                # Apply EXIF orientation
                img = ImageOps.exif_transpose(img)
                
                # Resize
                img.thumbnail(MAX_SIZE, Image.Resampling.LANCZOS)
                
                # Save optimized version
                img.save(target_path, quality=QUALITY, optimize=True)
                
            print(f"Fixed orientation for {target_filename}")

        except Exception as e:
            print(f"Error processing {original_filename}: {e}")

if __name__ == "__main__":
    fix_orientation()
