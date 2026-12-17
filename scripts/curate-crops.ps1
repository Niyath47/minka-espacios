# Curates site-ready images: clean Google photos copied as-is, IG posts cropped to text-free zones.
Add-Type -AssemblyName System.Drawing
$src = "minka-espacios\assets-raw"
$dst = "minka-espacios\public\images\minka"
New-Item -ItemType Directory -Force -Path $dst | Out-Null

function Crop-Jpg($in, $out, $x0, $y0, $x1, $y1) {
  $img = [System.Drawing.Image]::FromFile($in)
  $w = [int](($x1 - $x0) * $img.Width); $h = [int](($y1 - $y0) * $img.Height)
  $bmp = New-Object System.Drawing.Bitmap $w, $h
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $srcRect = New-Object System.Drawing.Rectangle ([int]($x0*$img.Width)), ([int]($y0*$img.Height)), $w, $h
  $dstRect = New-Object System.Drawing.Rectangle 0, 0, $w, $h
  $g.DrawImage($img, $dstRect, $srcRect, [System.Drawing.GraphicsUnit]::Pixel)
  $bmp.Save((Join-Path $dst $out), [System.Drawing.Imaging.ImageFormat]::Jpeg)
  $g.Dispose(); $bmp.Dispose(); $img.Dispose()
  "$out done"
}

# Clean Google Maps photos (no baked text)
Copy-Item "$src\google\google-02.jpg" "$dst\showroom-exterior.jpg" -Force
Copy-Item "$src\google\gps-2.jpg"     "$dst\restaurant-cream.jpg" -Force
Copy-Item "$src\google\gps-3.jpg"     "$dst\salon-curtains.jpg" -Force
Copy-Item "$src\google\gps-1.jpg"     "$dst\showroom-door.jpg" -Force

# IG crops (1080x1440 designed posts; text zones avoided)
Crop-Jpg "$src\carousels\900478677.jpg" "restaurant-dark.jpg"   0.00 0.00 1.00 0.70
Crop-Jpg "$src\carousels\877679737.jpg" "cafe-blue-curves.jpg"  0.00 0.00 1.00 0.80
Crop-Jpg "$src\carousels\881397151.jpg" "cafe-blue-light.jpg"   0.00 0.00 1.00 0.60
Crop-Jpg "$src\carousels\874775034.jpg" "space-red-sofa.jpg"    0.00 0.00 1.00 0.84
Crop-Jpg "$src\carousels\892848428.jpg" "taller-craftsman.jpg"  0.00 0.00 1.00 0.62
Crop-Jpg "$src\carousels\881446619.jpg" "velvet-burdeos.jpg"   0.00 0.00 1.00 0.44
Crop-Jpg "$src\carousels\886376142.jpg" "showroom-plans.jpg"   0.00 0.50 1.00 1.00
Crop-Jpg "$src\carousels\876658198.jpg" "chair-mustard.jpg"     0.00 0.46 1.00 1.00
Crop-Jpg "$src\carousels\900387842.jpg" "restaurant-ribbed.jpg" 0.00 0.58 1.00 1.00
Crop-Jpg "$src\carousels\882451704.jpg" "sofa-before-after.jpg" 0.00 0.00 1.00 1.00
Crop-Jpg "$src\carousels\887061891.jpg" "sofa-blue.jpg"         0.00 0.00 1.00 0.36
