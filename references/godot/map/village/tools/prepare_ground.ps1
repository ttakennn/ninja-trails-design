param([string]$SourceRoot = 'D:\Game\Godot\ninja-trails-assets\FINAL\v1\maps\village')

# Author the ground and river tiles from the supplied textures.
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$villageRoot = Split-Path -Parent $PSScriptRoot
$utf8 = [System.Text.UTF8Encoding]::new($false)
$source = [System.Drawing.Bitmap]::FromFile((Join-Path $SourceRoot 'tileset/ninja-village-terrain-source.png'))
$strip = $source.Clone([System.Drawing.Rectangle]::new(80,20,1536,224), [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)

# Remove only the edge-connected magenta backdrop from the supplied strip.
$seen = [byte[]]::new($strip.Width * $strip.Height)
$queue = [System.Collections.Generic.Queue[int]]::new()
for ($x=0; $x -lt $strip.Width; $x++) { $queue.Enqueue($x); $queue.Enqueue(($strip.Height-1)*$strip.Width+$x) }
for ($y=0; $y -lt $strip.Height; $y++) { $queue.Enqueue($y*$strip.Width); $queue.Enqueue($y*$strip.Width+$strip.Width-1) }
while ($queue.Count -gt 0) {
    $index = $queue.Dequeue()
    if ($seen[$index]) { continue }
    $seen[$index] = 1
    $x = $index % $strip.Width
    $y = [int][Math]::Floor($index/$strip.Width)
    $color = $strip.GetPixel($x,$y)
    if ($color.R -ge 60 -and $color.R -le 135 -and $color.G -lt 35 -and $color.B -ge 30 -and $color.B -le 90) {
        $strip.SetPixel($x,$y,[System.Drawing.Color]::FromArgb(0,$color.R,$color.G,$color.B))
        if ($x -gt 0) { $queue.Enqueue($index-1) }
        if ($x -lt $strip.Width-1) { $queue.Enqueue($index+1) }
        if ($y -gt 0) { $queue.Enqueue($index-$strip.Width) }
        if ($y -lt $strip.Height-1) { $queue.Enqueue($index+$strip.Width) }
    }
}
$edgeTiles = @(
    @{ column=21; copy=15; side='right'; map_columns=@(15) },
    @{ column=22; copy=0; side='right'; map_columns=@(42) },
    @{ column=23; copy=7; side='left'; map_columns=@(28) },
    @{ column=24; copy=15; side='right'; map_columns=@(36); join_y=59 }
)
$atlasImage = [System.Drawing.Bitmap]::new(1600,256,[System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
try {
    $cliff = [System.Drawing.Bitmap]::new(1344,128,[System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $cliffGraphics = [System.Drawing.Graphics]::FromImage($cliff)
    try {
        $cliffGraphics.CompositingMode = [System.Drawing.Drawing2D.CompositingMode]::SourceCopy
        $cliffGraphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::NearestNeighbor
        $cliffGraphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::Half
        # Keep the grass contact line at 27 px.
        $cliffGraphics.DrawImage($strip,[System.Drawing.Rectangle]::new(0,0,1344,28),0,0,1536,32,[System.Drawing.GraphicsUnit]::Pixel)
        $cliffGraphics.DrawImage($strip,[System.Drawing.Rectangle]::new(0,28,1344,100),0,32,1536,187,[System.Drawing.GraphicsUnit]::Pixel)
    } finally { $cliffGraphics.Dispose() }

    # Feather the lower flower trim into the rock instead of ending it on one row.
    for ($x=0; $x -lt $cliff.Width; $x++) {
        $start = 116.0 + 2.0 * [Math]::Sin($x / 11.0) + [Math]::Sin($x / 4.0)
        for ($y=113; $y -lt $cliff.Height; $y++) {
            $fade = [Math]::Clamp(($y - $start) / (127.0 - $start),0.0,1.0)
            if ($fade -eq 0.0) { continue }
            $color = $cliff.GetPixel($x,$y)
            $alpha = [int]($color.A * (1.0 - $fade * $fade * (3.0 - 2.0 * $fade)))
            $cliff.SetPixel($x,$y,[System.Drawing.Color]::FromArgb($alpha,$color.R,$color.G,$color.B))
        }
    }

    $graphics = [System.Drawing.Graphics]::FromImage($atlasImage)
    try {
        $graphics.CompositingMode = [System.Drawing.Drawing2D.CompositingMode]::SourceCopy
        $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::NearestNeighbor
        $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::Half
        $graphics.DrawImage($source,[System.Drawing.Rectangle]::new(0,113,1344,143),80,520,1536,73,[System.Drawing.GraphicsUnit]::Pixel)
        $graphics.CompositingMode = [System.Drawing.Drawing2D.CompositingMode]::SourceOver
        $graphics.DrawImageUnscaled($cliff,0,0)
    } finally { $graphics.Dispose() }

    # Cut and shade the exposed caps using the same grass and rock as the adjacent tile.
    foreach ($edge in $edgeTiles) {
        for ($y=0; $y -lt 128; $y++) {
            $joinsLowerTerrace = $edge.join_y -and $y -ge $edge.join_y
            $inset = if ($joinsLowerTerrace) { 0 } elseif ($y -lt 28) { 14 } elseif ($y -lt 46) {
                [int][Math]::Round(14 - ($y-28) * 12.0/18.0)
            } elseif ($y -lt 66) { 2 } else {
                [int][Math]::Min(8,2 + [Math]::Floor(($y-66)/5))
            }
            for ($x=0; $x -lt 64; $x++) {
                $distance = if ($edge.side -eq 'right') { 63 - $x } else { $x }
                if ($distance -lt $inset) { continue }
                $color = $atlasImage.GetPixel($edge.copy * 64 + $x,$y)
                if (-not $joinsLowerTerrace -and $distance -lt $inset + 5) {
                    $tone = 0.64 + ($distance - $inset) * 0.072
                    $color = [System.Drawing.Color]::FromArgb($color.A,[int]($color.R*$tone),[int]($color.G*$tone),[int]($color.B*$tone))
                }
                $atlasImage.SetPixel($edge.column * 64 + $x,$y,$color)
            }
        }
    }
    $atlasImage.Save((Join-Path $villageRoot 'tiles/grass-rock.png'),[System.Drawing.Imaging.ImageFormat]::Png)
} finally {
    if ($cliff) { $cliff.Dispose() }
    $atlasImage.Dispose()
    $strip.Dispose()
    $source.Dispose()
}

$waterSource = [System.Drawing.Bitmap]::FromFile((Join-Path $SourceRoot 'tileset/ninja-village-water-terrain.png'))
$water = [System.Drawing.Bitmap]::new(512,384,[System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
try {
    $graphics = [System.Drawing.Graphics]::FromImage($water)
    try {
        $graphics.CompositingMode = [System.Drawing.Drawing2D.CompositingMode]::SourceCopy
        $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::NearestNeighbor
        $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::Half
        $graphics.DrawImage($waterSource,[System.Drawing.Rectangle]::new(0,0,512,384),0,0,$waterSource.Width,$waterSource.Height,[System.Drawing.GraphicsUnit]::Pixel)
    } finally { $graphics.Dispose() }

    for ($tileY=0; $tileY -lt $water.Height; $tileY+=64) {
        for ($tileX=0; $tileX -lt $water.Width; $tileX+=64) {
            # Only surface tiles have the strong white stripe at local row 19.
            $stripeY = $tileY + 19
            $brightPixels = 0
            for ($x=$tileX; $x -lt $tileX+64; $x++) {
                $color = $water.GetPixel($x,$stripeY)
                if ($color.A -gt 120 -and $color.R -gt 150 -and $color.G -gt 195 -and $color.B -gt 210) { $brightPixels++ }
            }
            if ($brightPixels -lt 24) { continue }
            for ($x=$tileX; $x -lt $tileX+64; $x++) {
                $color = $water.GetPixel($x,$stripeY)
                if ($color.A -eq 0) { continue }
                $above = $water.GetPixel($x,$stripeY-1)
                $below = $water.GetPixel($x,$stripeY+1)
                $water.SetPixel($x,$stripeY,[System.Drawing.Color]::FromArgb($color.A,[int](($above.R+$below.R)/2),[int](($above.G+$below.G)/2),[int](($above.B+$below.B)/2)))
            }
            for ($y=$tileY+11; $y -le $tileY+24; $y++) {
                for ($x=$tileX; $x -lt $tileX+64; $x++) {
                    $color = $water.GetPixel($x,$y)
                    if ($color.A -eq 0 -or $color.R -le 105) { continue }
                    $weight = 0.72 * ($color.R - 105) / 150.0
                    $r = [int]($color.R + (52-$color.R)*$weight)
                    $g = [int]($color.G + (177-$color.G)*$weight)
                    $b = [int]($color.B + (226-$color.B)*$weight)
                    $water.SetPixel($x,$y,[System.Drawing.Color]::FromArgb($color.A,$r,$g,$b))
                }
            }
        }
    }
    $water.Save((Join-Path $villageRoot 'tiles/water.png'),[System.Drawing.Imaging.ImageFormat]::Png)
} finally {
    $water.Dispose()
    $waterSource.Dispose()
}

$bits = @('top_side','top_right_corner','right_side','bottom_right_corner','bottom_side','bottom_left_corner','left_side','top_left_corner')
$ground = [System.Text.StringBuilder]::new()
[void]$ground.AppendLine('[sub_resource type="TileSetAtlasSource" id="Atlas_ground"]')
[void]$ground.AppendLine('texture = ExtResource("ground")')
[void]$ground.AppendLine('texture_region_size = Vector2i(64, 64)')
for ($y=0; $y -lt 4; $y++) {
    for ($x=0; $x -lt 21; $x++) {
        $key = '{0}:{1}/0' -f $x,$y
        [void]$ground.AppendLine("$key = 0")
        [void]$ground.AppendLine("$key/terrain_set = 0")
        [void]$ground.AppendLine("$key/terrain = 0")
        $mask = if ($y -eq 0) { 124 } else { 255 }
        for ($bit=0; $bit -lt 8; $bit++) {
            if ($mask -band (1 -shl $bit)) { [void]$ground.AppendLine("$key/terrains_peering_bit/$($bits[$bit]) = 0") }
        }
        # Align the grass line to the existing feet height, including flower tips.
        $top = if ($y -eq 0) { -5 } else { -32 }
        [void]$ground.AppendLine("$key/physics_layer_0/polygon_0/points = PackedVector2Array(-32, $top, 32, $top, 32, 32, -32, 32)")
    }
}
foreach ($edge in $edgeTiles) {
    for ($y=0; $y -lt 2; $y++) {
        $key = '{0}:{1}/0' -f $edge.column,$y
        [void]$ground.AppendLine("$key = 0")
        $points = if ($edge.join_y) {
            if ($y -eq 0) { '-32, -5, 18, -5, 32, 27, 32, 32, -32, 32' } else { '-32, -32, 32, -32, 32, 32, -32, 32' }
        } elseif ($edge.side -eq 'right') {
            if ($y -eq 0) { '-32, -5, 18, -5, 30, 14, 30, 32, -32, 32' } else { '-32, -32, 30, -32, 24, 32, -32, 32' }
        } else {
            if ($y -eq 0) { '-18, -5, 32, -5, 32, 32, -30, 32, -30, 14' } else { '-30, -32, 32, -32, 32, 32, -24, 32' }
        }
        [void]$ground.AppendLine("$key/physics_layer_0/polygon_0/points = PackedVector2Array($points)")
    }
}
[void]$ground.AppendLine()
$terrainPath = Join-Path $villageRoot 'tiles/terrain.tres'
$terrain = [System.IO.File]::ReadAllText($terrainPath)
$pattern = '(?s)\[sub_resource type="TileSetAtlasSource" id="Atlas_ground"\].*?(?=\[sub_resource type="TileSetAtlasSource" id="Atlas_water"\])'
$terrain = [regex]::Replace($terrain,$pattern,[System.Text.RegularExpressions.MatchEvaluator]{ param($match) $ground.ToString() })
[System.IO.File]::WriteAllText($terrainPath,$terrain,$utf8)

# Preserve the current collision footprint and every other authored TileMapLayer.
$layoutPath = Join-Path $villageRoot 'stages/village_layout.tscn'
$layout = [System.IO.File]::ReadAllText($layoutPath)
$groundPattern = '(?s)(\[node name="Ground" type="TileMapLayer" parent="\."\]\r?\n)(.*?)(?=\r?\n\[node|\z)'
$groundMatch = [regex]::Match($layout,$groundPattern)
$dataMatch = [regex]::Match($groundMatch.Groups[2].Value,'tile_map_data = PackedByteArray\("([^"]+)"\)')
$bytes = [Convert]::FromBase64String($dataMatch.Groups[1].Value)
$cells = [System.Collections.Generic.List[object]]::new()
$columnTops = @{}
for ($offset=2; $offset -lt $bytes.Length; $offset+=12) {
    $x = [int][BitConverter]::ToInt16($bytes,$offset)
    $y = [int][BitConverter]::ToInt16($bytes,$offset+2)
    $cells.Add(@($x,$y))
    if (-not $columnTops.ContainsKey($x) -or $y -lt $columnTops[$x]) { $columnTops[$x] = $y }
}
$stream = [System.IO.MemoryStream]::new()
$writer = [System.IO.BinaryWriter]::new($stream)
$writer.Write([uint16]0)
foreach ($cell in $cells) {
    $x,$y = $cell
    $depth = $y-$columnTops[$x]
    $atlasY = [Math]::Min($depth,3)
    $atlasX = $x % 21
    if ($depth -gt 3) { $atlasX = ($x+($depth-3)*5) % 21 }
    foreach ($value in @($x,$y,0,$atlasX,$atlasY,0)) { $writer.Write([uint16]$value) }
}
$writer.Flush()
$encoded = [Convert]::ToBase64String($stream.ToArray())
$writer.Dispose()
$stream.Dispose()
$groundBody = $groundMatch.Groups[2].Value
$groundBody = [regex]::Replace($groundBody,'position = Vector2\([^)]+\)','position = Vector2(0, -16)')
$groundBody = [regex]::Replace($groundBody,'tile_map_data = PackedByteArray\("[^"]+"\)','tile_map_data = PackedByteArray("'+$encoded+'")')
$groundNode = $groundMatch.Groups[1].Value+$groundBody
$layout = [regex]::Replace($layout,$groundPattern,[System.Text.RegularExpressions.MatchEvaluator]{ param($match) $groundNode })

$edgeByMapColumn = @{}
foreach ($edge in $edgeTiles) {
    foreach ($column in $edge.map_columns) { $edgeByMapColumn[$column] = $edge.column }
}
$terracePattern = '(?s)(\[node name="(?:Terraces|HallTerrace)" type="TileMapLayer" parent="\."\].*?tile_map_data = PackedByteArray\(")([^"]+)("\))'
$layout = [regex]::Replace($layout,$terracePattern,[System.Text.RegularExpressions.MatchEvaluator]{
    param($match)
    $tileBytes = [Convert]::FromBase64String($match.Groups[2].Value)
    for ($offset=2; $offset -lt $tileBytes.Length; $offset+=12) {
        $column = [int][BitConverter]::ToInt16($tileBytes,$offset)
        if ($edgeByMapColumn.ContainsKey($column)) {
            [BitConverter]::GetBytes([uint16]$edgeByMapColumn[$column]).CopyTo($tileBytes,$offset+6)
        }
    }
    return $match.Groups[1].Value + [Convert]::ToBase64String($tileBytes) + $match.Groups[3].Value
})
[System.IO.File]::WriteAllText($layoutPath,$layout,$utf8)

$gardenAtlas = 'tileset/village-watercolor-v2/village-garden-64.png'
Copy-Item -LiteralPath (Join-Path $SourceRoot $gardenAtlas) -Destination (Join-Path $villageRoot 'tiles/village-garden-64.png')
$manifestPath = Join-Path $villageRoot 'layout.json'
$manifest = Get-Content -LiteralPath $manifestPath -Raw | ConvertFrom-Json
$manifest | Add-Member -NotePropertyName 'ground_art' -NotePropertyValue @{
    art_source='host_image'
    source=$gardenAtlas
    atlas_size=@(1600,256)
    tile_size=@(64,64)
    surface_inset=27
    layer_offset_y=-16
    viewport_ground_fraction=0.215
} -Force
[System.IO.File]::WriteAllText($manifestPath,($manifest | ConvertTo-Json -Depth 10)+[Environment]::NewLine,$utf8)
Write-Output 'Authored Village cliff and river tiles; preserved all ground cells and standing heights.'

