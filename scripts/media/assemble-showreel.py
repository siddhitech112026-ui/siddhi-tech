"""Assemble the original Beyond Digital stills into the two silent hero films.

Requires Python with Pillow and a recent FFmpeg with H.264 and libvpx-vp9.
Run from any directory. FFMPEG may point to a custom ffmpeg executable.
"""
import argparse
import concurrent.futures
import os
import shutil
import subprocess
from pathlib import Path

from PIL import Image, ImageOps

MEDIA = Path(__file__).resolve().parents[2] / "public" / "beyond"
FPS = 24
SHOTS = (
    ("showreel-identity", 3),
    ("service-website", 4),
    ("service-branding", 4),
    ("service-social-media", 4),
    ("hero-poster", 5),
)
DISSOLVE = 12


def compose_plate(photo, size, wide_source):
    width, height = size
    if width < height:
        # For the tabletop wides, keep the hardware at right within the crop.
        center = (.81, .53) if wide_source else (.53, .5)
        return ImageOps.fit(photo, size, method=Image.Resampling.LANCZOS, centering=center)
    if wide_source:
        return ImageOps.fit(photo, size, method=Image.Resampling.LANCZOS)

    # Match the dark negative space in the opening and closing wide shots.
    picture_width = round(width * .72)
    picture = ImageOps.fit(photo, (picture_width, height), method=Image.Resampling.LANCZOS)
    plate = Image.new("RGB", size, (10, 8, 17))
    start = width - picture_width
    ramp = Image.new("L", (picture_width, 1))
    ramp.putdata([round(255 * min(1, x / (width * .21))) for x in range(picture_width)])
    plate.paste(picture, (start, 0), ramp.resize(picture.size))
    return plate


def film_frame(plate, progress, index):
    width, height = plate.size
    # Alternate gentle push-in and pull-out. Each frame uses fractional coordinates.
    pace = progress if index % 2 == 0 else 1 - progress
    zoom = 1.015 + pace * .045
    crop_w, crop_h = width / zoom, height / zoom
    x = (width - crop_w) * (.48 + .14 * progress)
    y = (height - crop_h) * (.40 + .13 * progress)
    return plate.transform(plate.size, Image.Transform.EXTENT, (x, y, x + crop_w, y + crop_h),
                           Image.Resampling.BILINEAR)


def render(size, ffmpeg, encoder):
    width, height = size
    mobile = width < height
    stem = "hero-showreel-mobile" if mobile else "hero-showreel"
    mp4 = MEDIA / (stem + ".mp4")
    webm = MEDIA / (stem + ".webm")
    rate = "720k" if mobile else "1850k"
    plates = []
    for name, _ in SHOTS:
        with Image.open(MEDIA / (name + ".webp")) as picture:
            plates.append(compose_plate(picture.convert("RGB"), size,
                                        name in {"showreel-identity", "hero-poster"}))
    cmd = [ffmpeg, "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24",
           "-s", f"{width}x{height}", "-r", str(FPS), "-i", "pipe:0", "-an",
           "-c:v", encoder, "-threads", "3", "-b:v", rate, "-g", "48",
           "-pix_fmt", "yuv420p", "-movflags", "+faststart", str(mp4)]
    with subprocess.Popen(cmd, stdin=subprocess.PIPE) as process:
        for i, (_, seconds) in enumerate(SHOTS):
            frame_count = seconds * FPS
            following = film_frame(plates[(i + 1) % len(plates)], 0, (i + 1) % len(plates))
            for number in range(frame_count):
                frame = film_frame(plates[i], number / (frame_count - 1), i)
                if number >= frame_count - DISSOLVE:
                    alpha = (number - frame_count + DISSOLVE + 1) / DISSOLVE
                    frame = Image.blend(frame, following, alpha * alpha * (3 - 2 * alpha))
                process.stdin.write(frame.tobytes())
        process.stdin.close()
        if process.wait() != 0:
            raise RuntimeError("H.264 encoding failed")
    subprocess.run([ffmpeg, "-v", "error", "-y", "-i", str(mp4), "-an",
                    "-c:v", "libvpx-vp9", "-pix_fmt", "yuv420p", "-threads", "4",
                    "-deadline", "realtime", "-cpu-used", "6", "-row-mt", "1",
                    "-b:v", "0", "-crf", "36" if mobile else "34", "-g", "48",
                    str(webm)], check=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--h264-encoder", default="libx264", choices=["libx264", "libopenh264"])
    args = parser.parse_args()
    binary = os.environ.get("FFMPEG") or shutil.which("ffmpeg")
    if not binary:
        parser.error("Install FFmpeg or set FFMPEG to its executable.")
    with concurrent.futures.ThreadPoolExecutor(max_workers=2) as pool:
        jobs = [pool.submit(render, size, binary, args.h264_encoder)
                for size in [(1920, 1080), (540, 960)]]
        for job in jobs:
            job.result()
