import os
import math
import subprocess
import cv2
import numpy as np
import imageio_ffmpeg

# ==============================================================================
# Render a seamless 8-second, 1280x720, 30fps looping headphones hero video
# featuring cinematic swirling cool-blue (left) & warm-amber (right) studio
# smoke, breathing rim lighting, subtle floating parallax, and glowing embers.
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


def make_smooth_noise(grid_w, grid_h, seed):
    """Generate a smooth periodic low-frequency noise tile for organic smoke."""
    rng = np.random.default_rng(seed)
    small = rng.random((grid_h, grid_w), dtype=np.float32)
    # Tile 2x2 lightly or wrap-pad before upscaling so scrolling wraps seamlessly
    padded = np.tile(small, (3, 3))
    up = cv2.resize(padded, (W * 3, H * 3), interpolation=cv2.INTER_CUBIC)
    up = cv2.GaussianBlur(up, (0, 0), sigmaX=18, sigmaY=14)
    return up


def build_smoke_layer(seed):
    """Combine 3 octaves of soft noise into billowy volumetric smoke texture."""
    n1 = make_smooth_noise(8, 5, seed)
    n2 = make_smooth_noise(14, 9, seed + 17)
    n3 = make_smooth_noise(22, 13, seed + 41)
    combined = 0.55 * n1 + 0.30 * n2 + 0.15 * n3
    # Sharpen wispy contrast so smoke forms silky ribbons instead of flat fog
    combined = np.clip((combined - 0.42) * 2.4, 0.0, 1.0)
    return combined * combined


def sample_periodic(tex, shift_x, shift_y):
    """Crop a WxH window from a 3x3-tiled texture so shifts loop seamlessly."""
    sx = int(shift_x) % W
    sy = int(shift_y) % H
    return tex[H + sy : 2 * H + sy, W + sx : 2 * W + sx]


def main():
    img = cv2.imread(BANNER_PATH)
    if img is None:
        raise FileNotFoundError(f"Missing banner: {BANNER_PATH}")

    ih, iw = img.shape[:2]
    scale = max((W * 1.08) / iw, (H * 1.08) / ih)
    base = cv2.resize(img, (int(iw * scale), int(ih * scale)), interpolation=cv2.INTER_AREA)
    bh, bw = base.shape[:2]

    # Enhance base hero contrast slightly so black leather & metal gleam
    base_f = base.astype(np.float32)
    base_f = np.clip((base_f - 10.0) * 1.08 + 6.0, 0, 255)
    base = base_f.astype(np.uint8)

    # Precompute two rich volumetric smoke textures (blue drift & amber drift)
    smoke_a = build_smoke_layer(11)
    smoke_b = build_smoke_layer(73)

    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    xn = xx / W
    yn = yy / H

    # Spatial masks: cool blue smoke hugs behind/left of earcups; warm amber curls right/bottom
    blue_mask = np.exp(-(((xn - 0.57) / 0.24) ** 2 + ((yn - 0.56) / 0.36) ** 2))
    blue_mask += 0.55 * np.exp(-(((xn - 0.72) / 0.18) ** 2 + ((yn - 0.36) / 0.26) ** 2))
    blue_mask = np.clip(blue_mask, 0.0, 1.0)

    amber_mask = np.exp(-(((xn - 0.87) / 0.19) ** 2 + ((yn - 0.58) / 0.36) ** 2))
    amber_mask += 0.45 * np.exp(-(((xn - 0.79) / 0.14) ** 2 + ((yn - 0.78) / 0.22) ** 2))
    amber_mask = np.clip(amber_mask, 0.0, 1.0)

    # Keep the far-left headline zone calm & dark for ultra-crisp text contrast
    text_safe = np.clip((xn - 0.28) / 0.26, 0.0, 1.0)
    blue_mask *= text_safe
    amber_mask *= text_safe

    # Warm amber rim highlight hugging the right earcup silhouette
    rim_amber = np.exp(-(((xn - 0.79) / 0.085) ** 2 + ((yn - 0.53) / 0.18) ** 2))

    # Floating glowing dust/ember motes
    rng = np.random.default_rng(19)
    n_motes = 34
    mx_base = rng.uniform(W * 0.44, W * 0.97, n_motes)
    my_base = rng.uniform(0.06 * H, 0.94 * H, n_motes)
    m_rad = rng.integers(1, 4, n_motes)
    m_cycles = rng.integers(1, 3, n_motes)
    m_phase = rng.uniform(0, 2 * math.pi, n_motes)
    m_amber = rng.random(n_motes) > 0.48

    writer = cv2.VideoWriter(RAW_PATH, cv2.VideoWriter_fourcc(*"mp4v"), FPS, (W, H))

    for f in range(TOTAL_FRAMES):
        t = f / TOTAL_FRAMES
        theta = 2.0 * math.pi * t

        # Subtle floating dolly zoom & drift (strictly periodic for seamless loop)
        zoom = 1.0 + 0.036 * (0.5 - 0.5 * math.cos(theta))
        cw, ch = int(W / zoom), int(H / zoom)
        px = int(max(1, bw - cw) * (0.5 + 0.24 * math.sin(theta)))
        py = int(max(1, bh - ch) * (0.5 + 0.18 * math.cos(theta)))
        frame = cv2.resize(base[py : py + ch, px : px + cw], (W, H), interpolation=cv2.INTER_LINEAR).astype(np.float32)

        # Dual scrolling smoke ribbons — integer multiples of W/H loop cleanly
        s_blue = sample_periodic(
            smoke_a,
            shift_x=-t * W * 1.0,
            shift_y=t * H * 1.0 + math.sin(theta) * 35.0,
        )
        s_amber = sample_periodic(
            smoke_b,
            shift_x=t * W * 1.0 + math.cos(theta) * 40.0,
            shift_y=-t * H * 1.0,
        )

        # Gentle breathing intensity
        b_pulse = 0.85 + 0.15 * math.sin(theta)
        a_pulse = 0.85 + 0.15 * math.cos(theta * 2.0)

        blue_cloud = s_blue * blue_mask * b_pulse
        amber_cloud = s_amber * amber_mask * a_pulse

        # Screen-style additive lighting (BGR order) for silky luminous smoke
        # Electric cobalt blue: BGR = (235, 115, 38)
        frame[:, :, 0] += blue_cloud * 155.0
        frame[:, :, 1] += blue_cloud * 78.0
        frame[:, :, 2] += blue_cloud * 26.0

        # Warm smoky amber/gold: BGR = (22, 138, 245)
        frame[:, :, 0] += amber_cloud * 18.0
        frame[:, :, 1] += amber_cloud * 112.0 + rim_amber * 18.0 * a_pulse
        frame[:, :, 2] += amber_cloud * 198.0 + rim_amber * 32.0 * a_pulse

        frame = np.clip(frame, 0, 255).astype(np.uint8)

        # Drifting bokeh sparks/embers catching the blue & amber smoke light
        overlay = frame.copy()
        for i in range(n_motes):
            ang = theta * int(m_cycles[i]) + m_phase[i]
            cx = int(mx_base[i] + math.sin(ang) * 18)
            cy = int((my_base[i] + math.cos(ang * 1.0) * 22) % H)
            col = (24, 152, 252) if m_amber[i] else (240, 145, 70)
            cv2.circle(overlay, (cx, cy), int(m_rad[i]), col, -1, lineType=cv2.LINE_AA)
        cv2.addWeighted(overlay, 0.34, frame, 0.66, 0, frame)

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
    print(f"Created smoky {FINAL_PATH} ({size_mb:.2f} MB)")


if __name__ == "__main__":
    main()
