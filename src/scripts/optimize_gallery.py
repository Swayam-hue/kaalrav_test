
import os
from PIL import Image

GALLERY_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "assets", "gallery")
MAX_SIZE = (1920, 1920)
QUALITY = 85

def optimize_images():
    if not os.path.exists(GALLERY_DIR):
        print(f"Directory not found: {GALLERY_DIR}")
        return

    files = [f for f in os.listdir(GALLERY_DIR) if f.lower().endswith(('.jpg', '.jpeg', '.png'))]
    
    for filename in files:
        if "_original" in filename or "optimized" in filename:
            continue
            
        filepath = os.path.join(GALLERY_DIR, filename)
        
        try:
            with Image.open(filepath) as img:
                # Check file size
                file_size_mb = os.path.getsize(filepath) / (1024 * 1024)
                
                # If image is small enough, skip
                if file_size_mb < 0.8 and max(img.size) <= 1920:
                    print(f"Skipping {filename} (already optimized or small)")
                    continue

                print(f"Optimizing {filename} ({file_size_mb:.2f} MB)...")
                
                # Create backup
                original_path = os.path.join(GALLERY_DIR, f"{os.path.splitext(filename)[0]}_original{os.path.splitext(filename)[1]}")
                if not os.path.exists(original_path):
                    # Rename current file to original
                    img.close() # Close file handle before rename
                    os.rename(filepath, original_path)
                    
                    # Re-open original to process
                    with Image.open(original_path) as src_img:
                        # Resize
                        src_img.thumbnail(MAX_SIZE, Image.Resampling.LANCZOS)
                        
                        # Save optimized version to original filename
                        src_img.save(filepath, quality=QUALITY, optimize=True)
                        
                    print(f"Saved optimized {filename}")
                else:
                    print(f"Original backup already exists for {filename}, skipping rename to avoid overwrite.")

        except Exception as e:
            print(f"Error processing {filename}: {e}")

if __name__ == "__main__":
    optimize_images()
