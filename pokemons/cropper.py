from PIL import Image
import os

# Folder containing this script
folder = os.path.dirname(os.path.abspath(__file__))

for filename in os.listdir(folder):
    if filename.lower().endswith(".png"):
        filepath = os.path.join(folder, filename)

        try:
            img = Image.open(filepath).convert("RGBA")

            # Find the bounding box of all non-transparent pixels
            bbox = img.getbbox()

            if bbox:
                cropped = img.crop(bbox)
                cropped.save(filepath)
                print(f"Cropped: {filename}")
            else:
                print(f"Skipped (fully transparent): {filename}")

        except Exception as e:
            print(f"Error processing {filename}: {e}")

print("Finished cropping all PNGs!")