registry["dalat/sunny/05-nha-kinh-phap"].areas = [
  {
    "camera_top": -660,
    "checkpoint": [120,560],
    "chests": [
      {
        "feet": [3432,644],
        "when": "defeat_hydrangea_golem",
        "id": "z05:hydrangea_golem:reward",
        "requires_defeats": [
          "z05:hydrangea_golem"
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
      },
      {
        "feet": [1940,284],
        "id": "z05:bridge_chest",
        "levels": [
          "medium",
          "hard"
        ],
        "requires_defeats": [
          "z05:bridge_squirrel",
          "z05:bridge_flower"
        ],
        "style": "universal",
        "rarity": "common",
        "label": "Rương chung · Cầu kính"
      },
      {
        "feet": [2350,504],
        "id": "z05:arcade_chest",
        "levels": [
          "easy",
          "medium",
          "hard"
        ],
        "requires_defeats": [
          "z05:potting_flower"
        ],
        "style": "universal",
        "rarity": "common",
        "label": "Rương chung · Sân thấp"
      },
      {
        "feet": [3920,198],
        "id": "z05:pergola_chest",
        "levels": [
          "hard"
        ],
        "requires_defeats": [
          "z05:pergola_slime",
          "z05:pergola_squirrel"
        ],
        "style": "universal",
        "rarity": "common",
        "label": "Rương chung · Giàn hoa"
      }
    ],
    "enemies": [
      {
        "arena": [
          3100,
          408,
          4100,
          644
        ],
        "feet": [3432,644],
        "id": "z05:hydrangea_golem",
        "kind": "golem",
        "levels": [
          "easy",
          "medium",
          "hard"
        ],
        "patrol": 170,
        "boss": true,
        "profile": "golem",
        "texture": "bosses/golem-review-pose-28.png"
      },
      {
        "feet": [1240,378],
        "id": "z05:entrance_flower",
        "kind": "hydrangea",
        "levels": [
          "easy",
          "medium",
          "hard"
        ],
        "patrol": 85
      },
      {
        "feet": [2086,504],
        "id": "z05:potting_flower",
        "kind": "hydrangea",
        "levels": [
          "easy",
          "medium",
          "hard"
        ],
        "patrol": 85
      },
      {
        "feet": [2970,326],
        "id": "z05:exit_flower",
        "kind": "hydrangea",
        "levels": [
          "easy",
          "medium",
          "hard"
        ],
        "patrol": 85
      },
      {
        "feet": [2456,284],
        "id": "z05:bridge_flower",
        "kind": "hydrangea",
        "levels": [
          "easy",
          "medium",
          "hard"
        ],
        "patrol": 85
      },
      {
        "feet": [1510,644],
        "id": "z05:court_slime",
        "kind": "slime",
        "levels": [
          "medium",
          "hard"
        ],
        "patrol": 55
      },
      {
        "feet": [2190,284],
        "id": "z05:bridge_squirrel",
        "kind": "squirrel",
        "levels": [
          "medium",
          "hard"
        ],
        "patrol": 60
      },
      {
        "feet": [3760,198],
        "id": "z05:pergola_slime",
        "kind": "slime",
        "levels": [
          "hard"
        ],
        "patrol": 55
      },
      {
        "feet": [4060,198],
        "id": "z05:pergola_squirrel",
        "kind": "squirrel",
        "levels": [
          "hard"
        ],
        "patrol": 50
      }
    ],
    "id": "z05",
    "moving": [],
    "objects": [
      {
        "feet": [268,560],
        "hits": 1,
        "id": "z05:box0",
        "kind": "box",
        "label": "Thùng Common"
      },
      {
        "feet": [962,378],
        "hits": 1,
        "id": "z05:box1",
        "kind": "box",
        "label": "Thùng Common"
      },
      {
        "feet": [1850,504],
        "hits": 1,
        "id": "z05:box2",
        "kind": "box",
        "label": "Thùng Common"
      },
      {
        "feet": [4190,198],
        "hits": 1,
        "id": "z05:box3",
        "kind": "box",
        "label": "Thùng Common"
      },
      {
        "fallback_hits": 6,
        "feet": [3752,644],
        "hits": 3,
        "id": "z05:door",
        "kind": "wall",
        "levels": [
          "easy",
          "medium",
          "hard"
        ],
        "rect": [
          3626,
          470,
          252,
          165
        ],
        "rock_enemy": "z05:hydrangea_golem",
        "rock_target_rect": [
          3662,
          496,
          180,
          148
        ],
        "textures": [
          "gates/passage-sealed.png",
          "gates/passage-cracked.png",
          "gates/passage-open.png"
        ],
        "hit_rect": [
          3662,
          496,
          180,
          148
        ],
        "label": "Vòm gạch"
      }
    ],
    "parallax": [],
    "portals": [
      {
        "at": [45,560],
        "id": "back_4",
        "landing": [7420,560],
        "target": "z04"
      },
      {
        "at": [4860,560],
        "auto": true,
        "id": "main_5",
        "landing": [48,560],
        "target": "z06"
      },
      {
        "at": [3752,644],
        "id": "enter_z05_room",
        "landing": [139,490],
        "levels": [
          "easy",
          "medium",
          "hard"
        ],
        "opened": "z05:door",
        "target": "z05_room"
      },
      {
        "at": [406,146],
        "id": "back_a",
        "landing": [6025,-525],
        "levels": [
          "medium",
          "hard"
        ],
        "target": "z03",
        "used_shortcut": "shortcut_a"
      }
    ],
    "props": [],
    "size": [4860,960],
    "surfaces": [
      {
        "id": "greenhouse_floor",
        "points": [
          [0,560],
          [440,560],
          [500,565],
          [550,580],
          [641,619],
          [700,637],
          [760,644],
          [4100,644],
          [4160,637],
          [4219,619],
          [4310,580],
          [4360,565],
          [4420,560],
          [4860,560]
        ],
        "type": "solid"
      },
      {
        "draw_terrain": false,
        "id": "shortcut_a_terrace",
        "points": [
          [330,146],
          [678,146]
        ],
        "type": "one_way"
      },
      {
        "id": "west_ramp",
        "points": [
          [440,560],
          [804,378]
        ],
        "type": "one_way_slope"
      },
      {
        "id": "east_ramp",
        "points": [
          [4128,408],
          [4420,560]
        ],
        "type": "one_way_slope"
      },
      {
        "draw_terrain": false,
        "id": "west_court",
        "points": [
          [804,378],
          [1460,378]
        ],
        "type": "one_way"
      },
      {
        "draw_terrain": false,
        "id": "glass_bridge",
        "points": [
          [1690,284],
          [2680,284]
        ],
        "type": "one_way"
      },
      {
        "draw_terrain": false,
        "id": "flower_arcade",
        "points": [
          [1770,504],
          [2528,504]
        ],
        "type": "one_way"
      },
      {
        "draw_terrain": false,
        "id": "east_pier",
        "points": [
          [2760,326],
          [3156,326]
        ],
        "type": "one_way"
      },
      {
        "draw_terrain": false,
        "id": "secret_wall",
        "points": [
          [3400,408],
          [4128,408]
        ],
        "type": "one_way"
      },
      {
        "draw_terrain": false,
        "id": "pergola_court",
        "points": [
          [3598,198],
          [4278,198]
        ],
        "type": "one_way"
      }
    ],
    "title": "Nhà kính Pháp",
    "traps": [],
    "water": [],
    "marks": [
      {
        "kind": "flag",
        "id": "checkpoint",
        "feet": [120,560]
      }
    ]
  },
  {
    "chests": [
      {
        "feet": [790,490],
        "id": "z05_room:chest",
        "secret": true,
        "routeReward": true,
        "style": "universal",
        "rarity": "common",
        "label": "Rương chung"
      }
    ],
    "enemies": [],
    "id": "z05_room",
    "moving": [],
    "objects": [],
    "parallax": [],
    "portals": [
      {
        "at": [139,490],
        "id": "leave_z05_room",
        "landing": [3752,644],
        "target": "z05"
      }
    ],
    "props": [],
    "size": [2226,720],
    "surfaces": [
      {
        "draw_terrain": false,
        "id": "room_floor",
        "points": [
          [50,490],
          [1942,490]
        ],
        "type": "solid"
      },
      {
        "type": "solid",
        "points": [
          [45,-100],
          [55,-100]
        ],
        "bottom": 490
      },
      {
        "type": "solid",
        "points": [
          [1937,-100],
          [1947,-100]
        ],
        "bottom": 490
      }
    ],
    "title": "Nhà kính Pháp · Phòng bí mật",
    "traps": [],
    "water": [],
    "camera_top": -80,
    "marks": [
      {
        "kind": "key",
        "id": "key_5",
        "feet": [912,490],
        "levels": [
          "hard"
        ],
        "texture": "items/fragment.png",
        "label": "Mảnh khóa 5"
      }
    ]
  }
]
