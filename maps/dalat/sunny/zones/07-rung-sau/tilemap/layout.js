registry["dalat/sunny/07-rung-sau"].areas = [
  {
    "camera_top": 0,
    "checkpoint": [160,987],
    "chests": [
      {
        "feet": [2310,591],
        "when": "defeat_forest_honey_bee",
        "id": "z07:forest_honey_bee:reward",
        "requires_defeats": [
          "z07:forest_honey_bee"
        ],
        "levels": [
          "medium",
          "hard"
        ],
        "routeReward": true,
        "style": "golden",
        "rarity": "rare",
        "label": "Rương Vàng · Hiếm"
      },
      {
        "feet": [3940,1015],
        "when": "defeat_forest_hydrangea_golem",
        "id": "z07:forest_hydrangea_golem:reward",
        "requires_defeats": [
          "z07:forest_hydrangea_golem"
        ],
        "levels": [
          "hard"
        ],
        "routeReward": true,
        "style": "golden",
        "rarity": "rare",
        "label": "Rương Vàng · Hiếm"
      },
      {
        "feet": [1290,648],
        "id": "z07:west_chest",
        "levels": [
          "easy",
          "medium",
          "hard"
        ],
        "requires_defeats": [
          "z07:west_ridge_squirrel"
        ],
        "style": "universal",
        "rarity": "common",
        "label": "Rương chung · Tán tây"
      },
      {
        "feet": [3020,852],
        "id": "z07:notch_chest",
        "levels": [
          "medium",
          "hard"
        ],
        "requires_defeats": [
          "z07:east_bough_squirrel"
        ],
        "style": "universal",
        "rarity": "common",
        "label": "Rương chung · Sau sân Ong"
      },
      {
        "feet": [4660,427],
        "id": "z07:summit_chest",
        "levels": [
          "hard"
        ],
        "requires_defeats": [
          "z07:summit_flower"
        ],
        "style": "universal",
        "rarity": "common",
        "label": "Rương chung · Đỉnh núi"
      }
    ],
    "enemies": [
      {
        "feet": [666,773],
        "id": "z07:entrance_flower",
        "kind": "hydrangea",
        "levels": [
          "easy",
          "medium",
          "hard"
        ],
        "patrol": 85
      },
      {
        "feet": [1400,648],
        "id": "z07:west_ridge_squirrel",
        "kind": "squirrel",
        "levels": [
          "easy",
          "medium",
          "hard"
        ],
        "patrol": 35
      },
      {
        "feet": [2945,852],
        "id": "z07:east_bough_squirrel",
        "kind": "squirrel",
        "levels": [
          "easy",
          "medium",
          "hard"
        ],
        "patrol": 18
      },
      {
        "feet": [3915,1015],
        "id": "z07:clearing_flower",
        "kind": "hydrangea",
        "levels": [
          "easy"
        ],
        "patrol": 45
      },
      {
        "arena": [
          2030,
          440,
          2670,
          771
        ],
        "feet": [2310,591],
        "id": "z07:forest_honey_bee",
        "kind": "bee",
        "levels": [
          "medium",
          "hard"
        ],
        "patrol": 85,
        "boss": true,
        "profile": "forest_bee"
      },
      {
        "arena": [
          3700,
          770,
          4310,
          1045
        ],
        "feet": [3940,1015],
        "id": "z07:forest_hydrangea_golem",
        "kind": "golem",
        "levels": [
          "hard"
        ],
        "patrol": 130,
        "boss": true,
        "profile": "golem",
        "texture": "bosses/golem-review-pose-28.png"
      },
      {
        "feet": [1150,1045],
        "id": "z07:ravine_slime",
        "kind": "slime",
        "levels": [
          "medium",
          "hard"
        ],
        "patrol": 40
      },
      {
        "feet": [4090,1031],
        "id": "z07:clearing_slime",
        "kind": "slime",
        "levels": [
          "medium"
        ],
        "patrol": 55
      },
      {
        "feet": [4530,427],
        "id": "z07:summit_flower",
        "kind": "hydrangea",
        "levels": [
          "hard"
        ],
        "patrol": 0
      }
    ],
    "id": "z07",
    "moving": [],
    "objects": [
      {
        "feet": [252,978],
        "hits": 1,
        "id": "z07:box0",
        "kind": "box",
        "label": "Thùng Common"
      },
      {
        "feet": [1003,860],
        "hits": 1,
        "id": "z07:box1",
        "kind": "box",
        "label": "Thùng Common"
      },
      {
        "feet": [2740,681],
        "hits": 1,
        "id": "z07:box2",
        "kind": "box",
        "label": "Thùng Common"
      },
      {
        "feet": [5820,771],
        "hits": 1,
        "id": "z07:box3",
        "kind": "box",
        "label": "Thùng Common"
      }
    ],
    "parallax": [],
    "portals": [
      {
        "at": [45,987],
        "id": "back_6",
        "landing": [9260,479],
        "target": "z06"
      },
      {
        "at": [6000,1008],
        "auto": true,
        "id": "main_7",
        "landing": [320,560],
        "target": "z08"
      }
    ],
    "props": [],
    "size": [6000,1440],
    "surfaces": [
      {
        "draw_terrain": false,
        "id": "forest_entrance",
        "points": [
          [0,987],
          [203,987],
          [280,972],
          [350,927],
          [424,892],
          [500,848],
          [566,816],
          [592,790],
          [613,773],
          [780,773]
        ],
        "type": "solid"
      },
      {
        "draw_terrain": false,
        "id": "ravine",
        "points": [
          [780,963],
          [829,979],
          [863,1010],
          [910,1046],
          [933,1046],
          [945,1014],
          [945,860],
          [1062,860],
          [1062,1010],
          [1087,1060],
          [1180,1037],
          [1450,1045],
          [1660,1062],
          [1812,1063],
          [1928,1049]
        ],
        "type": "solid"
      },
      {
        "draw_terrain": false,
        "id": "notch_lower_lane",
        "points": [
          [1928,944],
          [2056,936],
          [2080,906],
          [2080,863],
          [2208,853],
          [2220,832],
          [2220,771],
          [2377,771],
          [2377,843],
          [2428,834],
          [2454,790],
          [2454,698],
          [2650,698],
          [2650,970],
          [2680,970],
          [2734,975],
          [2796,997],
          [2860,1050],
          [2897,1050],
          [2897,852],
          [3072,852],
          [3108,885],
          [3185,933],
          [3265,983],
          [3325,996],
          [3405,1042],
          [3510,1050],
          [3660,1038],
          [3890,1015],
          [3985,1015],
          [4160,1042],
          [4354,1045]
        ],
        "type": "solid"
      },
      {
        "draw_terrain": false,
        "id": "mountain",
        "points": [
          [4354,427],
          [4768,427],
          [4817,474],
          [4878,531],
          [4970,599],
          [5056,651],
          [5166,720],
          [5255,773],
          [5345,835],
          [5453,897],
          [5520,936],
          [5607,977],
          [5695,1004],
          [6000,1008]
        ],
        "type": "solid"
      },
      {
        "draw_terrain": false,
        "id": "fallen_pine",
        "points": [
          [1252,1040],
          [1440,988],
          [1570,948],
          [1645,918],
          [1712,908]
        ],
        "type": "one_way_slope"
      },
      {
        "draw_terrain": false,
        "id": "west_deck",
        "points": [
          [1234,648],
          [1465,648]
        ],
        "type": "one_way"
      },
      {
        "draw_terrain": false,
        "id": "west_crown",
        "points": [
          [1150,410],
          [1260,412],
          [1358,438],
          [1470,426],
          [1574,432]
        ],
        "type": "one_way_slope"
      },
      {
        "draw_terrain": false,
        "id": "east_deck",
        "points": [
          [1624,816],
          [1855,816]
        ],
        "type": "one_way"
      },
      {
        "draw_terrain": false,
        "id": "east_crown",
        "points": [
          [1620,614],
          [1748,600],
          [1812,627]
        ],
        "type": "one_way_slope"
      },
      {
        "draw_terrain": false,
        "id": "east_bough",
        "points": [
          [1840,667],
          [1952,631],
          [2050,647],
          [2172,649],
          [2240,641]
        ],
        "type": "one_way_slope"
      },
      {
        "draw_terrain": false,
        "id": "ridge_bough",
        "points": [
          [2500,683],
          [2580,662],
          [2714,682],
          [2820,678],
          [2860,666]
        ],
        "type": "one_way_slope"
      },
      {
        "draw_terrain": false,
        "id": "farm_loading_deck",
        "points": [
          [5550,771],
          [5989,771]
        ],
        "type": "one_way"
      }
    ],
    "title": "Rừng sâu",
    "traps": [
      {
        "active_difficulties": [
          "hard"
        ],
        "hazard_rect": [
          3400,
          992,
          180,
          53
        ],
        "id": "thorn_vine",
        "landing_x": [3600,3750],
        "surface": "notch_lower_lane",
        "takeoff_x": [3270,3380],
        "texture": "traps/thorn-vine-24.png",
        "upper_detour": "thorn_high_detour",
        "warning_world": [3350,943],
        "feet": [3490,1045]
      },
      {
        "active_difficulties": [
          "medium",
          "hard"
        ],
        "id": "rolling_log",
        "movement": "downhill_left",
        "safe_wait_x": [60,195],
        "spawn_feet": [620,773],
        "stop_feet": [260,977],
        "surface": "forest_entrance",
        "texture": "traps/rolling-log-24.png",
        "trigger_x": [326,565],
        "warning": "traps/log-warning-left-24.png",
        "warning_world": [380,852],
        "feet": [620,773],
        "end_feet": [260,977]
      }
    ],
    "water": [],
    "marks": [
      {
        "kind": "flag",
        "id": "checkpoint",
        "feet": [160,987]
      }
    ]
  }
]
