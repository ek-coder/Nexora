import os
import math
import subprocess
import cv2
import numpy as np
import imageio_ffmpeg

# ==============================================================================
# Render a seamless 8-second, 1280x720, 30fps looping hero product video (H.264)
# focused purely on the flagship headphones banner with gentle floating parallax,
# pulsing cobalt/amber rim light, subtle acoustic halo rings, and bokeh particles.
# ==============================================================================

OUT_DIR = os.path.join("public", "videos")
os.makedirs(OUT_DIR, exist_ok=True)
RAW_PATH = os.path.join(OUT_DIR, "hero-loop-raw.mp4")
FINAL_PATH = os.path.join(OUT_DIR, "hero-loop.mp4")
BANNER_PATH = os.path.join("public", "images", "banners", "hero-audio.jpg")

W, H = 1280, 720
FPS = 30
DURATION_SEC = 8
TOTAL_FRAMES = FPS * DURATION_SEC


def main():
    img = cv2.imread(BANNER_PATH)
    if img is None:
        raise FileNotFoundError(f"Missing banner: {BANNER_PATH}")

    # Scale slightly above 1.0 so gentle camera drift never exposes black edges
    ih, iw = img.shape[:2]
    scale = max((W * 1.08) / iw, (H * 1.08) / ih)
    base = cv2.resize(img, (int(iw * scale), int(ih * scale)), interpolation=cv2.INTER_AREA)
    bh, bw = base.shape[:2]

    # Deterministic floating studio dust particles around the headphones (right half)
    rng = np.random.default_rng(7)
    n_particles = 26
    px_base = rng.uniform(W * 0.48, W * 0.96, n_particles)
    py_base = rng.uniform(0.08 * H, 0.92 * H, n_particles)
    p_radius = rng.integers(1, 4, n_particles)
    p_cycles = rng.integers(1, 3, n_particles)
    p_phase = rng.uniform(0, 2 * math.pi, n_particles)
    p_is_amber = rng.random(n_particles) > 0.72

    # Precompute ambient light fields centered on the headphones
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    dist = np.sqrt(((xx - W * 0.715) / (W * 0.24)) ** 2 + ((yy - H * 0.48) / (H * 0.36)) ** 2)
    glow_blue = np.exp(-(dist ** 2))
    glow_amber = np.exp(-(((xx - W * 0.81) / (W * 0.14)) ** 2 + ((yy - H * 0.56) / (H * 0.18)) ** 2))

    writer = cv2.VideoWriter(RAW_PATH, cv2.VideoWriter_fourcc(*"mp4v"), FPS, (W, H))

    for f in range(TOTAL_FRAMES):
        # Periodic angle guarantees frame N seamlessly loops into frame 0
        theta = 2.0 * math.pi * (f / TOTAL_FRAMES)

        # Gentle breathing zoom + subtle horizontal/vertical studio float
        zoom = 1.0 + 0.032 * (0.5 - 0.5 * math.cos(theta))
        cw, ch = int(W / zoom), int(H / zoom)
        max_x = max(1, bw - cw)
        max_y = max(1, bh - ch)
        px = int(max_x * (0.5 + 0.25 * math.sin(theta)))
        py = int(max_y * (0.5 + 0.20 * math.cos(theta)))

        frame = cv2.resize(base[py : py + ch, px : px + cw], (W, H), interpolation=cv2.INTER_LINEAR).astype(np.float32)

        # Pulsing studio rim light (BGR order)
        b_amp = 18.0 * (0.5 + 0.5 * math.sin(theta))
        a_amp = 12.0 * (0.5 + 0.5 * math.cos(theta * 2.0))
        frame[:, :, 0] += glow_blue * b_amp * 1.15
        frame[:, :, 1] += glow_blue * b_amp * 0.45 + glow_amber * a_amp * 0.65
        frame[:, :, 2] += glow_amber * a_amp * 1.05

        frame = np.clip(frame, 0, 255).astype(np.uint8)

        # Subtle expanding acoustic wave ring echoing softly behind headphones
        ring_overlay = frame.copy()
        for r_offset in (0.0, 0.5):
            prog = ((f / TOTAL_FRAMES) + r_offset) % 1.0
            radius = int(115 + prog * 235)
            alpha = 0.16 * (1.0 - prog)
            if alpha > 0.01:
                tmp = frame.copy()
                cv2.circle(tmp, (int(W * 0.715), int(H * 0.48)), radius, (235, 130, 50), 2, lineType=cv2.LINE_AA)
                cv2.addWeighted(tmp, alpha, ring_overlay, 1.0 - alpha, 0, ring_overlay)
        frame = ring_overlay

        # Drifting bokeh particles
        p_overlay = frame.copy()
        for i in range(n_particles):
            angle = theta * int(p_cycles[i]) + p_phase[i]
            cx = int(px_base[i] + math.sin(angle) * 14)
            cy = int((py_base[i] + math.cos(angle) * 18) % H)
            color = (11, 158, 245) if p_is_amber[i] else (235, 130, 65)
            cv2.circle(p_overlay, (cx, cy), int(p_radius[i]), color, -1, lineType=cv2.LINE_AA)
        cv2.addWeighted(p_overlay, 0.30, frame, 0.70, 0, frame)

        writer.write(frame)

    writer.release()

    ffmpeg_exe = imageio_ffmpeg.get_ffmpeg_exe()
    subprocess.run(
        [
            ffmpeg_exe,
            "-y",
            "-i", RAW_PATH,
            "-c:v", "libx264",
            "-preset", "medium",
            "-crf", "23",
            "-pix_fmt", "yuv420p",
            "-movflags", "+faststart",
            "-an",
            FINAL_PATH,
        ],
        check=True,
    )
    os.remove(RAW_PATH)
    size_mb = os.path.getsize(FINAL_PATH) / (1024 * 1024)
    print(f"Created {FINAL_PATH} ({size_mb:.2f} MB)")


if __name__ == "__main__":
    main()
