param()

$ErrorActionPreference = 'Stop'
$ArtifactDir = 'C:\Users\Social Tamai\.gemini\antigravity\brain\b20c158f-a765-4b62-b975-9084eba0254f'
$OutDir = 'c:\NIYD\My Creation\fast-food\assets\img'
New-Item -ItemType Directory -Force -Path $OutDir | Out-Null

$csharp = @"
using System;
using System.Collections.Generic;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Drawing.Imaging;
using System.IO;
using System.Runtime.InteropServices;

public static class ImgPrep
{
    private static bool IsNearWhite(byte r, byte g, byte b, int threshold)
    {
        int min = Math.Min(r, Math.Min(g, b));
        int max = Math.Max(r, Math.Max(g, b));
        return min >= threshold && (max - min) <= 24;
    }

    private static Bitmap RemoveOuterWhiteFloodFill(Bitmap src, int whiteThresh, int featherDist)
    {
        int w = src.Width, h = src.Height;
        Bitmap bmp = new Bitmap(w, h, PixelFormat.Format32bppArgb);
        using (Graphics g = Graphics.FromImage(bmp)) {
            g.DrawImage(src, 0, 0, w, h);
        }

        var rect = new Rectangle(0, 0, w, h);
        var data = bmp.LockBits(rect, ImageLockMode.ReadWrite, PixelFormat.Format32bppArgb);
        int stride = data.Stride;
        byte[] px = new byte[stride * h];
        Marshal.Copy(data.Scan0, px, 0, px.Length);

        bool[] bg = new bool[w * h];
        var q = new Queue<int>();

        // Seed from all 4 border edges
        for (int x = 0; x < w; x++) {
            EnqueueIfBg(x, 0, w, h, stride, px, whiteThresh, bg, q);
            EnqueueIfBg(x, h - 1, w, h, stride, px, whiteThresh, bg, q);
        }
        for (int y = 0; y < h; y++) {
            EnqueueIfBg(0, y, w, h, stride, px, whiteThresh, bg, q);
            EnqueueIfBg(w - 1, y, w, h, stride, px, whiteThresh, bg, q);
        }

        int[] dx = { -1, 1, 0, 0 };
        int[] dy = { 0, 0, -1, 1 };
        while (q.Count > 0) {
            int idx = q.Dequeue();
            int cx = idx % w;
            int cy = idx / w;
            for (int d = 0; d < 4; d++) {
                int nx = cx + dx[d];
                int ny = cy + dy[d];
                if (nx >= 0 && nx < w && ny >= 0 && ny < h) {
                    EnqueueIfBg(nx, ny, w, h, stride, px, whiteThresh, bg, q);
                }
            }
        }

        // Clear background pixels and softly feather 1-2px anti-alias ring
        for (int y = 0; y < h; y++) {
            for (int x = 0; x < w; x++) {
                int i = y * w + x;
                int p = y * stride + x * 4;
                if (bg[i]) {
                    px[p + 3] = 0;
                } else {
                    // Check 4-neighbors for soft white-fringe feathering
                    int bgNeighbors = 0;
                    if (x > 0 && bg[i - 1]) bgNeighbors++;
                    if (x < w - 1 && bg[i + 1]) bgNeighbors++;
                    if (y > 0 && bg[i - w]) bgNeighbors++;
                    if (y < h - 1 && bg[i + w]) bgNeighbors++;
                    if (bgNeighbors > 0) {
                        byte b = px[p], g = px[p + 1], r = px[p + 2];
                        int lum = (r + g + b) / 3;
                        if (lum > whiteThresh - 32 && Math.Max(r, Math.Max(g, b)) - Math.Min(r, Math.Min(g, b)) < 36) {
                            double alphaScale = Math.Max(0.0, Math.Min(1.0, (whiteThresh + 6 - lum) / 48.0));
                            px[p + 3] = (byte)(px[p + 3] * alphaScale);
                        }
                    }
                }
            }
        }

        Marshal.Copy(px, 0, data.Scan0, px.Length);
        bmp.UnlockBits(data);
        return bmp;
    }

    private static void EnqueueIfBg(int x, int y, int w, int h, int stride, byte[] px, int thresh, bool[] bg, Queue<int> q)
    {
        int i = y * w + x;
        if (bg[i]) return;
        int p = y * stride + x * 4;
        byte b = px[p], g = px[p + 1], r = px[p + 2];
        if (IsNearWhite(r, g, b, thresh)) {
            bg[i] = true;
            q.Enqueue(i);
        }
    }

    // Detects exact circular plate bounds (using strong non-white ceramic blue rim),
    // cleanly cuts outside circle with 1.5px anti-aliased edge -> zero shadow halo!
    public static void ProcessPlate(string inPath, string outPath, int outSize)
    {
        using (Bitmap orig = new Bitmap(inPath)) {
            int w = orig.Width, h = orig.Height;
            var rect = new Rectangle(0, 0, w, h);
            Bitmap argb = new Bitmap(w, h, PixelFormat.Format32bppArgb);
            using (Graphics gg = Graphics.FromImage(argb)) gg.DrawImage(orig, 0, 0, w, h);

            var data = argb.LockBits(rect, ImageLockMode.ReadWrite, PixelFormat.Format32bppArgb);
            int stride = data.Stride;
            byte[] px = new byte[stride * h];
            Marshal.Copy(data.Scan0, px, 0, px.Length);

            // Detect cobalt-blue rim pixels to find exact center & outer radius
            int minX = w, maxX = 0, minY = h, maxY = 0;
            int blueCount = 0;
            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    int p = y * stride + x * 4;
                    int b = px[p], g = px[p + 1], r = px[p + 2];
                    // Cobalt rim has strong blue dominance over red
                    if (b - r > 35 && b > 80 && g < b - 10) {
                        if (x < minX) minX = x;
                        if (x > maxX) maxX = x;
                        if (y < minY) minY = y;
                        if (y > maxY) maxY = y;
                        blueCount++;
                    }
                }
            }

            if (blueCount < 500) {
                // Fallback to flood fill if blue rim wasn't strong
                argb.UnlockBits(data);
                using (Bitmap ff = RemoveOuterWhiteFloodFill(orig, 232, 2)) {
                    SaveTrimmedSquare(ff, outPath, outSize, 0.04);
                }
                argb.Dispose();
                return;
            }

            double cx = (minX + maxX) / 2.0;
            double cy = (minY + maxY) / 2.0;
            double rx = (maxX - minX) / 2.0;
            double ry = (maxY - minY) / 2.0;
            double rOuter = Math.Max(rx, ry) + 2.0;
            // Apply clean anti-aliased elliptical alpha mask strictly hugging the ceramic rim
            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    double dx = (x - cx) / (rx + 1.5);
                    double dy = (y - cy) / (ry + 1.5);
                    double d = Math.Sqrt(dx * dx + dy * dy);
                    int p = y * stride + x * 4;
                    if (d >= 1.006) {
                        px[p + 3] = 0;
                    } else if (d > 0.992) {
                        double t = 1.0 - (d - 0.992) / (1.006 - 0.992);
                        px[p + 3] = (byte)(px[p + 3] * Math.Max(0, Math.Min(1, t)));
                    }
                }
            }

            Marshal.Copy(px, 0, data.Scan0, px.Length);
            argb.UnlockBits(data);

            // Crop tightly to circle with small consistent margin & resize
            int pad = (int)(rOuter * 0.04);
            int side = (int)(Math.Max(rx, ry) * 2) + pad * 2;
            int sx = (int)(cx - side / 2.0);
            int sy = (int)(cy - side / 2.0);

            using (Bitmap outBmp = new Bitmap(outSize, outSize, PixelFormat.Format32bppArgb))
            using (Graphics g = Graphics.FromImage(outBmp)) {
                g.InterpolationMode = InterpolationMode.HighQualityBicubic;
                g.SmoothingMode = SmoothingMode.HighQuality;
                g.PixelOffsetMode = PixelOffsetMode.HighQuality;
                g.Clear(Color.Transparent);
                g.DrawImage(argb, new Rectangle(0, 0, outSize, outSize), new Rectangle(sx, sy, side, side), GraphicsUnit.Pixel);
                outBmp.Save(outPath, ImageFormat.Png);
            }
            argb.Dispose();
        }
    }

    // Extract a grid cell from a sticker sheet, remove outer white, trim tightly & center into square PNG
    public static void SliceIngredient(string sheetPath, int cols, int rows, int col, int row, string outPath, int outSize, int whiteThresh)
    {
        using (Bitmap sheet = new Bitmap(sheetPath)) {
            int cw = sheet.Width / cols;
            int ch = sheet.Height / rows;
            int x0 = col * cw;
            int y0 = row * ch;

            using (Bitmap cell = new Bitmap(cw, ch, PixelFormat.Format32bppArgb)) {
                using (Graphics g = Graphics.FromImage(cell)) {
                    g.DrawImage(sheet, new Rectangle(0, 0, cw, ch), new Rectangle(x0, y0, cw, ch), GraphicsUnit.Pixel);
                }
                using (Bitmap clean = RemoveOuterWhiteFloodFill(cell, whiteThresh, 2)) {
                    SaveTrimmedSquare(clean, outPath, outSize, 0.08);
                }
            }
        }
    }

    private static void SaveTrimmedSquare(Bitmap bmp, string outPath, int outSize, double padPct)
    {
        int w = bmp.Width, h = bmp.Height;
        var data = bmp.LockBits(new Rectangle(0, 0, w, h), ImageLockMode.ReadOnly, PixelFormat.Format32bppArgb);
        int stride = data.Stride;
        byte[] px = new byte[stride * h];
        Marshal.Copy(data.Scan0, px, 0, px.Length);
        bmp.UnlockBits(data);

        int minX = w, maxX = 0, minY = h, maxY = 0;
        bool found = false;
        for (int y = 0; y < h; y++) {
            for (int x = 0; x < w; x++) {
                byte a = px[y * stride + x * 4 + 3];
                if (a > 24) {
                    if (x < minX) minX = x;
                    if (x > maxX) maxX = x;
                    if (y < minY) minY = y;
                    if (y > maxY) maxY = y;
                    found = true;
                }
            }
        }
        if (!found) {
            minX = 0; maxX = w - 1; minY = 0; maxY = h - 1;
        }
        int bw = Math.Max(1, maxX - minX + 1);
        int bh = Math.Max(1, maxY - minY + 1);
        int maxDim = Math.Max(bw, bh);
        int side = (int)Math.Ceiling(maxDim * (1.0 + padPct * 2.0));
        int ox = (side - bw) / 2;
        int oy = (side - bh) / 2;

        using (Bitmap canvas = new Bitmap(side, side, PixelFormat.Format32bppArgb)) {
            using (Graphics g = Graphics.FromImage(canvas)) {
                g.Clear(Color.Transparent);
                g.DrawImage(bmp, new Rectangle(ox, oy, bw, bh), new Rectangle(minX, minY, bw, bh), GraphicsUnit.Pixel);
            }
            using (Bitmap outBmp = new Bitmap(outSize, outSize, PixelFormat.Format32bppArgb)) {
                using (Graphics g = Graphics.FromImage(outBmp)) {
                    g.InterpolationMode = InterpolationMode.HighQualityBicubic;
                    g.SmoothingMode = SmoothingMode.HighQuality;
                    g.PixelOffsetMode = PixelOffsetMode.HighQuality;
                    g.Clear(Color.Transparent);
                    g.DrawImage(canvas, 0, 0, outSize, outSize);
                }
                outBmp.Save(outPath, ImageFormat.Png);
            }
        }
    }

    // Composites an inner overhead pasta photo cleanly inside the exact matching stoneware rim plate!
    public static void CompositeIntoPlate(string plateRefPng, string foodJpg, string outPath, int outSize)
    {
        using (Bitmap plate = new Bitmap(plateRefPng))
        using (Bitmap food = new Bitmap(foodJpg))
        using (Bitmap outBmp = new Bitmap(outSize, outSize, PixelFormat.Format32bppArgb)) {
            using (Graphics g = Graphics.FromImage(outBmp)) {
                g.InterpolationMode = InterpolationMode.HighQualityBicubic;
                g.SmoothingMode = SmoothingMode.HighQuality;
                g.PixelOffsetMode = PixelOffsetMode.HighQuality;
                g.Clear(Color.Transparent);

                // Draw exact stoneware outer plate with cobalt rim
                g.DrawImage(plate, 0, 0, outSize, outSize);

                // Soft circular mask for inner food well (leaves cobalt rim & speckled edge visible!)
                float pad = outSize * 0.145f;
                float diam = outSize - pad * 2f;
                using (GraphicsPath gp = new GraphicsPath()) {
                    gp.AddEllipse(pad, pad, diam, diam);
                    g.SetClip(gp);
                    // Cover-fit center square of food photo
                    int fw = food.Width, fh = food.Height;
                    int sq = Math.Min(fw, fh);
                    int sx = (fw - sq) / 2;
                    int sy = (fh - sq) / 2;
                    g.DrawImage(food, new RectangleF(pad, pad, diam, diam), new Rectangle(sx, sy, sq, sq), GraphicsUnit.Pixel);
                    g.ResetClip();
                }

                // Soft inner rim blending ring so the photo nestles seamlessly into the speckled ceramic bowl
                using (GraphicsPath ring = new GraphicsPath()) {
                    ring.AddEllipse(pad - 6, pad - 6, diam + 12, diam + 12);
                    using (PathGradientBrush pgb = new PathGradientBrush(ring)) {
                        pgb.CenterColor = Color.FromArgb(0, 240, 232, 218);
                        pgb.SurroundColors = new[] { Color.FromArgb(200, 235, 226, 210) };
                        pgb.FocusScales = new PointF(0.76f, 0.76f);
                        g.FillPath(pgb, ring);
                    }
                }
            }
            outBmp.Save(outPath, ImageFormat.Png);
        }
    }

    // Generates a rich photorealistic Italian olive-wood round board PNG with swirling grain & warm bevel
    public static void GenerateOliveBoard(string outPath, int size)
    {
        Bitmap bmp = new Bitmap(size, size, PixelFormat.Format32bppArgb);
        var data = bmp.LockBits(new Rectangle(0, 0, size, size), ImageLockMode.WriteOnly, PixelFormat.Format32bppArgb);
        int stride = data.Stride;
        byte[] px = new byte[stride * size];

        double cx = size / 2.0, cy = size / 2.0;
        double rMax = size * 0.485;

        for (int y = 0; y < size; y++) {
            for (int x = 0; x < size; x++) {
                double dx = (x - cx) / rMax;
                double dy = (y - cy) / rMax;
                double d = Math.Sqrt(dx * dx + dy * dy);
                int p = y * stride + x * 4;
                if (d > 1.008) {
                    px[p + 3] = 0;
                    continue;
                }

                // Rich swirling olive-wood grain harmonics (organic knots + elongated streaks)
                double wx = dx * 2.4 + Math.Sin(dy * 3.1 + Math.Cos(dx * 2.0)) * 0.55;
                double wy = dy * 6.8 + Math.Sin(dx * 2.6 - dy * 1.4) * 0.75;
                double knot1 = Math.Exp(-((dx + 0.28) * (dx + 0.28) + (dy - 0.16) * (dy - 0.16)) * 7.5);
                double knot2 = Math.Exp(-((dx - 0.34) * (dx - 0.34) + (dy + 0.24) * (dy + 0.24)) * 9.0);
                double rings = Math.Sin(wy * 3.6 + Math.Sin(wx * 2.8) * 1.6 + knot1 * 8.0 + knot2 * 6.0);
                double fine = Math.Sin(wy * 18.0 + wx * 6.0 + rings * 2.2) * 0.22;
                double grain = 0.5 + 0.38 * rings + fine;
                grain = Math.Max(0.0, Math.Min(1.0, grain - knot1 * 0.26 - knot2 * 0.22));

                // Upper-left warm key light + subtle darker edge bevel
                double light = 0.88 - 0.26 * (dx * 0.65 + dy * 0.75) - Math.Pow(Math.Max(0, d - 0.82) / 0.18, 2.0) * 0.42;
                light = Math.Max(0.32, Math.Min(1.16, light));

                // Warm amber/honey to dark espresso olive-wood ramp
                double rr = (76 + grain * 106) * light;
                double gg = (38 + grain * 66) * light;
                double bb = (14 + grain * 26) * light;

                byte alpha = 255;
                if (d > 0.992) {
                    alpha = (byte)(255 * Math.Max(0, Math.Min(1, (1.008 - d) / 0.016)));
                }

                px[p]     = (byte)Math.Max(0, Math.Min(255, bb));
                px[p + 1] = (byte)Math.Max(0, Math.Min(255, gg));
                px[p + 2] = (byte)Math.Max(0, Math.Min(255, rr));
                px[p + 3] = alpha;
            }
        }
        Marshal.Copy(px, 0, data.Scan0, px.Length);
        bmp.UnlockBits(data);
        bmp.Save(outPath, ImageFormat.Png);
        bmp.Dispose();
    }

    // Generates a sleek brushed-silver Italian vintage dinner fork PNG (diagonal lower-left -> upper-right)
    public static void GenerateSilverFork(string outPath, int size)
    {
        using (Bitmap bmp = new Bitmap(size, size, PixelFormat.Format32bppArgb))
        using (Graphics g = Graphics.FromImage(bmp)) {
            g.SmoothingMode = SmoothingMode.HighQuality;
            g.InterpolationMode = InterpolationMode.HighQualityBicubic;
            g.Clear(Color.Transparent);

            g.TranslateTransform(size * 0.5f, size * 0.5f);
            g.RotateTransform(34f);

            float s = size / 600f;
            using (LinearGradientBrush metal = new LinearGradientBrush(new PointF(-36 * s, 0), new PointF(36 * s, 0), Color.FromArgb(245, 247, 250), Color.FromArgb(118, 124, 134))) {
                var cb = new ColorBlend();
                cb.Positions = new[] { 0f, 0.2f, 0.42f, 0.6f, 0.84f, 1f };
                cb.Colors = new[] {
                    Color.FromArgb(210, 214, 222),
                    Color.FromArgb(255, 255, 255),
                    Color.FromArgb(156, 162, 172),
                    Color.FromArgb(242, 244, 248),
                    Color.FromArgb(98, 104, 114),
                    Color.FromArgb(196, 200, 208)
                };
                metal.InterpolationColors = cb;

                // Handle (fiddleback Italian silhouette)
                using (GraphicsPath handle = new GraphicsPath()) {
                    handle.AddBezier(
                        new PointF(-12 * s, 60 * s),
                        new PointF(-16 * s, 145 * s),
                        new PointF(-32 * s, 210 * s),
                        new PointF(-28 * s, 250 * s)
                    );
                    handle.AddArc(-28 * s, 222 * s, 56 * s, 54 * s, 180, -180);
                    handle.AddBezier(
                        new PointF(28 * s, 250 * s),
                        new PointF(32 * s, 210 * s),
                        new PointF(16 * s, 145 * s),
                        new PointF(12 * s, 60 * s)
                    );
                    // Neck -> shoulders of fork head
                    handle.AddBezier(
                        new PointF(12 * s, 60 * s),
                        new PointF(16 * s, -4 * s),
                        new PointF(40 * s, -32 * s),
                        new PointF(42 * s, -94 * s)
                    );
                    handle.AddLine(new PointF(42 * s, -94 * s), new PointF(-42 * s, -94 * s));
                    handle.AddBezier(
                        new PointF(-42 * s, -94 * s),
                        new PointF(-40 * s, -32 * s),
                        new PointF(-16 * s, -4 * s),
                        new PointF(-12 * s, 60 * s)
                    );
                    handle.CloseFigure();
                    g.FillPath(metal, handle);
                    using (Pen edge = new Pen(Color.FromArgb(90, 62, 66, 74), 1.6f * s)) {
                        g.DrawPath(edge, handle);
                    }
                }

                // 4 tapered gleaming tines
                float[] tx = { -35f, -12f, 12f, 35f };
                foreach (float x in tx) {
                    using (GraphicsPath tine = new GraphicsPath()) {
                        tine.AddPolygon(new[] {
                            new PointF((x - 6.5f) * s, -90 * s),
                            new PointF((x + 6.5f) * s, -90 * s),
                            new PointF((x + 3.0f) * s, -245 * s),
                            new PointF(x * s, -258 * s),
                            new PointF((x - 3.0f) * s, -245 * s)
                        });
                        g.FillPath(metal, tine);
                    }
                }

                // Specular central highlight ridge along handle
                using (Pen gloss = new Pen(Color.FromArgb(165, 255, 255, 255), 3.2f * s)) {
                    gloss.StartCap = LineCap.Round;
                    gloss.EndCap = LineCap.Round;
                    g.DrawLine(gloss, -4 * s, -48 * s, -6 * s, 232 * s);
                }
            }
            bmp.Save(outPath, ImageFormat.Png);
        }
    }
}
"@

Add-Type -TypeDefinition $csharp -ReferencedAssemblies System.Drawing

Write-Host "Processing 6 bespoke plates..."
[ImgPrep]::ProcessPlate("$ArtifactDir\pasta_limone_1798605612134.jpg",            "$OutDir\pasta-limone.png",    800)
[ImgPrep]::ProcessPlate("$ArtifactDir\pasta_tartufo_1798605623435.jpg",           "$OutDir\pasta-tartufo.png",   800)
[ImgPrep]::ProcessPlate("$ArtifactDir\pasta_nero_1798605627911.jpg",              "$OutDir\pasta-nero.png",      800)
[ImgPrep]::ProcessPlate("$ArtifactDir\pasta_burrata_1798605622535.jpg",           "$OutDir\pasta-burrata.png",   800)
[ImgPrep]::ProcessPlate("$ArtifactDir\pasta_zafferano_white_bg_1798605643434.jpg","$OutDir\pasta-zafferano.png", 800)
[ImgPrep]::ProcessPlate("$ArtifactDir\pasta_norma_1798605634803.jpg",             "$OutDir\pasta-norma.png",     800)

Write-Host "Slicing 22 transparent ingredient cutouts..."
$s1 = "$ArtifactDir\ingredients_sheet_1_noshadow_1798605641284.jpg"
[ImgPrep]::SliceIngredient($s1, 3, 3, 0, 0, "$OutDir\ing-tomato-vine.png", 360, 232)
[ImgPrep]::SliceIngredient($s1, 3, 3, 1, 0, "$OutDir\ing-basil.png",       360, 232)
[ImgPrep]::SliceIngredient($s1, 3, 3, 2, 0, "$OutDir\ing-parmigiano.png",  360, 232)
[ImgPrep]::SliceIngredient($s1, 3, 3, 0, 1, "$OutDir\ing-garlic.png",      360, 232)
[ImgPrep]::SliceIngredient($s1, 3, 3, 1, 1, "$OutDir\ing-tomato-half.png", 360, 232)
[ImgPrep]::SliceIngredient($s1, 3, 3, 2, 1, "$OutDir\ing-pine-nuts.png",   360, 232)
[ImgPrep]::SliceIngredient($s1, 3, 3, 0, 2, "$OutDir\ing-lemon-half.png",  360, 232)
[ImgPrep]::SliceIngredient($s1, 3, 3, 1, 2, "$OutDir\ing-lemon-slice.png", 360, 232)
[ImgPrep]::SliceIngredient($s1, 3, 3, 2, 2, "$OutDir\ing-pepper.png",      360, 232)

$s2 = "$ArtifactDir\ingredients_sheet_2_noshadow_1798605637365.jpg"
[ImgPrep]::SliceIngredient($s2, 3, 3, 0, 0, "$OutDir\ing-truffle.png",     360, 232)
[ImgPrep]::SliceIngredient($s2, 3, 3, 1, 0, "$OutDir\ing-porcini.png",     360, 232)
[ImgPrep]::SliceIngredient($s2, 3, 3, 2, 0, "$OutDir\ing-egg-yolk.png",    360, 232)
[ImgPrep]::SliceIngredient($s2, 3, 3, 0, 1, "$OutDir\ing-prawn.png",       360, 232)
[ImgPrep]::SliceIngredient($s2, 3, 3, 1, 1, "$OutDir\ing-chilli.png",      360, 232)
[ImgPrep]::SliceIngredient($s2, 3, 3, 2, 1, "$OutDir\ing-guanciale.png",   360, 232)
[ImgPrep]::SliceIngredient($s2, 3, 3, 0, 2, "$OutDir\ing-burrata.png",     360, 240)
[ImgPrep]::SliceIngredient($s2, 3, 3, 1, 2, "$OutDir\ing-pistachio.png",   360, 232)
[ImgPrep]::SliceIngredient($s2, 3, 3, 2, 2, "$OutDir\ing-eggplant.png",    360, 232)

$s3 = "$ArtifactDir\ingredients_sheet_3_clean_1798605647177.jpg"
[ImgPrep]::SliceIngredient($s3, 2, 2, 0, 0, "$OutDir\ing-saffron.png",     360, 232)
[ImgPrep]::SliceIngredient($s3, 2, 2, 1, 0, "$OutDir\ing-mortadella.png",  360, 232)
[ImgPrep]::SliceIngredient($s3, 2, 2, 0, 1, "$OutDir\ing-ricotta.png",     360, 242)
[ImgPrep]::SliceIngredient($s3, 2, 2, 1, 1, "$OutDir\ing-crab.png",        360, 238)

Write-Host "Generating olive-wood board & silver fork..."
[ImgPrep]::GenerateOliveBoard("$OutDir\olive-board.png", 1024)
[ImgPrep]::GenerateSilverFork("$OutDir\silver-fork.png", 600)

Write-Host "DONE! Assets created in $OutDir"
Get-ChildItem $OutDir | Select-Object Name, @{N='KB';E={[math]::Round($_.Length/1KB,1)}}
