import os
import subprocess
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, '作品集')
FF = os.environ.get('FFMPEG', 'ffmpeg')
POSTER = os.path.join(ROOT, 'assets', 'works', 'poster')
DESIGN = os.path.join(ROOT, 'assets', 'works', 'design')
os.makedirs(POSTER, exist_ok=True)
os.makedirs(DESIGN, exist_ok=True)

# slug, source (relative), timestamp, orientation
VIDEO_POSTERS = [
    ('campus-01', r'校园综艺\校园宿舍王者争霸赛.mp4', 300, 'landscape'),
    ('mood-timeline', r'情绪视频\Timeline 1.mov', 3, 'landscape'),
    ('mood-quickcut', r'情绪视频\快切.mp4', 3, 'landscape'),
    ('feed-trashbag', r'信息流\信息流垃圾袋.mp4', 6, 'vertical'),
    ('feed-laundry', r'信息流\洗衣液.mp4', 3, 'vertical'),
    ('feed-bread', r'信息流\面包.mp4', 6, 'vertical'),
    ('talk-01', r'口播\11月29日.mp4', 18, 'vertical'),
    ('ae-main', r'AE特效\成片.mp4', 25, 'landscape'),
    ('ae-title1', r'AE特效\片头1.mp4', 8, 'landscape'),
    ('ae-title2', r'AE特效\片头2.mp4', 11, 'landscape'),
    ('aigc-01', r'aigc\Bb10-20-006-0027.mp4', 55, 'landscape'),
    ('aigc-02', r'aigc\短片.mp4', 40, 'landscape'),
]

def ff(args):
    r = subprocess.run([FF, '-y', '-hide_banner', '-loglevel', 'error'] + args,
                       capture_output=True, text=True, encoding='utf-8', errors='replace')
    if r.returncode != 0:
        print('FAIL', args[-1], r.stderr[-500:])
    return r.returncode == 0

for slug, rel, t, orientation in VIDEO_POSTERS:
    out = os.path.join(POSTER, slug + '.jpg')
    vf = 'scale=1600:-2' if orientation == 'landscape' else 'scale=-2:1600'
    ok = ff(['-ss', str(t), '-i', os.path.join(SRC, rel), '-frames:v', '1', '-vf', vf, '-q:v', '3', out])
    if ok:
        print('poster', slug, round(os.path.getsize(out) / 1024), 'KB')

# cinematic hero still from the mood film
hero = os.path.join(ROOT, 'assets', 'works', 'hero.jpg')
ff(['-ss', '18', '-i', os.path.join(SRC, r'情绪视频\Timeline 1.mov'), '-frames:v', '1',
    '-vf', 'scale=1920:-2', '-q:v', '3', hero])
print('hero', round(os.path.getsize(hero) / 1024), 'KB')

# design stills
DESIGNS = [
    ('poster-skincare', r'海报设计\微信图片_20250915171329_47_210.jpg', 1800),
    ('poster-qingming', r'海报设计\清明 结课作业.jpg', 1800),
    ('poster-lantern-01', r'海报设计\元宵节海报设计\元宵海报1 拷贝.jpg', 1800),
    ('poster-lantern-02', r'海报设计\元宵节海报设计\元宵海报2 拷贝.jpg', 1800),
    ('poster-lantern-03', r'海报设计\元宵节海报设计\元宵海报3 拷贝.jpg', 1800),
    ('poster-lantern-04', r'海报设计\元宵节海报设计\元宵海报4 拷贝.jpg', 1800),
    ('poster-lantern-05', r'海报设计\元宵节海报设计\元宵海报5 拷贝.jpg', 1800),
    ('board-anlan-01', r'文创设计\画板 1.png', 1800),
    ('board-anlan-02', r'文创设计\画板 2.png', 1800),
    ('board-anlan-03', r'文创设计\画板 3.png', 1800),
    ('board-anlan-04', r'文创设计\画板 4.png', 1800),
]
for slug, rel, long_edge in DESIGNS:
    src = os.path.join(SRC, rel)
    im = Image.open(src).convert('RGB')
    im.thumbnail((long_edge, long_edge), Image.LANCZOS)
    out = os.path.join(DESIGN, slug + '.jpg')
    im.save(out, quality=86, optimize=True, progressive=True)
    print('design', slug, im.size, round(os.path.getsize(out) / 1024), 'KB')
