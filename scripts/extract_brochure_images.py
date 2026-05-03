"""
One-off: extract embedded images from the SS Engineers company profile PDF.
Run: python scripts/extract_brochure_images.py
"""
from __future__ import annotations

import os
import sys

import fitz  # PyMuPDF

PDF = os.environ.get(
    "BROCHURE_PDF",
    r"c:\Users\ambkum01\Downloads\SS ENGINEERS COMPANY PROFILE 2026.pdf",
)
OUT = os.path.join(
    os.path.dirname(__file__),
    "..",
    "public",
    "images",
    "brochure",
)


def main() -> None:
    os.makedirs(OUT, exist_ok=True)
    if not os.path.isfile(PDF):
        print("PDF not found:", PDF, file=sys.stderr)
        sys.exit(1)

    doc = fitz.open(PDF)
    seen_xref: set[int] = set()
    count = 0

    for page_index in range(doc.page_count):
        page = doc[page_index]
        images = page.get_images(full=True)
        for img_index, img in enumerate(images):
            xref = img[0]
            if xref in seen_xref:
                continue
            seen_xref.add(xref)
            try:
                base = doc.extract_image(xref)
            except Exception as e:
                print("skip xref", xref, e, file=sys.stderr)
                continue
            ext = base.get("ext", "png")
            data = base["image"]
            name = f"page-{page_index + 1:02d}-img-{img_index:02d}.{ext}"
            path = os.path.join(OUT, name)
            with open(path, "wb") as f:
                f.write(data)
            count += 1
            print(path, len(data))

    doc.close()
    print("Extracted", count, "unique images to", OUT)


if __name__ == "__main__":
    main()
