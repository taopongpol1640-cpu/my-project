#!/usr/bin/env python3
"""สร้างคลิปแนว "2026 RECAP" (9:16) จากโฟลเดอร์รูป/วิดีโอของคุณ

โครงตามเทมเพลต:
  0.0–0.5s   ตัวหนังสือ "2026 / RECAP" ค่อยๆ ขึ้นบนพื้นดำ
  0.5–5.9s   ตาราง 3x7 ช่อง ภาพของคุณเด้งขึ้นทีละช่อง (ตัวหนังสืออยู่กลางจอ)
  5.9s–จบ    ภาพเต็มจอทีละภาพ เปลี่ยนทุก ~0.57 วินาที (ตามจังหวะบีต)

ใช้งาน:
  python3 make_recap.py <โฟลเดอร์สื่อ> -o recap.mp4 [--audio เพลง.mp3] [--year 2026]
  ไฟล์จะเรียงตามชื่อ (ตั้งชื่อ 01_, 02_, ... เพื่อกำหนดลำดับ)
  ถ้าไม่ใส่ --audio จะได้คลิปเงียบ ไปเลือกเสียงในแอป TikTok ตอนโพสต์
"""
import argparse, os, subprocess, sys, tempfile, json
from PIL import Image, ImageDraw, ImageFont, ImageOps

W, H, FPS = 1080, 1920, 30
IMG_EXT = {".jpg", ".jpeg", ".png", ".webp", ".heic"}
VID_EXT = {".mp4", ".mov", ".m4v", ".webm"}
FONT = "/usr/share/fonts/truetype/liberation/LiberationSerif-Regular.ttf"


def run(cmd):
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)


def duration(path):
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                          "-of", "json", path], capture_output=True, text=True).stdout
    return float(json.loads(out)["format"]["duration"])


def thumb(path, tmp, idx):
    """ภาพนิ่งหนึ่งเฟรมของสื่อ ใช้ในตารางช่วงอินโทร"""
    ext = os.path.splitext(path)[1].lower()
    if ext in VID_EXT:
        out = os.path.join(tmp, f"thumb{idx}.jpg")
        t = min(1.0, duration(path) / 3)
        run(["ffmpeg", "-y", "-ss", str(t), "-i", path, "-frames:v", "1", out])
        path = out
    im = ImageOps.exif_transpose(Image.open(path)).convert("RGB")
    return im


def fit(im, w, h):
    return ImageOps.fit(im, (w, h), Image.LANCZOS)


def build_intro(thumbs, year, tmp, intro_len):
    cols, rows = 3, 7
    tw, th = W // cols, H // rows + 1
    tiles = [fit(thumbs[i % len(thumbs)], tw, th) for i in range(cols * rows)]
    # ลำดับการเด้ง: ไล่จากบนลงล่าง ซ้ายไปขวา ข้ามแถวที่ตัวหนังสืออยู่ไว้ท้ายๆ
    order = list(range(cols * rows))
    big = ImageFont.truetype(FONT, 190)
    small = ImageFont.truetype(FONT, 56)
    frames_dir = os.path.join(tmp, "intro")
    os.makedirs(frames_dir)
    n = int(intro_len * FPS)
    fill_start, fill_end = 0.5, intro_len - 0.4
    for f in range(n):
        t = f / FPS
        canvas = Image.new("RGB", (W, H), "black")
        shown = int((t - fill_start) / (fill_end - fill_start) * len(order)) if t >= fill_start else 0
        for k in order[:max(0, min(shown, len(order)))]:
            r, c = divmod(k, cols)
            canvas.paste(tiles[k], (c * tw, r * (H // rows)))
        # ตัวหนังสือ fade in ช่วง 0–0.5s
        alpha = min(1.0, t / 0.5)
        txt = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        d = ImageDraw.Draw(txt)
        cy = int(H * 0.47)
        a = int(255 * alpha)
        d.text((W / 2, cy), year, font=big, fill=(255, 255, 255, a), anchor="mm",
               stroke_width=2, stroke_fill=(0, 0, 0, int(a * 0.4)))
        spaced = " ".join("RECAP")
        d.text((W / 2, cy + 125), spaced, font=small, fill=(255, 255, 255, a), anchor="mm",
               stroke_width=1, stroke_fill=(0, 0, 0, int(a * 0.4)))
        canvas = Image.alpha_composite(canvas.convert("RGBA"), txt).convert("RGB")
        canvas.save(os.path.join(frames_dir, f"{f:04d}.jpg"), quality=92)
    out = os.path.join(tmp, "intro.mp4")
    run(["ffmpeg", "-y", "-framerate", str(FPS), "-i", os.path.join(frames_dir, "%04d.jpg"),
         "-c:v", "libx264", "-pix_fmt", "yuv420p", "-r", str(FPS), out])
    return out


def build_shot(path, tmp, idx, beat):
    out = os.path.join(tmp, f"shot{idx:03d}.mp4")
    ext = os.path.splitext(path)[1].lower()
    scale = f"scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},setsar=1,fps={FPS}"
    if ext in VID_EXT:
        d = duration(path)
        start = max(0.0, d / 2 - beat / 2)  # เอาช่วงกลางคลิป
        run(["ffmpeg", "-y", "-ss", f"{start:.3f}", "-i", path, "-frames:v", str(round(beat * FPS)), "-an",
             "-vf", scale, "-c:v", "libx264", "-pix_fmt", "yuv420p", out])
    else:
        # รูปนิ่ง: ซูมเข้าเบาๆ ให้มีการเคลื่อนไหว
        frames = round(beat * FPS)
        im = fit(thumb(path, tmp, f"s{idx}"), W, H)
        src = os.path.join(tmp, f"still{idx}.jpg")
        im.save(src, quality=95)
        zoom = f"zoompan=z='1+0.06*on/{frames}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={frames}:s={W}x{H}:fps={FPS}"
        run(["ffmpeg", "-y", "-i", src, "-vf", f"scale={W*2}:{H*2},{zoom},setsar=1", "-frames:v", str(frames),
             "-c:v", "libx264", "-pix_fmt", "yuv420p", out])
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("media_dir")
    ap.add_argument("-o", "--output", default="recap.mp4")
    ap.add_argument("--audio", help="ไฟล์เพลง (ไม่ใส่ = คลิปเงียบ)")
    ap.add_argument("--year", default="2026")
    ap.add_argument("--beat", type=float, default=0.567, help="วินาทีต่อภาพ (ค่าเริ่มต้นตามเทมเพลต)")
    ap.add_argument("--intro", type=float, default=5.87, help="ความยาวช่วงอินโทร (วินาที)")
    ap.add_argument("--list", help="ไฟล์รายชื่อช็อตเรียงตามลำดับ บรรทัดละไฟล์ (ไม่ใส่ = ใช้ทุกไฟล์เรียงตามชื่อ)")
    ap.add_argument("--grid", help="ไฟล์รายชื่อรูปสำหรับตารางอินโทร (ไม่ใส่ = ใช้รูปเดียวกับช็อต)")
    ap.add_argument("--durations", help="ไฟล์ความยาวแต่ละช็อต (วินาที) บรรทัดละค่า เรียงตาม --list ใช้แทน --beat")
    ap.add_argument("--hold-last", type=float, default=0.0, help="ค้างภาพสุดท้ายนานกี่วินาที (0 = เท่าบีต)")
    a = ap.parse_args()

    def read_list(path):
        with open(path) as fh:
            names = [l.strip() for l in fh if l.strip() and not l.startswith("#")]
        return [os.path.join(a.media_dir, n) for n in names]

    if a.list:
        files = read_list(a.list)
    else:
        files = sorted(os.path.join(a.media_dir, f) for f in os.listdir(a.media_dir)
                       if os.path.splitext(f)[1].lower() in IMG_EXT | VID_EXT)
    grid_files = read_list(a.grid) if a.grid else files
    if not files:
        sys.exit("ไม่พบรูปหรือวิดีโอในโฟลเดอร์")
    with tempfile.TemporaryDirectory() as tmp:
        print(f"สื่อ {len(files)} ไฟล์ → กำลังทำอินโทร...")
        thumbs = [thumb(p, tmp, i) for i, p in enumerate(grid_files)]
        parts = [build_intro(thumbs, a.year, tmp, a.intro)]
        print("กำลังตัดช็อตเต็มจอ...")
        last = len(files) - 1
        if a.durations:
            with open(a.durations) as fh:
                durs = [float(l) for l in fh if l.strip()]
            if len(durs) != len(files):
                sys.exit(f"--durations มี {len(durs)} ค่า แต่มีช็อต {len(files)} ไฟล์")
        else:
            durs = [a.hold_last if (i == last and a.hold_last) else a.beat for i in range(len(files))]
        parts += [build_shot(p, tmp, i, d) for i, (p, d) in enumerate(zip(files, durs))]
        lst = os.path.join(tmp, "list.txt")
        with open(lst, "w") as fh:
            fh.writelines(f"file '{p}'\n" for p in parts)
        total = a.intro + sum(round(d * FPS) / FPS for d in durs)
        cmd = ["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", lst]
        if a.audio:
            cmd += ["-i", a.audio, "-map", "0:v", "-map", "1:a", "-c:a", "aac", "-b:a", "192k",
                    "-af", f"afade=t=out:st={max(0, total - 1):.2f}:d=1", "-t", f"{total:.3f}"]
        cmd += ["-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "18", "-movflags", "+faststart", a.output]
        run(cmd)
    print(f"เสร็จ: {a.output} ({total:.1f} วินาที)")


if __name__ == "__main__":
    main()
