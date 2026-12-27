registry["dalat/sunny/08-vuon-dau"].areas = [
  {
    "camera_top": -161,
    "checkpoint": [5546,437],
    "chests": [
      {
        "feet": [1660,236],
        "id": "z08:terrace_chest",
        "levels": [
          "easy",
          "medium",
          "hard"
        ],
        "requires_defeats": [
          "z08:terrace_slime"
        ],
        "style": "universal",
        "rarity": "common",
        "label": "Rương chung · Ruộng bậc thang"
      },
      {
        "feet": [3545,-53],
        "id": "z08:balcony_chest",
        "levels": [
          "medium",
          "hard"
        ],
        "requires_defeats": [
          "z08:bough_squirrel",
          "z08:balcony_bee"
        ],
        "style": "universal",
        "rarity": "common",
        "label": "Rương chung · Ban công"
      },
      {
        "feet": [3790,335],
        "id": "z08:deck_chest",
        "levels": [
          "easy",
          "medium",
          "hard"
        ],
        "requires_defeats": [
          "z08:deck_slime"
        ],
        "style": "universal",
        "rarity": "common",
        "label": "Rương chung · Sàn nhà cây"
      },
      {
        "feet": [4800,208],
        "id": "z08:roof_chest",
        "levels": [
          "hard"
        ],
        "requires_defeats": [
          "z08:roof_flower",
          "z08:lakeside_squirrel"
        ],
        "style": "universal",
        "rarity": "common",
        "label": "Rương chung · Mái hầm"
      }
    ],
    "enemies": [
      {
        "feet": [625,531],
        "id": "z08:entry_slime",
        "kind": "slime",
        "levels": [
          "easy",
          "medium",
          "hard"
        ],
        "patrol": 111
      },
      {
        "feet": [875,506],
        "id": "z08:ditch_slime",
        "kind": "slime",
        "levels": [
          "easy",
          "medium",
          "hard"
        ],
        "patrol": 82
      },
      {
        "feet": [1550,236],
        "id": "z08:terrace_slime",
        "kind": "slime",
        "levels": [
          "easy",
          "medium",
          "hard"
        ],
        "patrol": 25
      },
      {
        "feet": [3891,515],
        "id": "z08:orchard_slime",
        "kind": "slime",
        "levels": [
          "easy",
          "medium",
          "hard"
        ],
        "patrol": 74
      },
      {
        "feet": [3680,335],
        "id": "z08:deck_slime",
        "kind": "slime",
        "levels": [
          "easy",
          "medium",
          "hard"
        ],
        "patrol": 36
      },
      {
        "feet": [1850,533],
        "id": "z08:field_flower",
        "kind": "hydrangea",
        "levels": [
          "medium",
          "hard"
        ],
        "patrol": 45
      },
      {
        "feet": [3313,216],
        "id": "z08:bough_squirrel",
        "kind": "squirrel",
        "levels": [
          "medium",
          "hard"
        ],
        "patrol": 58
      },
      {
        "feet": [4880,208],
        "id": "z08:lakeside_squirrel",
        "kind": "squirrel",
        "levels": [
          "hard"
        ],
        "patrol": 0
      },
      {
        "feet": [3680,-44],
        "id": "z08:balcony_bee",
        "kind": "bee",
        "levels": [
          "medium",
          "hard"
        ],
        "patrol": 45
      },
      {
        "feet": [4590,207],
        "id": "z08:roof_flower",
        "kind": "hydrangea",
        "levels": [
          "hard"
        ],
        "patrol": 0
      }
    ],
    "id": "z08",
    "moving": [
      {
        "id": "waterfall_moving_log",
        "landable_width": 167,
        "movement_x": [2909,3144],
        "movement_y": [281,281],
        "nominal_feet": [3027,281],
        "period_seconds": 3.36,
        "phase": 0,
        "texture": "scenery/waterfall-log.png",
        "rect": [
          2938,
          275,
          177,
          44
        ],
        "flip": false
      }
    ],
    "objects": [
      {
        "feet": [498,531],
        "hits": 1,
        "id": "z08:box0",
        "kind": "box",
        "label": "Thùng Common"
      },
      {
        "feet": [2510,531],
        "hits": 1,
        "id": "z08:box1",
        "kind": "box",
        "label": "Thùng Common"
      },
      {
        "feet": [3590,515],
        "hits": 1,
        "id": "z08:box2",
        "kind": "box",
        "label": "Thùng Common"
      },
      {
        "feet": [5096,442],
        "hits": 1,
        "id": "z08:box3",
        "kind": "box",
        "label": "Thùng Common"
      },
      {
        "feet": [4199,555],
        "fragments": [
          3,
          5,
          6
        ],
        "hits": 1,
        "id": "z08:door",
        "kind": "wall",
        "levels": [
          "hard"
        ],
        "locked_visual_levels": [],
        "rect": [
          4147,
          435,
          105,
          121
        ],
        "textures": [
          "gates/cellar-intact.png",
          "gates/cellar-cracked.png",
          "gates/cellar-broken.png"
        ],
        "hit_rect": [
          4147,
          435,
          105,
          121
        ],
        "label": "Cửa hầm"
      }
    ],
    "parallax": [],
    "portals": [
      {
        "at": [245,560],
        "id": "back_7",
        "landing": [5850,1007],
        "target": "z07"
      },
      {
        "at": [5680,437],
        "auto": true,
        "id": "main_8",
        "landing": [48,560],
        "target": "z09"
      },
      {
        "at": [4199,555],
        "id": "enter_z08_room",
        "landing": [142,510],
        "levels": [
          "hard"
        ],
        "opened": "z08:door",
        "target": "z08_room"
      },
      {
        "at": [68,560],
        "id": "back_b",
        "landing": [8030,435],
        "target": "z06_cave",
        "used_shortcut": "shortcut_b_exit"
      }
    ],
    "props": [],
    "size": [5680,656],
    "surfaces": [
      {
        "draw_terrain": false,
        "id": "arrival_field",
        "points": [
          [0,560],
          [344,560],
          [408,558],
          [457,531],
          [785,531],
          [852,506],
          [1069,504],
          [1138,473],
          [1310,473],
          [1325,357],
          [1472,357],
          [1490,236],
          [1731,236],
          [1751,533],
          [1867,533],
          [2066,536],
          [2410,533],
          [2646,531],
          [2700,495],
          [2746,473],
          [2880,473]
        ],
        "type": "solid"
      },
      {
        "bottom": 506,
        "draw_terrain": false,
        "id": "waterfall_bridge",
        "points": [
          [2880,473],
          [2938,482],
          [3003,489],
          [3072,489],
          [3135,484],
          [3197,473]
        ],
        "type": "solid"
      },
      {
        "draw_terrain": false,
        "id": "earth_passage",
        "points": [
          [3197,473],
          [3342,475],
          [3393,504],
          [3589,515],
          [3864,517],
          [3987,504],
          [4060,504],
          [4114,538],
          [4172,555],
          [4286,555],
          [4350,562],
          [4422,585],
          [4531,593]
        ],
        "type": "solid"
      },
      {
        "draw_terrain": false,
        "id": "tree_access_bough",
        "points": [
          [3166,216],
          [3433,216]
        ],
        "type": "one_way"
      },
      {
        "draw_terrain": false,
        "id": "treehouse_balcony",
        "points": [
          [3460,-53],
          [3636,-53]
        ],
        "type": "one_way"
      },
      {
        "draw_terrain": false,
        "id": "orchard_deck",
        "points": [
          [3599,335],
          [3868,335]
        ],
        "type": "one_way"
      },
      {
        "draw_terrain": false,
        "id": "tunnel_roof",
        "points": [
          [4038,330],
          [4317,330]
        ],
        "type": "one_way"
      },
      {
        "draw_terrain": false,
        "id": "east_high_bank",
        "points": [
          [4524,207],
          [4658,207],
          [4687,219],
          [4687,529]
        ],
        "type": "solid"
      },
      {
        "draw_terrain": false,
        "id": "east_upper_terrace",
        "points": [
          [4685,208],
          [4899,208]
        ],
        "type": "one_way"
      },
      {
        "draw_terrain": false,
        "id": "lakeside_track",
        "points": [
          [4687,522],
          [4870,522],
          [4895,500],
          [4948,469],
          [4988,442],
          [5176,442],
          [5220,466],
          [5383,466],
          [5419,437],
          [5680,437]
        ],
        "type": "solid"
      },
      {
        "type": "solid",
        "points": [
          [4892,214],
          [4912,214]
        ],
        "bottom": 357
      }
    ],
    "title": "Vườn dâu",
    "traps": [
      {
        "active_difficulties": [
          "hard"
        ],
        "after_collapse": "debris_marker_main_route_passable",
        "baked_intact": true,
        "collapsed": "traps/glass-trap-collapsed.png",
        "escape_landing_x": [2565,2637],
        "id": "glass_collapse",
        "impact_rect": [
          2356,
          433,
          205,
          102
        ],
        "intact": "traps/glass-trap-intact.png",
        "levels": [
          "hard"
        ],
        "rect": [
          2340,
          346,
          272,
          189
        ],
        "safe_wait_x": [2186,2275],
        "states": [
          "intact",
          "warning",
          "collapsed"
        ],
        "surface": "arrival_field",
        "trigger_x": [2293,2528],
        "warning": "traps/glass-warning.png",
        "warning_rect": [
          2342,
          308,
          76,
          74
        ],
        "warning_world": [2365,299],
        "feet": [2458,535],
        "hit_rect": [
          2356,
          433,
          205,
          102
        ]
      }
    ],
    "water": [
      [
        2880,
        513,
        317,
        143
      ]
    ],
    "marks": [
      {
        "kind": "flag",
        "id": "checkpoint",
        "feet": [5546,437]
      }
    ]
  },
  {
    "chests": [
      {
        "feet": [925,510],
        "feet_room": [1290,510],
        "secret": true,
        "when": "defeat_golden_strawberry_king",
        "id": "z08_room:golden_king:reward",
        "requires_defeats": [
          "z08_room:golden_king"
        ],
        "levels": [
          "easy",
          "medium",
          "hard"
        ],
        "routeReward": true,
        "style": "golden",
        "rarity": "rare",
        "label": "Rương Vàng · Hiếm"
      }
    ],
    "enemies": [
      {
        "feet": [925,510],
        "id": "z08_room:golden_king",
        "kind": "golden_king",
        "levels": [
          "easy",
          "medium",
          "hard"
        ],
        "patrol": 85,
        "boss": true,
        "profile": "golden_king",
        "texture": "bosses/golden-slime-review-pose-28.png"
      }
    ],
    "id": "z08_room",
    "moving": [],
    "objects": [],
    "parallax": [],
    "portals": [
      {
        "at": [142,510],
        "id": "leave_z08_room",
        "landing": [4172,555],
        "target": "z08"
      }
    ],
    "props": [],
    "size": [1500,720],
    "surfaces": [
      {
        "id": "room_floor",
        "points": [
          [52,510],
          [1450,510]
        ],
        "type": "solid"
      },
      {
        "id": "rest_0",
        "points": [
          [502,407],
          [654,407]
        ],
        "type": "one_way"
      },
      {
        "id": "rest_1",
        "points": [
          [1120,405],
          [1262,405]
        ],
        "type": "one_way"
      },
      {
        "type": "solid",
        "points": [
          [47,-100],
          [57,-100]
        ],
        "bottom": 510
      },
      {
        "type": "solid",
        "points": [
          [1445,-100],
          [1455,-100]
        ],
        "bottom": 510
      }
    ],
    "title": "Vườn dâu · Phòng bí mật",
    "traps": [],
    "water": [],
    "camera_top": -80,
    "marks": [],
    "levels": [
      "hard"
    ]
  }
]
