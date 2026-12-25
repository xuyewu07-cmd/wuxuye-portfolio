/* 作品数据 —— 增删作品只需要改这个文件。
   video 项：
     - bvid：B 站 BV 号（如 "BV1vAW76qEBC"）；填写后优先用 B 站播放器嵌入，留空则回退播放本地 src
     - biliPage：可选，多 P 投稿时填对应分 P 号（默认 1）
     - src：本地视频路径 assets/works/video/*.mp4（未填 bvid 时作为兜底）
     - poster：封面图 assets/works/poster/*.jpg
   image 项：src 指向 assets/works/design/*.jpg
   修改后刷新页面即可，作品区、分类导航与灯箱会自动更新。 */
window.WORK_CATEGORIES = [
  {
    "id": "feed",
    "name": "信息流",
    "en": "PERFORMANCE",
    "desc": "竖屏信息流，前三秒抓住注意力。",
    "layout": "vertical",
    "items": [
      {
        "id": "feed-trashbag",
        "kind": "video",
        "title": "垃圾袋",
        "en": "TRASH BAG",
        "meta": "竖屏 / 投放",
        "duration": "00:11",
        "ratio": "9 / 16",
        "width": 900,
        "height": 1600,
        "poster": "assets/works/poster/feed-trashbag.jpg",
        "src": "assets/works/video/feed-trashbag.mp4",
        "bvid": "BV1Y7SuzxELN"
      },
      {
        "id": "feed-laundry",
        "kind": "video",
        "title": "洗衣液",
        "en": "LAUNDRY",
        "meta": "竖屏 / 投放",
        "duration": "00:18",
        "ratio": "9 / 16",
        "width": 900,
        "height": 1600,
        "poster": "assets/works/poster/feed-laundry.jpg",
        "src": "assets/works/video/feed-laundry.mp4",
        "bvid": "BV1Y7SuzxEj2"
      },
      {
        "id": "feed-bread",
        "kind": "video",
        "title": "面包",
        "en": "BREAD",
        "meta": "竖屏 / 投放",
        "duration": "00:13",
        "ratio": "9 / 16",
        "width": 900,
        "height": 1600,
        "poster": "assets/works/poster/feed-bread.jpg",
        "src": "assets/works/video/feed-bread.mp4",
        "bvid": "BV1V7Suz4E5P"
      }
    ]
  },
  {
    "id": "talk",
    "name": "口播",
    "en": "TALKING HEAD",
    "desc": "人物口播与产品卖点，字幕与信息密度。",
    "layout": "vertical",
    "items": [
      {
        "id": "talk-01",
        "kind": "video",
        "title": "11 月 29 日",
        "en": "NOV 29",
        "meta": "口播 / 字幕",
        "duration": "00:40",
        "ratio": "9 / 16",
        "width": 900,
        "height": 1600,
        "poster": "assets/works/poster/talk-01.jpg",
        "src": "assets/works/video/talk-01.mp4",
        "bvid": "BV1YESuzRExz"
      }
    ]
  },
  {
    "id": "aigc",
    "name": "AIGC",
    "en": "AI FILM",
    "desc": "AI 生成画面与实拍素材的混剪实验。",
    "layout": "three",
    "items": [
      {
        "id": "aigc-01",
        "kind": "video",
        "title": "AI 短片 01",
        "en": "AIGC 01",
        "meta": "AIGC / 剪辑",
        "duration": "01:08",
        "ratio": "16 / 9",
        "width": 1600,
        "height": 900,
        "poster": "assets/works/poster/aigc-01.jpg",
        "src": "assets/works/video/aigc-01.mp4",
        "bvid": "BV1LRWy6mEPY"
      },
      {
        "id": "aigc-02",
        "kind": "video",
        "title": "AI 短片 02",
        "en": "AIGC 02",
        "meta": "AIGC / 剪辑",
        "duration": "01:35",
        "ratio": "16 / 9",
        "width": 1600,
        "height": 900,
        "poster": "assets/works/poster/aigc-02.jpg",
        "src": "assets/works/video/aigc-02.mp4",
        "bvid": "BV1DaWj6ZEFr"
      },
      {
        "id": "aigc-03",
        "kind": "video",
        "title": "最后一颗子弹",
        "en": "THE LAST BULLET",
        "meta": "AIGC / 叙事短片",
        "duration": "02:45",
        "ratio": "16 / 9",
        "width": 1600,
        "height": 900,
        "poster": "assets/works/poster/aigc-03.jpg",
        "src": "assets/works/video/aigc-03.mp4",
        "bvid": "BV1qSSuzeEU4"
      }
    ]
  },
  {
    "id": "ae",
    "name": "AE 特效",
    "en": "MOTION GRAPHICS",
    "desc": "片头、转场与动态图形。",
    "layout": "three",
    "items": [
      {
        "id": "ae-main",
        "kind": "video",
        "title": "AE 成片",
        "en": "MOTION REEL",
        "meta": "包装 / 合成",
        "duration": "01:09",
        "ratio": "16 / 9",
        "width": 1600,
        "height": 900,
        "poster": "assets/works/poster/ae-main.jpg",
        "src": "assets/works/video/ae-main.mp4",
        "bvid": "BV1iXSuzaEmJ"
      },
      {
        "id": "ae-title1",
        "kind": "video",
        "title": "片头 01",
        "en": "TITLE 01",
        "meta": "片头 / 特效",
        "duration": "00:16",
        "ratio": "16 / 9",
        "width": 1600,
        "height": 900,
        "poster": "assets/works/poster/ae-title1.jpg",
        "src": "assets/works/video/ae-title1.mp4",
        "bvid": "BV17QSuzAEwC"
      },
      {
        "id": "ae-title2",
        "kind": "video",
        "title": "片头 02",
        "en": "TITLE 02",
        "meta": "片头 / 合成",
        "duration": "00:14",
        "ratio": "16 / 9",
        "width": 1600,
        "height": 900,
        "poster": "assets/works/poster/ae-title2.jpg",
        "src": "assets/works/video/ae-title2.mp4",
        "bvid": "BV1aESuzRER1"
      }
    ]
  },
  {
    "id": "campus",
    "name": "校园综艺",
    "en": "CAMPUS SHOW",
    "desc": "10 分钟校园综艺，从素材整理到成片。",
    "layout": "feature",
    "items": [
      {
        "id": "campus-01",
        "kind": "video",
        "title": "校园宿舍王者争霸赛",
        "en": "CAMPUS DORM KING",
        "meta": "综艺 / 剪辑 · 调色",
        "duration": "10:41",
        "ratio": "16 / 9",
        "width": 1600,
        "height": 900,
        "poster": "assets/works/poster/campus-01.jpg",
        "src": "assets/works/video/campus-01.mp4",
        "bvid": "BV197SuzxEE3"
      }
    ]
  },
  {
    "id": "mood",
    "name": "情绪短片",
    "en": "MOOD FILM",
    "desc": "不靠台词，用切点、留白与音乐推进。",
    "layout": "two",
    "items": [
      {
        "id": "mood-timeline",
        "kind": "video",
        "title": "Timeline 01",
        "en": "MOOD TIMELINE",
        "meta": "情绪 / 剪辑",
        "duration": "00:25",
        "ratio": "16 / 9",
        "width": 1600,
        "height": 900,
        "poster": "assets/works/poster/mood-timeline.jpg",
        "src": "assets/works/video/mood-timeline.mp4",
        "bvid": "BV1YESuzdETm"
      },
      {
        "id": "mood-quickcut",
        "kind": "video",
        "title": "快切",
        "en": "QUICK CUT",
        "meta": "情绪 / 节奏",
        "duration": "00:08",
        "ratio": "16 / 9",
        "width": 1600,
        "height": 900,
        "poster": "assets/works/poster/mood-quickcut.jpg",
        "src": "assets/works/video/mood-quickcut.mp4",
        "bvid": "BV1XESuzREv8"
      }
    ]
  },
  {
    "id": "board",
    "name": "文创设计",
    "en": "CULTURAL PRODUCT",
    "desc": "「安澜镇灵」文创视觉系统，四张展板。",
    "layout": "board",
    "items": [
      {
        "id": "board-anlan-01",
        "kind": "image",
        "title": "安澜镇灵 01",
        "en": "ANLAN 01",
        "meta": "文创 / 展板",
        "duration": "",
        "ratio": "1273 / 1800",
        "width": 1273,
        "height": 1800,
        "src": "assets/works/design/board-anlan-01.jpg"
      },
      {
        "id": "board-anlan-02",
        "kind": "image",
        "title": "安澜镇灵 02",
        "en": "ANLAN 02",
        "meta": "文创 / 展板",
        "duration": "",
        "ratio": "1273 / 1800",
        "width": 1273,
        "height": 1800,
        "src": "assets/works/design/board-anlan-02.jpg"
      },
      {
        "id": "board-anlan-03",
        "kind": "image",
        "title": "安澜镇灵 03",
        "en": "ANLAN 03",
        "meta": "文创 / 展板",
        "duration": "",
        "ratio": "1273 / 1800",
        "width": 1273,
        "height": 1800,
        "src": "assets/works/design/board-anlan-03.jpg"
      },
      {
        "id": "board-anlan-04",
        "kind": "image",
        "title": "安澜镇灵 04",
        "en": "ANLAN 04",
        "meta": "文创 / 展板",
        "duration": "",
        "ratio": "1273 / 1800",
        "width": 1273,
        "height": 1800,
        "src": "assets/works/design/board-anlan-04.jpg"
      }
    ]
  },
  {
    "id": "poster",
    "name": "海报设计",
    "en": "POSTER DESIGN",
    "desc": "节日、产品与课程海报。",
    "layout": "poster",
    "items": [
      {
        "id": "poster-skincare",
        "kind": "image",
        "title": "护肤海报",
        "en": "SKINCARE",
        "meta": "产品 / 静物",
        "duration": "",
        "ratio": "1273 / 1800",
        "width": 1200,
        "height": 1800,
        "src": "assets/works/design/poster-skincare.jpg"
      },
      {
        "id": "poster-qingming",
        "kind": "image",
        "title": "清明",
        "en": "QINGMING",
        "meta": "节日 / 插画",
        "duration": "",
        "ratio": "1273 / 1800",
        "width": 1273,
        "height": 1800,
        "src": "assets/works/design/poster-qingming.jpg"
      },
      {
        "id": "poster-lantern-01",
        "kind": "image",
        "title": "元宵 01",
        "en": "LANTERN 01",
        "meta": "节日 / 字体",
        "duration": "",
        "ratio": "1273 / 1800",
        "width": 1273,
        "height": 1800,
        "src": "assets/works/design/poster-lantern-01.jpg"
      },
      {
        "id": "poster-lantern-02",
        "kind": "image",
        "title": "元宵 02",
        "en": "LANTERN 02",
        "meta": "节日 / 合成",
        "duration": "",
        "ratio": "1273 / 1800",
        "width": 1273,
        "height": 1800,
        "src": "assets/works/design/poster-lantern-02.jpg"
      },
      {
        "id": "poster-lantern-03",
        "kind": "image",
        "title": "元宵 03",
        "en": "LANTERN 03",
        "meta": "节日 / 版式",
        "duration": "",
        "ratio": "1273 / 1800",
        "width": 1273,
        "height": 1800,
        "src": "assets/works/design/poster-lantern-03.jpg"
      },
      {
        "id": "poster-lantern-04",
        "kind": "image",
        "title": "元宵 04",
        "en": "LANTERN 04",
        "meta": "节日 / 插画",
        "duration": "",
        "ratio": "1273 / 1800",
        "width": 1273,
        "height": 1800,
        "src": "assets/works/design/poster-lantern-04.jpg"
      },
      {
        "id": "poster-lantern-05",
        "kind": "image",
        "title": "元宵 05",
        "en": "LANTERN 05",
        "meta": "节日 / 合成",
        "duration": "",
        "ratio": "1273 / 1800",
        "width": 1273,
        "height": 1800,
        "src": "assets/works/design/poster-lantern-05.jpg"
      }
    ]
  }
];
