from pathlib import Path
import json
import numpy as np
from PIL import Image

HERE = Path(__file__).resolve().parent
TERRAIN = HERE.parent
ROOT = TERRAIN.parent.parent
atlas = Image.open(TERRAIN / 'terrain-atlas-80.png').convert('RGBA')
source = Image.open(ROOT / 'ground-flat-sample-atlas-80px.png').convert('RGBA')
base = np.asarray(atlas.crop((240, 0, 320, 80)), dtype=np.float32)


def cell(col, row):
    return np.asarray(atlas.crop((col * 80, row * 80, (col + 1) * 80, (row + 1) * 80)), dtype=np.uint8).copy()


def remove_magenta(img):
    a = img.copy()
    rgb = a[:, :, :3].astype(np.int16)
    mask = (rgb[:, :, 0] > 150) & (rgb[:, :, 2] > rgb[:, :, 1] + 25) & (rgb[:, :, 2] > 90) & (a[:, :, 3] > 0)
    # The known contaminated pixels are beside valid opaque soil or grass.
    # Replace RGB using the nearest valid opaque pixel, keeping original alpha.
    for y, x in np.argwhere(mask):
        for radius in range(1, 9):
            found = False
            for dy in range(-radius, radius + 1):
                for dx in range(-radius, radius + 1):
                    if max(abs(dx), abs(dy)) != radius:
                        continue
                    yy, xx = y + dy, x + dx
                    if 0 <= yy < 80 and 0 <= xx < 80 and not mask[yy, xx] and a[yy, xx, 3] > 220:
                        a[y, x, :3] = img[yy, xx, :3]
                        found = True
                        break
                if found:
                    break
            if found:
                break
    return a


def side_refine(arr, left, cap):
    out = arr.astype(np.float32)
    # Keep the silhouette intact; match only opaque inward soil to fill tile.
    for x in range(80):
        inward = x if left else 79 - x
        weight = max(0.0, (inward - 54.0) / 25.0)
        out[:, x, :3] = out[:, x, :3] * (1.0 - weight) + base[:, x, :3] * weight
    # Match the top boundary to the corresponding cap without changing its outline.
    delta = cap[79].astype(np.float32) - out[0]
    for y in range(16):
        out[y] += delta * (1.0 - y / 15.0)
    # Fade bottom into the matched top edge so repeated side tiles meet.
    for y in range(64, 80):
        weight = (y - 64) / 15.0
        target = out[0, :, :]
        out[y, :, :] = out[y, :, :] * (1 - weight) + target * weight
    return np.clip(out + 0.5, 0, 255).astype(np.uint8)


left_cap, right_cap = remove_magenta(cell(6, 0)), remove_magenta(cell(7, 0))
grass = remove_magenta(cell(0, 0)).astype(np.float32)
delta = base[0] - grass[79]
for y in range(64, 80):
    grass[y] += delta * ((y - 64) / 15.0)
grass = np.clip(grass + 0.5, 0, 255).astype(np.uint8)
tiles = [left_cap, right_cap,
         side_refine(remove_magenta(cell(0, 1)), True, left_cap), side_refine(remove_magenta(cell(1, 1)), False, right_cap),
         remove_magenta(cell(0, 5)), remove_magenta(cell(1, 5)), grass]
edge = Image.new('RGBA', (560, 80))
for i, tile in enumerate(tiles):
    edge.paste(Image.fromarray(tile), (i * 80, 0))
edge.save(HERE / 'ground-edges-refined-atlas-80.png')

# An 8x2 ordered block uses continuous source texture instead of repeating one
# 80px fill. Feather perimeter back to the original repeat tile for neighbours.
fresh = np.asarray(source.crop((0, 80, 640, 240)), dtype=np.float32)
reference = np.tile(base, (2, 8, 1))
yy, xx = np.mgrid[0:160, 0:640]
distance = np.minimum.reduce([xx, 639 - xx, yy, 159 - yy]).astype(np.float32)
weight = np.clip(distance / 18.0, 0.0, 1.0)[:, :, None]
chunk = np.clip(fresh * weight + reference * (1.0 - weight) + 0.5, 0, 255).astype(np.uint8)
chunk[:, :, 3] = 255
Image.fromarray(chunk).save(HERE / 'soil-long-refined-atlas-80.png')


def padded(image, cols, rows, name):
    out = Image.new('RGBA', (cols * 84, rows * 84))
    for row in range(rows):
        for col in range(cols):
            tile = np.asarray(image.crop((col * 80, row * 80, (col + 1) * 80, (row + 1) * 80)))
            out.paste(Image.fromarray(np.pad(tile, ((2, 2), (2, 2), (0, 0)), mode='edge')), (col * 84, row * 84))
    out.save(HERE / name)


padded(edge, 7, 1, 'ground-edges-refined-atlas-80-padded.png')
padded(Image.fromarray(chunk), 8, 2, 'soil-long-refined-atlas-80-padded.png')

# Scene sample: exactly the exported sprites, 10x3 cells, no board or labels.
preview = Image.new('RGBA', (800, 240), (0, 0, 0, 0))
preview.alpha_composite(Image.fromarray(tiles[0]), (0, 0))
preview.alpha_composite(Image.fromarray(tiles[1]), (720, 0))
for x in range(1, 9):
    preview.alpha_composite(Image.fromarray(tiles[6]), (x * 80, 0))
preview.alpha_composite(Image.fromarray(chunk), (80, 80))
for y in (80, 160):
    preview.alpha_composite(Image.fromarray(tiles[2]), (0, y))
    preview.alpha_composite(Image.fromarray(tiles[3]), (720, y))
preview.save(HERE / 'ground-refined-gallery-800x240.png')
corner = Image.new('RGBA', (160, 80), (0, 0, 0, 0))
corner.alpha_composite(Image.fromarray(tiles[4]), (0, 0))
corner.alpha_composite(Image.fromarray(tiles[5]), (80, 0))
corner.save(HERE / 'ground-inside-corners-gallery-160x80.png')

metadata = {
    'art_source': 'existing; original art generated with host_image',
    'cell_px': [80, 80], 'world_scale': 0.5, 'nominal_walk_surface_y_px': 20,
    'padded_region': [80, 80], 'padded_margin': [2, 2], 'padded_separation': [4, 4],
    'edges': {'columns': ['cap_left', 'cap_right', 'side_left', 'side_right', 'inside_left', 'inside_right', 'grass_to_soil0'], 'rows': 1},
    'soil_block': {'columns': 8, 'rows': 2, 'placement': 'ordered 8x2 block, not arbitrary autotile', 'perimeter': 'feathered to soil_fill_80_0 on all sides'},
    'gallery': {'file': 'ground-refined-gallery-800x240.png', 'native_px': [800,240], 'world_size': [400,120], 'walk_surface_y_world': 10,
                'corner_file': 'ground-inside-corners-gallery-160x80.png', 'corner_world_size': [80,40]},
    'limits': 'Sides, corners and fill combination are for a visual gallery; collision and other neighbours are not authored. Preview is not a replacement for Godot review.'
}
(HERE / 'atlas-map.json').write_text(json.dumps(metadata, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
