"""Optional: regenerate committed phone/desktop WebPs (requires Pillow)."""
from pathlib import Path
from PIL import Image, ImageOps

root = Path(__file__).resolve().parent.parent / "public"
destination = root / "optimized"
destination.mkdir(exist_ok=True)
for source in [*root.glob("*.webp"), *(root / "imagery").glob("*.webp")]:
    if source.name == "brand-logo.webp":
        continue
    with Image.open(source) as original:
        image = ImageOps.exif_transpose(original).convert("RGB")
        for width in (320, 640, 960, 1280, 1600):
            actual_width = min(image.width, width)
            size = (actual_width, round(image.height * actual_width / image.width))
            image.resize(size, Image.Resampling.LANCZOS).save(
                destination / f"{source.stem}-{width}.webp", quality=74, method=6
            )
with Image.open(root / "brand-logo.png") as logo:
    logo.thumbnail((104, 156), Image.Resampling.LANCZOS)
    logo.save(root / "brand-logo.webp", quality=85, method=6)
