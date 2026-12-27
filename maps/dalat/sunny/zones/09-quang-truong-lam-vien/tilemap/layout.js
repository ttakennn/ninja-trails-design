registry["dalat/sunny/09-quang-truong-lam-vien"].areas = [
  {
    "baked_checkpoint_flag": true,
    "camera_top": -150,
    "checkpoint": [82,560],
    "chests": [
      {
        "drop_rate": 1,
        "feet": [2160,560],
        "id": "boss",
        "spawn_on": "defeat_dalat_strawberry_king",
        "requires_defeats": [
          "z09:dalat_strawberry_king"
        ],
        "levels": [
          "easy",
          "medium",
          "hard"
        ],
        "routeReward": true,
        "style": "boss",
        "rarity": "boss",
        "label": "Rương Boss"
      }
    ],
    "enemies": [
      {
        "feet": [2160,560],
        "id": "z09:dalat_strawberry_king",
        "kind": "boss",
        "levels": [
          "easy",
          "medium",
          "hard"
        ],
        "patrol": 85,
        "summon_feet": [
          [1860,560],
          [2460,560]
        ],
        "boss": true,
        "profile": "boss",
        "texture": "bosses/strawberry-king.png"
      }
    ],
    "finish": [4190,560],
    "id": "z09",
    "moving": [],
    "objects": [
      {
        "feet": [946,560],
        "hits": 2,
        "id": "west_heal_basket",
        "kind": "box",
        "purpose": "heal",
        "rect": [
          889,
          473,
          114,
          89
        ],
        "textures": [
          "items/west-heal-crate.png",
          "items/crate-cracked-24.png",
          "items/crate-broken-24.png"
        ],
        "type": "strawberry_crate",
        "hit_rect": [
          889,
          473,
          114,
          89
        ],
        "label": "Thùng hồi máu"
      },
      {
        "feet": [3375,560],
        "hits": 2,
        "id": "east_heal_basket",
        "kind": "box",
        "purpose": "heal",
        "rect": [
          3317,
          476,
          116,
          89
        ],
        "textures": [
          "items/east-heal-crate.png",
          "items/crate-cracked-24.png",
          "items/crate-broken-24.png"
        ],
        "type": "strawberry_crate",
        "hit_rect": [
          3317,
          476,
          116,
          89
        ],
        "label": "Thùng hồi máu"
      }
    ],
    "parallax": [],
    "portals": [
      {
        "at": [45,560],
        "id": "back_8",
        "landing": [5580,437],
        "target": "z08"
      }
    ],
    "props": [],
    "size": [4320,666],
    "surfaces": [
      {
        "draw_terrain": false,
        "id": "plaza_terrain",
        "points": [
          [0,560],
          [4320,560]
        ],
        "type": "solid"
      },
      {
        "type": "solid",
        "points": [
          [1527,254],
          [1541,254]
        ],
        "bottom": 442
      },
      {
        "type": "solid",
        "points": [
          [2784,254],
          [2798,254]
        ],
        "bottom": 442
      }
    ],
    "title": "Quảng trường Lâm Viên",
    "traps": [],
    "water": [],
    "marks": [
      {
        "kind": "flag",
        "id": "checkpoint",
        "feet": [82,560]
      },
      {
        "kind": "gate",
        "id": "west_arena_gate",
        "feet": [805,560],
        "rect": [
          751,
          420,
          108,
          140
        ],
        "hit_rect": [
          786,
          -460,
          38,
          1020
        ],
        "texture": "gates/gate-portcullis.png",
        "trigger": [
          1240,
          -150,
          70,
          710
        ]
      },
      {
        "kind": "finish",
        "id": "finish",
        "feet": [4190,560]
      }
    ]
  }
]
