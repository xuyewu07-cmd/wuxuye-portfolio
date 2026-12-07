import os
import subprocess
import time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, '作品集')
OUT = os.path.join(ROOT, 'assets', 'works', 'video')
FF = os.environ.get('FFMPEG', 'ffmpeg')
os.makedirs(OUT, exist_ok=True)

# slug, relative source, orientation, long-form
ITEMS = [
    ('campus-01', r'校园综艺\校园宿舍王者争霸赛.mp4', 'landscape', True),
    ('mood-timeline', r'情绪视频\Timeline 1.mov', 'landscape', False),
    ('mood-quickcut', r'情绪视频\快切.mp4', 'landscape', False),
    ('feed-trashbag', r'信息流\信息流垃圾袋.mp4', 'vertical', False),
    ('feed-laundry', r'信息流\洗衣液.mp4', 'vertical', False),
    ('feed-bread', r'信息流\面包.mp4', 'vertical', False),
    ('talk-01', r'口播\11月29日.mp4', 'vertical', False),
    ('ae-main', r'AE特效\成片.mp4', 'landscape', False),
    ('ae-title1', r'AE特效\片头1.mp4', 'landscape', False),
    ('ae-title2', r'AE特效\片头2.mp4', 'landscape', False),
    ('aigc-01', r'aigc\Bb10-20-006-0027.mp4', 'landscape', False),
    ('aigc-02', r'aigc\短片.mp4', 'landscape', False),
]

def build(slug, rel, orientation, long):
    src = os.path.join(SRC, rel)
    out = os.path.join(OUT, slug + '.mp4')
    if long:
        vf = 'scale=-2:720:flags=lanczos,format=yuv420p'
        crf, maxrate, buf, audio = '27', '1100k', '2200k', '96k'
    elif orientation == 'vertical':
        vf = ("scale='min(1080,iw)':'min(1920,ih)':force_original_aspect_ratio=decrease:force_divisible_by=2,"
              "format=yuv420p")
        crf, maxrate, buf, audio = '23', '4000k', '8000k', '128k'
    else:
        vf = ("scale='min(1920,iw)':'min(1080,ih)':force_original_aspect_ratio=decrease:force_divisible_by=2,"
              "format=yuv420p")
        crf, maxrate, buf, audio = '23', '8000k', '16000k', '160k'
    cmd = [
        FF, '-y', '-hide_banner', '-loglevel', 'error', '-nostdin',
        '-i', src,
        '-map', '0:v:0', '-map', '0:a:0?',
        '-vf', vf,
        '-c:v', 'libx264', '-profile:v', 'high', '-level', '4.2', '-preset', 'veryfast',
        '-crf', crf, '-maxrate', maxrate, '-bufsize', buf,
        '-g', '60', '-keyint_min', '60', '-sc_threshold', '0',
        '-c:a', 'aac', '-b:a', audio, '-ac', '2', '-ar', '48000',
        '-sn', '-dn', '-map_metadata', '-1',
        '-movflags', '+faststart',
        out,
    ]
    t0 = time.time()
    r = subprocess.run(cmd, capture_output=True, text=True, encoding='utf-8', errors='replace')
    if r.returncode != 0:
        print('FAIL', slug, r.stderr[-800:], flush=True)
        return False
    print(f'DONE {slug}  {round(os.path.getsize(out)/1024/1024,1)} MB  {round(time.time()-t0)}s', flush=True)
    return True

t0 = time.time()
for item in ITEMS:
    print('START', item[0], flush=True)
    build(*item)
print('ALL DONE', round(time.time() - t0), 's', flush=True)
