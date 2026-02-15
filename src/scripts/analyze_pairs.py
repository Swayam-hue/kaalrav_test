
import os
from PIL import Image
import numpy as np

GALLERY_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "assets", "gallery")

pairs = [
    ("177A0699.JPG", "177A0998.JPG"),  # Col 1 (img3, img5)
    ("177A1903.JPG", "177A1917.JPG"),  # Col 2 (img8, img9)
    ("177A2389.JPG", "177A2403.JPG"),  # Col 3 (img12, img13)
]

def analyze(filename):
    path = os.path.join(GALLERY_DIR, filename)
    try:
        with Image.open(path) as img:
            w, h = img.size
            ratio = w / h
            orientation = "Portrait" if w < h else "Landscape"
            
            # Brightness
            thumb = img.copy()
            thumb.thumbnail((100, 100))
            gray = thumb.convert('L')
            brightness = np.array(gray).mean()
            
            return f"{filename}: B={brightness:.1f}, {orientation} ({w}x{h})"
    except:
        return f"{filename}: Error"

for top, bottom in pairs:
    print(f"--- Pair ---")
    print(f"Top:    {analyze(top)}")
    print(f"Bottom: {analyze(bottom)}")
