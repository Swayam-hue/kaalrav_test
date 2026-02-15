
import os
from PIL import Image
import numpy as np

GALLERY_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "assets", "gallery")

def get_brightness(filepath):
    try:
        with Image.open(filepath) as img:
            # Resize for speed
            img.thumbnail((100, 100))
            # Convert to grayscale
            gray = img.convert('L')
            # Calculate average pixel brightness
            stat = np.array(gray).mean()
            return stat
    except:
        return -1

def find_dark_images():
    files = [f for f in os.listdir(GALLERY_DIR) if f.lower().endswith(('.jpg', '.jpeg', '.png')) and "_original" not in f]
    
    results = []
    for f in files:
        path = os.path.join(GALLERY_DIR, f)
        brightness = get_brightness(path)
        try:
            with Image.open(path) as img:
                w, h = img.size
                ratio = w / h
                results.append((f, brightness, w, h, ratio))
        except:
            pass
    
    # Sort by brightness
    results.sort(key=lambda x: x[1])
    
    for f, b, w, h, r in results:
        orientation = "Portrait" if w < h else "Landscape"
        print(f"{f}: B={b:.2f}, {w}x{h} ({r:.2f}) {orientation}")

if __name__ == "__main__":
    find_dark_images()
