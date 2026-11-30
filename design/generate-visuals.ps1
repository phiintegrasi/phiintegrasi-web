Add-Type -AssemblyName System.Drawing

$tempDir = "C:\Users\ENS\AppData\Local\Temp\antigravity"
$outDir  = Join-Path $PSScriptRoot "generated"
New-Item -ItemType Directory -Force -Path $outDir | Out-Null

function Save-DuotoneCrop {
    param(
        [string]$SrcPath,
        [string]$DstPath,
        [int]$OutW,
        [int]$OutH,
        [float[]]$ShadowRGB,   # e.g. @(3, 4, 94)   #03045E
        [float[]]$MidRGB,      # e.g. @(0, 119, 182) #0077B6
        [float[]]$HighRGB,     # e.g. @(202, 240, 248) #CAF0F8
        [float]$OrigBlend = 0.25,
        [float]$FocusX = 0.5,
        [float]$FocusY = 0.5,
        [float]$Gamma = 0.95
    )

    $src = [System.Drawing.Bitmap]::new($SrcPath)
    $srcAspect = $src.Width / [double]$src.Height
    $dstAspect = $OutW / [double]$OutH

    if ($srcAspect -gt $dstAspect) {
        $cropH = $src.Height
        $cropW = [int]([math]::Round($cropH * $dstAspect))
        $cropX = [int]([math]::Round(($src.Width - $cropW) * $FocusX))
        $cropY = 0
    } else {
        $cropW = $src.Width
        $cropH = [int]([math]::Round($cropW / $dstAspect))
        $cropX = 0
        $cropY = [int]([math]::Round(($src.Height - $cropH) * $FocusY))
    }

    $bmp = [System.Drawing.Bitmap]::new($OutW, $OutH, [System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $destRect = [System.Drawing.Rectangle]::new(0, 0, $OutW, $OutH)
    $srcRect  = [System.Drawing.Rectangle]::new($cropX, $cropY, $cropW, $cropH)
    $g.DrawImage($src, $destRect, $srcRect, [System.Drawing.GraphicsUnit]::Pixel)
    $g.Dispose()
    $src.Dispose()

    $rect = [System.Drawing.Rectangle]::new(0, 0, $OutW, $OutH)
    $data = $bmp.LockBits($rect, [System.Drawing.Imaging.ImageLockMode]::ReadWrite, [System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
    $bytes = [Math]::Abs($data.Stride) * $OutH
    $buf = New-Object byte[] $bytes
    [System.Runtime.InteropServices.Marshal]::Copy($data.Scan0, $buf, 0, $bytes)

    # Precompute 256-entry LUT for blazing fast tritone mapping
    $lutR = New-Object float[] 256
    $lutG = New-Object float[] 256
    $lutB = New-Object float[] 256
    for ($i = 0; $i -lt 256; $i++) {
        $t = [Math]::Pow($i / 255.0, $Gamma)
        if ($t -lt 0.5) {
            $u = $t * 2.0
            $lutR[$i] = $ShadowRGB[0] + ($MidRGB[0] - $ShadowRGB[0]) * $u
            $lutG[$i] = $ShadowRGB[1] + ($MidRGB[1] - $ShadowRGB[1]) * $u
            $lutB[$i] = $ShadowRGB[2] + ($MidRGB[2] - $ShadowRGB[2]) * $u
        } else {
            $u = ($t - 0.5) * 2.0
            $lutR[$i] = $MidRGB[0] + ($HighRGB[0] - $MidRGB[0]) * $u
            $lutG[$i] = $MidRGB[1] + ($HighRGB[1] - $MidRGB[1]) * $u
            $lutB[$i] = $MidRGB[2] + ($HighRGB[2] - $MidRGB[2]) * $u
        }
    }

    $stride = $data.Stride
    $invBlend = 1.0 - $OrigBlend
    for ($y = 0; $y -lt $OutH; $y++) {
        $row = $y * $stride
        for ($x = 0; $x -lt $OutW; $x++) {
            $idx = $row + $x * 3
            $b = $buf[$idx]
            $gr = $buf[$idx + 1]
            $r = $buf[$idx + 2]
            $lum = [int]([Math]::Min(255, [Math]::Max(0, [Math]::Round(0.2126 * $r + 0.7152 * $gr + 0.0722 * $b))))
            $nr = $lutR[$lum] * $invBlend + $r * $OrigBlend
            $ng = $lutG[$lum] * $invBlend + $gr * $OrigBlend
            $nb = $lutB[$lum] * $invBlend + $b * $OrigBlend
            $buf[$idx]     = [byte]([Math]::Min(255, [Math]::Max(0, [int]$nb)))
            $buf[$idx + 1] = [byte]([Math]::Min(255, [Math]::Max(0, [int]$ng)))
            $buf[$idx + 2] = [byte]([Math]::Min(255, [Math]::Max(0, [int]$nr)))
        }
    }

    [System.Runtime.InteropServices.Marshal]::Copy($buf, 0, $data.Scan0, $bytes)
    $bmp.UnlockBits($data)
    $bmp.Save($DstPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $bmp.Dispose()
}

# 1. Hero Architecture Banner (2656 x 1040): Diagonal glass apex on right + smooth PHI Deep Navy (#03045E -> #023E8A) reading zone on left
$heroW = 2656
$heroH = 1040
$heroBmp = [System.Drawing.Bitmap]::new($heroW, $heroH, [System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
$hg = [System.Drawing.Graphics]::FromImage($heroBmp)
$hg.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$hg.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality

# Base fill #03045E
$hg.Clear([System.Drawing.Color]::FromArgb(3, 4, 94))

# Place graded glass building shifted right so its apex sits around x = 74%
$tmpHeroRight = Join-Path $tempDir "graded-hero-right.png"
Save-DuotoneCrop -SrcPath "$tempDir\raw-hero.jpg" -DstPath $tmpHeroRight -OutW 1920 -OutH 1040 `
    -ShadowRGB @(3, 12, 98) -MidRGB @(0, 119, 182) -HighRGB @(190, 238, 250) -OrigBlend 0.18 -FocusX 0.55 -FocusY 0.18 -Gamma 1.15

$rightImg = [System.Drawing.Bitmap]::new($tmpHeroRight)
$hg.DrawImage($rightImg, [System.Drawing.Rectangle]::new(736, 0, 1920, 1040))
$rightImg.Dispose()

# Smooth multi-stop horizontal gradient fade across full width (zero seam at x=736)
$gradRect = [System.Drawing.Rectangle]::new(0, 0, $heroW, $heroH)
$lgb = [System.Drawing.Drawing2D.LinearGradientBrush]::new(
    [System.Drawing.Point]::new(-4, 0),
    [System.Drawing.Point]::new($heroW + 4, 0),
    [System.Drawing.Color]::FromArgb(255, 3, 4, 94),
    [System.Drawing.Color]::FromArgb(0, 0, 119, 182)
)
$lgb.WrapMode = [System.Drawing.Drawing2D.WrapMode]::TileFlipXY
$cb = [System.Drawing.Drawing2D.ColorBlend]::new(5)
$cb.Positions = [float[]]@(0.0, 0.31, 0.48, 0.68, 1.0)
$cb.Colors = [System.Drawing.Color[]]@(
    [System.Drawing.Color]::FromArgb(255, 3, 4, 94),
    [System.Drawing.Color]::FromArgb(255, 3, 4, 94),
    [System.Drawing.Color]::FromArgb(215, 2, 62, 138),
    [System.Drawing.Color]::FromArgb(75, 0, 119, 182),
    [System.Drawing.Color]::FromArgb(0, 0, 119, 182)
)
$lgb.InterpolationColors = $cb
$hg.FillRectangle($lgb, $gradRect)
$lgb.Dispose()

# Full-canvas vertical vignette (zero internal boundary lines!)
$vHeroBrush = [System.Drawing.Drawing2D.LinearGradientBrush]::new(
    [System.Drawing.Point]::new(0, -4),
    [System.Drawing.Point]::new(0, $heroH + 4),
    [System.Drawing.Color]::FromArgb(0, 3, 4, 94),
    [System.Drawing.Color]::FromArgb(115, 3, 4, 94)
)
$vHeroBrush.WrapMode = [System.Drawing.Drawing2D.WrapMode]::TileFlipXY
$vhcb = [System.Drawing.Drawing2D.ColorBlend]::new(3)
$vhcb.Positions = [float[]]@(0.0, 0.65, 1.0)
$vhcb.Colors = [System.Drawing.Color[]]@(
    [System.Drawing.Color]::FromArgb(0, 3, 4, 94),
    [System.Drawing.Color]::FromArgb(0, 3, 4, 94),
    [System.Drawing.Color]::FromArgb(115, 3, 4, 94)
)
$vHeroBrush.InterpolationColors = $vhcb
$hg.FillRectangle($vHeroBrush, $gradRect)
$vHeroBrush.Dispose()

$hg.Dispose()
$heroBmp.Save((Join-Path $outDir "hero-architecture.png"), [System.Drawing.Imaging.ImageFormat]::Png)
$heroBmp.Dispose()

# 1b. Mobile Hero Architecture Banner (700 x 880): Top reading zone in #03045E + glass facade rising below
$mW = 700
$mH = 880
$tmpMob = Join-Path $tempDir "graded-hero-mob.png"
Save-DuotoneCrop -SrcPath "$tempDir\raw-hero.jpg" -DstPath $tmpMob -OutW $mW -OutH $mH `
    -ShadowRGB @(3, 10, 96) -MidRGB @(0, 119, 182) -HighRGB @(190, 238, 250) -OrigBlend 0.16 -FocusX 0.58 -FocusY 0.25 -Gamma 1.1
$mobBmp = [System.Drawing.Bitmap]::new($tmpMob)
$mg = [System.Drawing.Graphics]::FromImage($mobBmp)
$mobGrad = [System.Drawing.Drawing2D.LinearGradientBrush]::new(
    [System.Drawing.Point]::new(0, -4),
    [System.Drawing.Point]::new(0, $mH + 4),
    [System.Drawing.Color]::FromArgb(255, 3, 4, 94),
    [System.Drawing.Color]::FromArgb(20, 2, 62, 138)
)
$mobGrad.WrapMode = [System.Drawing.Drawing2D.WrapMode]::TileFlipXY
$mcb = [System.Drawing.Drawing2D.ColorBlend]::new(4)
$mcb.Positions = [float[]]@(0.0, 0.46, 0.72, 1.0)
$mcb.Colors = [System.Drawing.Color[]]@(
    [System.Drawing.Color]::FromArgb(255, 3, 4, 94),
    [System.Drawing.Color]::FromArgb(245, 3, 18, 110),
    [System.Drawing.Color]::FromArgb(145, 2, 62, 138),
    [System.Drawing.Color]::FromArgb(35, 0, 119, 182)
)
$mobGrad.InterpolationColors = $mcb
$mg.FillRectangle($mobGrad, [System.Drawing.Rectangle]::new(0, 0, $mW, $mH))
$mobGrad.Dispose()
$mg.Dispose()
$mobBmp.Save((Join-Path $outDir "hero-mobile.png"), [System.Drawing.Imaging.ImageFormat]::Png)
$mobBmp.Dispose()

# 2. Catalog 1: Infrastructure & HA Server Clusters (680 x 800) - pure PHI Navy -> Blue -> Electric Cyan (0% green cast!)
Save-DuotoneCrop -SrcPath "$tempDir\raw-infra.jpg" -DstPath (Join-Path $outDir "catalog-infra.png") -OutW 680 -OutH 800 `
    -ShadowRGB @(3, 6, 68) -MidRGB @(0, 119, 182) -HighRGB @(158, 232, 248) -OrigBlend 0.05 -FocusX 0.5 -FocusY 0.5 -Gamma 0.88

# 3. Catalog 2: Web & Mobile Enterprise Platforms (680 x 800) - cool architectural Navy -> Cobalt -> Ice Cyan
Save-DuotoneCrop -SrcPath "$tempDir\raw-platform.jpg" -DstPath (Join-Path $outDir "catalog-platform.png") -OutW 680 -OutH 800 `
    -ShadowRGB @(4, 12, 84) -MidRGB @(0, 119, 182) -HighRGB @(218, 242, 250) -OrigBlend 0.12 -FocusX 0.45 -FocusY 0.52 -Gamma 0.92

# 4. Catalog 3: IoT System Design & Custom PCB (680 x 800) - PHI Deep Navy solder mask + Cyan traces
Save-DuotoneCrop -SrcPath "$tempDir\raw-iot.jpg" -DstPath (Join-Path $outDir "catalog-iot.png") -OutW 680 -OutH 800 `
    -ShadowRGB @(3, 8, 76) -MidRGB @(0, 119, 182) -HighRGB @(176, 236, 248) -OrigBlend 0.08 -FocusX 0.5 -FocusY 0.5 -Gamma 0.88

# 5. How We Work Architectural Skyscraper Curtain Wall (880 x 1160) - crisp PHI Navy/Blue glass + pale ice sky top-right
Save-DuotoneCrop -SrcPath "$tempDir\raw-howwework.jpg" -DstPath (Join-Path $outDir "how-we-work.png") -OutW 880 -OutH 1160 `
    -ShadowRGB @(3, 8, 88) -MidRGB @(0, 119, 182) -HighRGB @(235, 246, 252) -OrigBlend 0.22 -FocusX 0.48 -FocusY 0.42 -Gamma 0.96

# 6. Full-Background Parallax Hero Desktop (2880 x 1800) & Mobile (780 x 1688)
$pW = 2880
$pH = 1800
$pBmp = [System.Drawing.Bitmap]::new($pW, $pH, [System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
$pg = [System.Drawing.Graphics]::FromImage($pBmp)
$pg.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$pg.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
$pg.Clear([System.Drawing.Color]::FromArgb(3, 4, 94))

$tmpParaRight = Join-Path $tempDir "graded-para-right.png"
Save-DuotoneCrop -SrcPath "$tempDir\raw-hero.jpg" -DstPath $tmpParaRight -OutW 2200 -OutH $pH `
    -ShadowRGB @(3, 12, 98) -MidRGB @(0, 119, 182) -HighRGB @(194, 240, 250) -OrigBlend 0.18 -FocusX 0.54 -FocusY 0.22 -Gamma 1.12

$pRightImg = [System.Drawing.Bitmap]::new($tmpParaRight)
$pg.DrawImage($pRightImg, [System.Drawing.Rectangle]::new(680, 0, 2200, $pH))
$pRightImg.Dispose()

$pGrad = [System.Drawing.Drawing2D.LinearGradientBrush]::new(
    [System.Drawing.Point]::new(-4, 0),
    [System.Drawing.Point]::new($pW + 4, 0),
    [System.Drawing.Color]::FromArgb(255, 3, 4, 94),
    [System.Drawing.Color]::FromArgb(0, 0, 119, 182)
)
$pGrad.WrapMode = [System.Drawing.Drawing2D.WrapMode]::TileFlipXY
$pcb = [System.Drawing.Drawing2D.ColorBlend]::new(5)
$pcb.Positions = [float[]]@(0.0, 0.28, 0.48, 0.68, 1.0)
$pcb.Colors = [System.Drawing.Color[]]@(
    [System.Drawing.Color]::FromArgb(255, 3, 4, 94),
    [System.Drawing.Color]::FromArgb(255, 3, 4, 94),
    [System.Drawing.Color]::FromArgb(208, 2, 62, 138),
    [System.Drawing.Color]::FromArgb(72, 0, 119, 182),
    [System.Drawing.Color]::FromArgb(0, 0, 119, 182)
)
$pGrad.InterpolationColors = $pcb
$pg.FillRectangle($pGrad, [System.Drawing.Rectangle]::new(0, 0, $pW, $pH))
$pGrad.Dispose()

# Unified single-pass full-height vertical atmospheric vignette (zero horizontal GDI+ tile boundary lines!)
$pVertBrush = [System.Drawing.Drawing2D.LinearGradientBrush]::new(
    [System.Drawing.Point]::new(0, -4),
    [System.Drawing.Point]::new(0, $pH + 4),
    [System.Drawing.Color]::FromArgb(195, 3, 4, 94),
    [System.Drawing.Color]::FromArgb(135, 3, 4, 94)
)
$pVertBrush.WrapMode = [System.Drawing.Drawing2D.WrapMode]::TileFlipXY
$pvcb = [System.Drawing.Drawing2D.ColorBlend]::new(5)
$pvcb.Positions = [float[]]@(0.0, 0.10, 0.22, 0.72, 1.0)
$pvcb.Colors = [System.Drawing.Color[]]@(
    [System.Drawing.Color]::FromArgb(195, 3, 4, 94),
    [System.Drawing.Color]::FromArgb(95, 2, 48, 124),
    [System.Drawing.Color]::FromArgb(0, 2, 62, 138),
    [System.Drawing.Color]::FromArgb(0, 3, 4, 94),
    [System.Drawing.Color]::FromArgb(130, 3, 4, 94)
)
$pVertBrush.InterpolationColors = $pvcb
$pg.FillRectangle($pVertBrush, [System.Drawing.Rectangle]::new(0, 0, $pW, $pH))
$pVertBrush.Dispose()

$pg.Dispose()
$pBmp.Save((Join-Path $outDir "hero-parallax-desktop.png"), [System.Drawing.Imaging.ImageFormat]::Png)
$pBmp.Dispose()

$pmW = 780
$pmH = 1688
$tmpParaMob = Join-Path $tempDir "graded-para-mob.png"
Save-DuotoneCrop -SrcPath "$tempDir\raw-hero.jpg" -DstPath $tmpParaMob -OutW $pmW -OutH $pmH `
    -ShadowRGB @(3, 10, 96) -MidRGB @(0, 119, 182) -HighRGB @(194, 240, 250) -OrigBlend 0.16 -FocusX 0.56 -FocusY 0.24 -Gamma 1.08
$pmBmp = [System.Drawing.Bitmap]::new($tmpParaMob)
$pmg = [System.Drawing.Graphics]::FromImage($pmBmp)
$pmGrad = [System.Drawing.Drawing2D.LinearGradientBrush]::new(
    [System.Drawing.Point]::new(0, -4),
    [System.Drawing.Point]::new(0, $pmH + 4),
    [System.Drawing.Color]::FromArgb(255, 3, 4, 94),
    [System.Drawing.Color]::FromArgb(20, 2, 62, 138)
)
$pmGrad.WrapMode = [System.Drawing.Drawing2D.WrapMode]::TileFlipXY
$pmcb = [System.Drawing.Drawing2D.ColorBlend]::new(4)
$pmcb.Positions = [float[]]@(0.0, 0.46, 0.73, 1.0)
$pmcb.Colors = [System.Drawing.Color[]]@(
    [System.Drawing.Color]::FromArgb(255, 3, 4, 94),
    [System.Drawing.Color]::FromArgb(242, 3, 18, 110),
    [System.Drawing.Color]::FromArgb(128, 2, 62, 138),
    [System.Drawing.Color]::FromArgb(22, 0, 119, 182)
)
$pmGrad.InterpolationColors = $pmcb
$pmg.FillRectangle($pmGrad, [System.Drawing.Rectangle]::new(0, 0, $pmW, $pmH))
$pmGrad.Dispose()
$pmg.Dispose()
$pmBmp.Save((Join-Path $outDir "hero-parallax-mobile.png"), [System.Drawing.Imaging.ImageFormat]::Png)
$pmBmp.Dispose()

Get-ChildItem $outDir | Select-Object Name, Length
