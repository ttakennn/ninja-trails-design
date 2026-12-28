registry["dalat/sunny/05-nha-kinh-phap"].areas = [
  {
    "camera_top": -660,
    "checkpoint": [120,560],
    "chests": [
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
      },
      {"id":"z05:door_slime","kind":"slime","feet":[3430,644],"patrol":90},
      {"id":"z05:door_squirrel","kind":"squirrel","feet":[4000,644],"patrol":68,"levels":["medium","hard"]},
      {"id":"z05:wall_flower","kind":"hydrangea","feet":[3850,408],"patrol":0,"levels":["hard"]}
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
        "requires_defeats": [],
        "feet": [3752,644],
        "hits": 3,
        "id": "z05:door",
        "kind": "wall",
        "levels": [
          "medium",
          "hard"
        ],
        "rect": [
          3626,
          479,
          252,
          165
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
    "props": [
      {"texture":"scenery/hydrangea-240x160-26.png","rect":[360,13,203,142],"z":-21,"flip":true},
      {"texture":"scenery/white-flowers-160x120-28.png","rect":[523,65,142,90],"z":-21},
      {"id":"Shortcut","texture":"tileset/conservatory-tiles.png","atlas_xy":[2176,0],"rect":[330,136,384,512],"z":-20},
      {"texture":"scenery/fern-200x120-28.png","rect":[1420,549,177,104],"z":-12,"flip":true},
      {"texture":"scenery/hydrangea-240x160-26.png","rect":[1512,511,203,142],"z":-12,"flip":true},
      {"texture":"scenery/fern-200x120-28.png","rect":[3585,103,177,104],"z":-12},
      {"texture":"scenery/white-flowers-160x120-28.png","rect":[3790,117,142,90],"z":-12,"flip":true},
      {"texture":"scenery/fern-200x120-28.png","rect":[4113,103,177,104],"z":-12},
      {"id":"PergolaCourt","texture":"tileset/conservatory-tiles.png","atlas_xy":[1664,512],"rect":[3598,184,768,384],"z":-11},
      {"texture":"scenery/white-flowers-160x120-28.png","rect":[2,479,142,90],"z":-10,"flip":true},
      {"texture":"scenery/fern-200x120-28.png","rect":[300,465,177,104],"z":-10,"flip":true},
      {"texture":"scenery/fern-200x120-28.png","rect":[805,283,177,104],"z":-10},
      {"texture":"scenery/white-flowers-160x120-28.png","rect":[850,297,142,90],"z":-10,"flip":true},
      {"texture":"scenery/hydrangea-240x160-26.png","rect":[1262,245,203,142],"z":-10,"flip":true},
      {"texture":"scenery/hydrangea-240x160-26.png","rect":[1673,151,203,142],"z":-10},
      {"texture":"scenery/fern-200x120-28.png","rect":[1795,189,177,104],"z":-10},
      {"texture":"scenery/white-flowers-160x120-28.png","rect":[2286,203,142,90],"z":-10,"flip":true},
      {"texture":"scenery/fern-200x120-28.png","rect":[2510,189,177,104],"z":-10,"flip":true},
      {"texture":"scenery/white-flowers-160x120-28.png","rect":[2756,245,142,90],"z":-10,"flip":true},
      {"texture":"scenery/fern-200x120-28.png","rect":[2992,231,177,104],"z":-10,"flip":true},
      {"texture":"scenery/fern-200x120-28.png","rect":[3111,549,177,104],"z":-10},
      {"texture":"scenery/white-flowers-160x120-28.png","rect":[3170,563,142,90],"z":-10,"flip":true},
      {"texture":"scenery/hydrangea-240x160-26.png","rect":[3401,275,203,142],"z":-10},
      {"texture":"scenery/white-flowers-160x120-28.png","rect":[3543,327,142,90],"z":-10},
      {"texture":"scenery/fern-200x120-28.png","rect":[3975,313,177,104],"z":-10},
      {"texture":"scenery/fern-200x120-28.png","rect":[4430,465,177,104],"z":-10,"flip":true},
      {"texture":"scenery/hydrangea-240x160-26.png","rect":[4560,427,203,142],"z":-10,"flip":true},
      {"texture":"scenery/white-flowers-160x120-28.png","rect":[4715,479,142,90],"z":-10},
      {"id":"WestCourt","texture":"tileset/conservatory-tiles.png","atlas_xy":[0,0],"rect":[412,352,1152,384],"z":-8},
      {"id":"GlassBridge","texture":"tileset/conservatory-tiles.png","atlas_xy":[1152,0],"rect":[1690,272,1024,384],"z":-8},
      {"id":"EastCourt","texture":"tileset/conservatory-tiles.png","atlas_xy":[0,384],"rect":[3400,384,1152,384],"z":-8},
      {"id":"FlowerPier","texture":"tileset/conservatory-tiles.png","atlas_xy":[1152,384],"rect":[2760,304,512,384],"z":-8},
      {"texture":"scenery/fern-200x120-28.png","rect":[1875,409,177,104],"z":-6},
      {"texture":"scenery/white-flowers-160x120-28.png","rect":[1914,423,142,90],"z":-6,"flip":true},
      {"texture":"scenery/fern-200x120-28.png","rect":[2371,409,177,104],"z":-6},
      {"texture":"scenery/fern-200x120-28.png","rect":[3510,549,177,104],"z":-6,"flip":true},
      {"texture":"scenery/fern-200x120-28.png","rect":[3826,549,177,104],"z":-6,"flip":true},
      {"id":"LowArcade","texture":"tileset/conservatory-tiles.png","atlas_xy":[0,768],"rect":[1770,488,768,256],"z":-5},
      {"id":"WestGround","texture":"tileset/conservatory-tiles.png","atlas_xy":[0,1280],"rect":[0,536,2432,512],"z":-4},
      {"id":"EastGround","texture":"tileset/conservatory-tiles.png","atlas_xy":[0,1792],"rect":[2432,536,2432,512],"z":-4},
      {"texture":"scenery/checkpoint.png","rect":[107,457,105,103],"z":-1}
    ],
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
          [476,542],
          [804,378]
        ],
        "type": "one_way_slope"
      },
      {
        "id": "east_ramp",
        "points": [
          [4128,408],
          [4385,542]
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
        "feet": [1710,490],
        "when": "defeat_hydrangea_golem",
        "id": "z05_room:hydrangea_golem:reward",
        "requires_defeats": [
          "z05_room:hydrangea_golem"
        ],
        "levels": [
          "medium",
          "hard"
        ],
        "routeReward": true,
        "run_key": "hydrangea-key",
        "secret": true,
        "style": "golden",
        "rarity": "rare",
        "label": "Rương Vàng · Hiếm"
      }
    ],
    "enemies": [
      {"id":"z05_room:west_guard","kind":"slime","feet":[600,490],"patrol":60},
      {"id":"z05_room:east_guard","kind":"slime","feet":[970,490],"patrol":60},
      {
        "arena": [
          1160,
          120,
          1937,
          490
        ],
        "feet": [1710,490],
        "id": "z05_room:hydrangea_golem",
        "kind": "golem",
        "levels": [
          "medium",
          "hard"
        ],
        "patrol": 100,
        "boss": true,
        "profile": "golem",
        "art_height": 141,
        "texture": "bosses/Golem-idle_v1.png"
      }
    ],
    "id": "z05_room",
    "levels": ["medium","hard"],
    "moving": [],
    "objects": [
      {"id":"z05_room:entry_box","kind":"box","feet":[340,490],"hits":1,"label":"Thùng Common"},
      {"id":"z05_room:entry_pair","kind":"box","feet":[396,490],"hits":1,"label":"Thùng Common","levels":["medium"]},
      {"id":"z05_room:guard_box","kind":"box","feet":[790,490],"hits":1,"label":"Thùng Common","levels":["hard"]},
      {"id":"z05_room:rest_box","kind":"box","feet":[1120,490],"hits":1,"label":"Thùng Common","levels":["medium"]}
    ],
    "parallax": [],
    "portals": [
      {
        "at": [139,490],
        "id": "leave_z05_room",
        "landing": [3752,644],
        "target": "z05"
      }
    ],
    "props": [
      {"id":"NurseryFloor","texture":"tileset/conservatory-tiles.png","atlas_xy":[0,1024],"rect":[0,486,2304,256],"z":-12}
    ],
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
    "marks": []
  }
]
