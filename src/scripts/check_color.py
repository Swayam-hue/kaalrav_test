
from PIL import Image
import os
import numpy as np

def get_dominant_color(filename):
    gallery_dir = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "assets", "gallery")
    path = os.path.join(gallery_dir, filename)
    try:
        with Image.open(path) as img:
            img.thumbnail((50, 50))
            # Get center crop to avoid black borders if any
            w, h = img.size
            img = img.crop((w//4, h//4, 3*w//4, 3*h//4))
            
            pixels = np.array(img).reshape(-1, 3)
            mean_color = pixels.mean(axis=0)
            return mean_color # RGB
    except:
        return None

print("img3 (177A0699):", get_dominant_color("177A0699.JPG"))
print("img8 (177A1903):", get_dominant_color("177A1903.JPG"))
