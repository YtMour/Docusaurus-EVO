"""EVO favicon.ico 生成：evo-logo.png → 多尺寸 ICO（16/32/48/64）"""
from PIL import Image

SRC = r"D:\Github\Docusaurus-EVO\my-site\static\img\evo-logo.png"
DST = r"D:\Github\Docusaurus-EVO\my-site\static\favicon.ico"

src = Image.open(SRC).convert("RGBA")
print("source:", src.size, src.mode)

sizes = [(16, 16), (32, 32), (48, 48), (64, 64)]
src.save(DST, format="ICO", sizes=sizes)
print("saved:", DST)

import os
print("bytes:", os.path.getsize(DST))