registry["dalat/sunny/01-ga-da-lat"].areas = [
  {
    "id": "z01",
    "title": "Ga Đà Lạt",
    "size": [5200, 900],
    "surfaces": [
      {
        "id": "forecourt_and_left_platform",
        "type": "solid",
        "points": [
          [0, 480],
          [2160, 480]
        ]
      },
      {
        "id": "left_arch_deck",
        "type": "one_way",
        "points": [
          [2160, 480],
          [2640, 480]
        ]
      },
      {
        "id": "right_platform",
        "type": "one_way",
        "points": [
          [2840, 480],
          [3320, 480]
        ]
      },
      {
        "id": "lower_lane",
        "type": "solid",
        "points": [
          [2160, 640],
          [3340, 640],
          [3360, 640],
          [3418, 614],
          [3524, 570],
          [3648, 533],
          [3754, 493],
          [3837, 454],
          [3890, 432],
          [3938, 423],
          [4024, 423],
          [4060, 428],
          [4070, 448],
          [4082, 469],
          [4096, 486],
          [4120, 494]
        ]
      },
      {
        "id": "coach_roof",
        "type": "solid",
        "points": [
          [2135, 320],
          [2162, 291],
          [2511, 291],
          [2537, 320]
        ],
        "bottom": 480,
        "draw_terrain": false
      },
      {
        "id": "freight_roof",
        "type": "solid",
        "points": [
          [2860, 320],
          [2889, 291],
          [3275, 291],
          [3304, 320]
        ],
        "bottom": 480,
        "draw_terrain": false
      },
      {
        "id": "pine_branch",
        "type": "one_way",
        "points": [
          [3997, 280],
          [4120, 280]
        ]
      },
      {
        "id": "exit_slope",
        "type": "solid",
        "points": [
          [4120, 494],
          [4169, 497],
          [4225, 512],
          [4320, 536],
          [4360, 559],
          [4415, 600],
          [4457, 600],
          [4490, 621],
          [4525, 623],
          [4563, 623],
          [4612, 622],
          [4710, 627],
          [4835, 633],
          [4990, 636],
          [5138, 640],
          [5200, 640]
        ]
      },
      {
        "id": "pine_grass_ledge",
        "type": "one_way",
        "points": [
          [4181, 425],
          [4322, 425]
        ]
      },
      {
        "id": "canopy_roof",
        "type": "one_way",
        "points": [
          [1047, 244],
          [1203, 179],
          [1372, 179],
          [1512, 242]
        ]
      },
      {
        "id": "trolley",
        "type": "solid",
        "points": [
          [1979, 431],
          [2121, 431]
        ],
        "bottom": 480
      }
    ],
    "props": [],
    "parallax": [
      {
        "texture": "background/sky-loop-1920.png",
        "motion": 0.03,
        "y": 0,
        "size": [1920, 724]
      },
      {
        "texture": "background/mountains-loop-1920.png",
        "motion": 0.12,
        "y": 0,
        "size": [1920, 724]
      },
      {
        "texture": "background/forest-loop-1920.png",
        "motion": 0.25,
        "y": 0,
        "size": [1920, 724]
      }
    ],
    "cave": false,
    "enemies": [
      {
        "feet": [1720, 480],
        "id": "z01:waiting",
        "kind": "slime",
        "levels": [
          "easy",
          "medium",
          "hard"
        ],
        "patrol": 80
      },
      {
        "feet": [2730, 640],
        "id": "z01:arch_entry",
        "kind": "slime",
        "levels": [
          "easy",
          "medium",
          "hard"
        ],
        "patrol": 30
      },
      {
        "feet": [4630, 623],
        "id": "z01:yard_exit",
        "kind": "slime",
        "levels": [
          "easy",
          "medium",
          "hard"
        ],
        "patrol": 36
      },
      {
        "feet": [1900, 480],
        "id": "z01:coach_approach",
        "kind": "slime",
        "levels": [
          "hard"
        ],
        "patrol": 40
      },
      {
        "feet": [3130, 291],
        "id": "z01:freight_roof",
        "kind": "slime",
        "levels": [
          "medium",
          "hard"
        ],
        "patrol": 60
      },
      {
        "feet": [3100, 640],
        "id": "z01:under_right_arch",
        "kind": "slime",
        "levels": [
          "hard"
        ],
        "patrol": 45
      }
    ],
    "traps": [],
    "portals": [
      {
        "id": "main_1",
        "at": [5200, 640],
        "target": "z02",
        "landing": [48, 640],
        "auto": true
      }
    ],
    "chests": [
      {
        "feet": [4084, 280],
        "id": "z01:pine_chest",
        "rarity": "common",
        "type": "golden_chest",
        "style": "universal",
        "requires_defeats": ["z01:freight_roof","z01:arch_entry","z01:under_right_arch"]
      }
    ],
    "objects": [
      {
        "feet": [1270, 480],
        "flip": true,
        "levels": ["easy", "medium"],
        "hits": 1,
        "id": "z01:box0",
        "kind": "box",
        "surface": "forecourt_and_left_platform",
        "type": "box"
      },
      {
        "feet": [2990, 291],
        "hits": 1,
        "id": "z01:box1",
        "kind": "box",
        "surface": "freight_roof",
        "type": "box"
      },
      {
        "feet": [2384, 640],
        "flip": true,
        "hits": 1,
        "id": "z01:box2",
        "kind": "box",
        "surface": "lower_lane",
        "type": "box"
      },
      {
        "feet": [2328, 640],
        "hits": 1,
        "id": "z01:box3",
        "kind": "box",
        "surface": "lower_lane",
        "type": "box"
      },
      {
        "kind": "box",
        "hits": 1,
        "surface": "forecourt_and_left_platform",
        "id": "z01:box4",
        "feet": [1214, 480],
        "levels": ["easy", "medium"],
        "type": "box"
      },
      {
        "kind": "box",
        "hits": 1,
        "surface": "forecourt_and_left_platform",
        "id": "z01:box5",
        "feet": [1336, 480],
        "levels": ["hard"],
        "type": "box"
      },
      {
        "kind": "box",
        "hits": 1,
        "surface": "forecourt_and_left_platform",
        "id": "z01:box6",
        "feet": [1326, 480],
        "flip": true,
        "levels": ["easy", "medium"],
        "type": "box"
      },
      {
        "kind": "box",
        "hits": 1,
        "surface": "forecourt_and_left_platform",
        "id": "z01:box9",
        "feet": [1224, 480],
        "levels": ["hard"],
        "type": "box"
      },
      {
        "kind": "box",
        "hits": 1,
        "surface": "forecourt_and_left_platform",
        "id": "z01:box10",
        "feet": [1280, 480],
        "flip": true,
        "levels": ["hard"],
        "type": "box"
      },
      {
        "kind": "box",
        "hits": 1,
        "surface": "forecourt_and_left_platform",
        "id": "z01:box7",
        "feet": [1392, 480],
        "levels": [
          "hard"
        ],
        "type": "box"
      },
      {
        "kind": "box",
        "hits": 1,
        "surface": "lower_lane",
        "id": "z01:box8",
        "feet": [2440, 640],
        "levels": ["medium", "hard"],
        "type": "box"
      }
    ],
    "walls": [],
    "water": [],
    "moving": [],
    "exit": [5200, 640],
    "start": [200, 480]
  }
]
