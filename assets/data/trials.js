window.MC_TRIALS = {
  "setup": [
    {
      "commands": [
        "forceload add 0 0 15 15",
        "gamerule advance_time false",
        "time set midnight"
      ],
      "log": [
        "[18:06:44] [Server thread/INFO]: Saving chunks for level 'ServerLevel[world]'/minecraft:the_end",
        "[18:06:44] [Server thread/INFO]: Saving chunks for level 'ServerLevel[world]'/minecraft:the_nether",
        "[18:06:44] [Server thread/INFO]: System chat: Marked chunk [0, 0] in minecraft:overworld to be force loaded",
        "[18:06:44] [Server thread/INFO]: System chat: Game rule advance_time is now set to false",
        "[18:06:44] [Server thread/INFO]: System chat: Set minecraft:overworld to time marker minecraft:midnight"
      ]
    },
    {
      "commands": [
        "tick freeze",
        "time query gametime"
      ],
      "log": [
        "[18:06:46] [Server thread/INFO]: System chat: The game is frozen",
        "[18:06:46] [Server thread/INFO]: System chat: The game time is 31 tick(s)"
      ]
    }
  ],
  "lamp": [
    {
      "commands": [
        "setblock 1 100 1 redstone_lamp",
        "execute if block 1 100 1 redstone_lamp[lit=false] run say PASS-lamp-off",
        "setblock 1 101 1 redstone_block",
        "execute if block 1 100 1 redstone_lamp[lit=true] run say PASS-lamp-on",
        "setblock 1 101 1 air",
        "execute if block 1 100 1 redstone_lamp[lit=true] run say PASS-lamp-0"
      ],
      "log": [
        "[18:06:46] [Server thread/INFO]: System chat: Changed the block at 1, 100, 1",
        "[18:06:46] [Server thread/INFO]: [Not Secure] [Server] PASS-lamp-off",
        "[18:06:46] [Server thread/INFO]: System chat: Changed the block at 1, 101, 1",
        "[18:06:46] [Server thread/INFO]: [Not Secure] [Server] PASS-lamp-on",
        "[18:06:46] [Server thread/INFO]: System chat: Changed the block at 1, 101, 1",
        "[18:06:46] [Server thread/INFO]: [Not Secure] [Server] PASS-lamp-0"
      ]
    },
    {
      "commands": [
        "tick step 3"
      ],
      "log": [
        "[18:06:46] [Server thread/INFO]: System chat: Stepping 3 tick(s)"
      ]
    },
    {
      "commands": [
        "time query gametime"
      ],
      "log": [
        "[18:06:46] [Server thread/INFO]: System chat: The game time is 34 tick(s)"
      ]
    },
    {
      "commands": [
        "execute if block 1 100 1 redstone_lamp[lit=true] run say PASS-lamp-3"
      ],
      "log": [
        "[18:06:47] [Server thread/INFO]: [Not Secure] [Server] PASS-lamp-3"
      ]
    },
    {
      "commands": [
        "tick step 1"
      ],
      "log": [
        "[18:06:47] [Server thread/INFO]: System chat: Stepping 1 tick(s)"
      ]
    },
    {
      "commands": [
        "time query gametime"
      ],
      "log": [
        "[18:06:47] [Server thread/INFO]: System chat: The game time is 35 tick(s)"
      ]
    },
    {
      "commands": [
        "execute if block 1 100 1 redstone_lamp[lit=false] run say PASS-lamp-4"
      ],
      "log": [
        "[18:06:47] [Server thread/INFO]: [Not Secure] [Server] PASS-lamp-4"
      ]
    },
    {
      "commands": [
        "setblock 1 101 1 redstone_block",
        "setblock 1 101 1 air"
      ],
      "log": [
        "[18:06:47] [Server thread/INFO]: System chat: Changed the block at 1, 101, 1",
        "[18:06:47] [Server thread/INFO]: System chat: Changed the block at 1, 101, 1"
      ]
    },
    {
      "commands": [
        "tick step 3"
      ],
      "log": [
        "[18:06:47] [Server thread/INFO]: System chat: Stepping 3 tick(s)"
      ]
    },
    {
      "commands": [
        "time query gametime"
      ],
      "log": [
        "[18:06:48] [Server thread/INFO]: System chat: The game time is 38 tick(s)"
      ]
    },
    {
      "commands": [
        "setblock 1 101 1 redstone_block"
      ],
      "log": [
        "[18:06:48] [Server thread/INFO]: System chat: Changed the block at 1, 101, 1"
      ]
    },
    {
      "commands": [
        "tick step 1"
      ],
      "log": [
        "[18:06:48] [Server thread/INFO]: System chat: Stepping 1 tick(s)"
      ]
    },
    {
      "commands": [
        "time query gametime"
      ],
      "log": [
        "[18:06:49] [Server thread/INFO]: System chat: The game time is 39 tick(s)"
      ]
    },
    {
      "commands": [
        "execute if block 1 100 1 redstone_lamp[lit=true] run say PASS-lamp-restore"
      ],
      "log": [
        "[18:06:49] [Server thread/INFO]: [Not Secure] [Server] PASS-lamp-restore"
      ]
    }
  ],
  "pulse": [
    {
      "commands": [
        "setblock 3 99 3 stone",
        "setblock 3 100 3 repeater[facing=west,delay=3]",
        "setblock 2 100 3 redstone_block",
        "execute if block 3 100 3 repeater[powered=false] run say PASS-diode-0"
      ],
      "log": [
        "[18:06:49] [Server thread/INFO]: System chat: Changed the block at 3, 99, 3",
        "[18:06:49] [Server thread/INFO]: System chat: Changed the block at 3, 100, 3",
        "[18:06:49] [Server thread/INFO]: System chat: Changed the block at 2, 100, 3",
        "[18:06:49] [Server thread/INFO]: [Not Secure] [Server] PASS-diode-0"
      ]
    },
    {
      "commands": [
        "tick step 1"
      ],
      "log": [
        "[18:06:49] [Server thread/INFO]: System chat: Stepping 1 tick(s)"
      ]
    },
    {
      "commands": [
        "time query gametime"
      ],
      "log": [
        "[18:06:49] [Server thread/INFO]: System chat: The game time is 40 tick(s)"
      ]
    },
    {
      "commands": [
        "setblock 2 100 3 air",
        "execute if block 3 100 3 repeater[powered=false] run say PASS-diode-1"
      ],
      "log": [
        "[18:06:49] [Server thread/INFO]: System chat: Changed the block at 2, 100, 3",
        "[18:06:49] [Server thread/INFO]: [Not Secure] [Server] PASS-diode-1"
      ]
    },
    {
      "commands": [
        "tick step 4"
      ],
      "log": [
        "[18:06:49] [Server thread/INFO]: System chat: Stepping 4 tick(s)"
      ]
    },
    {
      "commands": [
        "time query gametime"
      ],
      "log": [
        "[18:06:50] [Server thread/INFO]: System chat: The game time is 44 tick(s)"
      ]
    },
    {
      "commands": [
        "execute if block 3 100 3 repeater[powered=false] run say PASS-diode-5"
      ],
      "log": [
        "[18:06:50] [Server thread/INFO]: [Not Secure] [Server] PASS-diode-5"
      ]
    },
    {
      "commands": [
        "tick step 1"
      ],
      "log": [
        "[18:06:50] [Server thread/INFO]: System chat: Stepping 1 tick(s)"
      ]
    },
    {
      "commands": [
        "time query gametime"
      ],
      "log": [
        "[18:06:51] [Server thread/INFO]: System chat: The game time is 45 tick(s)"
      ]
    },
    {
      "commands": [
        "execute if block 3 100 3 repeater[powered=true] run say PASS-diode-6"
      ],
      "log": [
        "[18:06:51] [Server thread/INFO]: [Not Secure] [Server] PASS-diode-6"
      ]
    },
    {
      "commands": [
        "tick step 5"
      ],
      "log": [
        "[18:06:51] [Server thread/INFO]: System chat: Stepping 5 tick(s)"
      ]
    },
    {
      "commands": [
        "time query gametime"
      ],
      "log": [
        "[18:06:52] [Server thread/INFO]: System chat: The game time is 50 tick(s)"
      ]
    },
    {
      "commands": [
        "execute if block 3 100 3 repeater[powered=true] run say PASS-diode-11"
      ],
      "log": [
        "[18:06:52] [Server thread/INFO]: [Not Secure] [Server] PASS-diode-11"
      ]
    },
    {
      "commands": [
        "tick step 1"
      ],
      "log": [
        "[18:06:52] [Server thread/INFO]: System chat: Stepping 1 tick(s)"
      ]
    },
    {
      "commands": [
        "time query gametime"
      ],
      "log": [
        "[18:06:52] [Server thread/INFO]: System chat: The game time is 51 tick(s)"
      ]
    },
    {
      "commands": [
        "execute if block 3 100 3 repeater[powered=false] run say PASS-diode-12"
      ],
      "log": [
        "[18:06:52] [Server thread/INFO]: [Not Secure] [Server] PASS-diode-12"
      ]
    }
  ],
  "piston": [
    {
      "commands": [
        "setblock 1 100 5 piston[facing=east]",
        "fill 2 100 5 13 100 5 stone",
        "setblock 0 100 5 redstone_block"
      ],
      "log": [
        "[18:06:52] [Server thread/INFO]: System chat: Changed the block at 1, 100, 5",
        "[18:06:52] [Server thread/INFO]: System chat: Successfully filled 12 block(s)",
        "[18:06:52] [Server thread/INFO]: System chat: Changed the block at 0, 100, 5"
      ]
    },
    {
      "commands": [
        "setblock 1 100 7 piston[facing=east]",
        "fill 2 100 7 14 100 7 stone",
        "setblock 0 100 7 redstone_block"
      ],
      "log": [
        "[18:06:52] [Server thread/INFO]: System chat: Changed the block at 1, 100, 7",
        "[18:06:52] [Server thread/INFO]: System chat: Successfully filled 13 block(s)",
        "[18:06:52] [Server thread/INFO]: System chat: Changed the block at 0, 100, 7"
      ]
    },
    {
      "commands": [
        "tick step 1"
      ],
      "log": [
        "[18:06:53] [Server thread/INFO]: System chat: Stepping 1 tick(s)"
      ]
    },
    {
      "commands": [
        "time query gametime"
      ],
      "log": [
        "[18:06:53] [Server thread/INFO]: System chat: The game time is 52 tick(s)"
      ]
    },
    {
      "commands": [
        "execute if block 14 100 5 moving_piston run say PASS-push-1",
        "execute if block 1 100 7 piston[extended=false] run say PASS-blocked-1",
        "data get block 14 100 5 progress"
      ],
      "log": [
        "[18:06:53] [Server thread/INFO]: [Not Secure] [Server] PASS-push-1",
        "[18:06:53] [Server thread/INFO]: [Not Secure] [Server] PASS-blocked-1",
        "[18:06:53] [Server thread/INFO]: System chat: 14, 100, 5 has the following block data: 0.0f"
      ]
    },
    {
      "commands": [
        "tick step 1"
      ],
      "log": [
        "[18:06:53] [Server thread/INFO]: System chat: Stepping 1 tick(s)"
      ]
    },
    {
      "commands": [
        "time query gametime"
      ],
      "log": [
        "[18:06:54] [Server thread/INFO]: System chat: The game time is 53 tick(s)"
      ]
    },
    {
      "commands": [
        "execute if block 14 100 5 moving_piston run say PASS-push-2",
        "execute if block 1 100 7 piston[extended=false] run say PASS-blocked-2",
        "data get block 14 100 5 progress"
      ],
      "log": [
        "[18:06:54] [Server thread/INFO]: [Not Secure] [Server] PASS-push-2",
        "[18:06:54] [Server thread/INFO]: [Not Secure] [Server] PASS-blocked-2",
        "[18:06:54] [Server thread/INFO]: System chat: 14, 100, 5 has the following block data: 0.5f"
      ]
    },
    {
      "commands": [
        "tick step 1"
      ],
      "log": [
        "[18:06:54] [Server thread/INFO]: System chat: Stepping 1 tick(s)"
      ]
    },
    {
      "commands": [
        "time query gametime"
      ],
      "log": [
        "[18:06:54] [Server thread/INFO]: System chat: The game time is 54 tick(s)"
      ]
    },
    {
      "commands": [
        "execute if block 14 100 5 stone run say PASS-push-3",
        "execute if block 1 100 7 piston[extended=false] run say PASS-blocked-3"
      ],
      "log": [
        "[18:06:54] [Server thread/INFO]: [Not Secure] [Server] PASS-push-3",
        "[18:06:54] [Server thread/INFO]: [Not Secure] [Server] PASS-blocked-3"
      ]
    }
  ],
  "bulb": [
    {
      "commands": [
        "setblock 4 100 9 copper_bulb"
      ],
      "log": [
        "[18:06:54] [Server thread/INFO]: System chat: Changed the block at 4, 100, 9"
      ]
    },
    {
      "commands": [
        "setblock 4 101 9 redstone_block",
        "execute if block 4 100 9 copper_bulb[powered=true,lit=true] run say PASS-edge-1"
      ],
      "log": [
        "[18:06:55] [Server thread/INFO]: System chat: Changed the block at 4, 101, 9",
        "[18:06:55] [Server thread/INFO]: [Not Secure] [Server] PASS-edge-1"
      ]
    },
    {
      "commands": [
        "setblock 4 101 9 air",
        "execute if block 4 100 9 copper_bulb[powered=false,lit=true] run say PASS-edge-2"
      ],
      "log": [
        "[18:06:55] [Server thread/INFO]: System chat: Changed the block at 4, 101, 9",
        "[18:06:55] [Server thread/INFO]: [Not Secure] [Server] PASS-edge-2"
      ]
    },
    {
      "commands": [
        "setblock 4 101 9 redstone_block",
        "execute if block 4 100 9 copper_bulb[powered=true,lit=false] run say PASS-edge-3"
      ],
      "log": [
        "[18:06:55] [Server thread/INFO]: System chat: Changed the block at 4, 101, 9",
        "[18:06:55] [Server thread/INFO]: [Not Secure] [Server] PASS-edge-3"
      ]
    },
    {
      "commands": [
        "setblock 4 101 9 air",
        "execute if block 4 100 9 copper_bulb[powered=false,lit=false] run say PASS-edge-4"
      ],
      "log": [
        "[18:06:55] [Server thread/INFO]: System chat: Changed the block at 4, 101, 9",
        "[18:06:55] [Server thread/INFO]: [Not Secure] [Server] PASS-edge-4"
      ]
    }
  ],
  "armor": [
    {
      "commands": [
        "summon zombie 2 100 12 {Tags:[\"subject0\"],NoAI:1b,Health:20f}",
        "attribute @e[tag=subject0,limit=1] minecraft:armor base set 0",
        "attribute @e[tag=subject0,limit=1] minecraft:armor_toughness base set 0",
        "damage @e[tag=subject0,limit=1] 9 minecraft:mob_attack",
        "data get entity @e[tag=subject0,limit=1] Health"
      ],
      "log": [
        "[18:06:55] [Server thread/INFO]: System chat: Summoned new Zombie",
        "[18:06:55] [Server thread/INFO]: System chat: The base value for attribute Armor for entity Zombie set to 0.0",
        "[18:06:55] [Server thread/INFO]: System chat: The base value for attribute Armor Toughness for entity Zombie set to 0.0",
        "[18:06:55] [Server thread/INFO]: System chat: Applied 9.0 damage to Zombie",
        "[18:06:55] [Server thread/INFO]: System chat: Zombie has the following entity data: 11.0f"
      ]
    },
    {
      "commands": [
        "summon zombie 4 100 12 {Tags:[\"subject1\"],NoAI:1b,Health:20f}",
        "attribute @e[tag=subject1,limit=1] minecraft:armor base set 20",
        "attribute @e[tag=subject1,limit=1] minecraft:armor_toughness base set 0",
        "damage @e[tag=subject1,limit=1] 9 minecraft:mob_attack",
        "data get entity @e[tag=subject1,limit=1] Health"
      ],
      "log": [
        "[18:06:55] [Server thread/INFO]: System chat: Summoned new Zombie",
        "[18:06:55] [Server thread/INFO]: System chat: The base value for attribute Armor for entity Zombie set to 20.0",
        "[18:06:55] [Server thread/INFO]: System chat: The base value for attribute Armor Toughness for entity Zombie set to 0.0",
        "[18:06:55] [Server thread/INFO]: System chat: Applied 9.0 damage to Zombie",
        "[18:06:55] [Server thread/INFO]: System chat: Zombie has the following entity data: 16.58f"
      ]
    },
    {
      "commands": [
        "summon zombie 6 100 12 {Tags:[\"subject2\"],NoAI:1b,Health:20f}",
        "attribute @e[tag=subject2,limit=1] minecraft:armor base set 20",
        "attribute @e[tag=subject2,limit=1] minecraft:armor_toughness base set 8",
        "damage @e[tag=subject2,limit=1] 9 minecraft:mob_attack",
        "data get entity @e[tag=subject2,limit=1] Health"
      ],
      "log": [
        "[18:06:55] [Server thread/INFO]: System chat: Summoned new Zombie",
        "[18:06:55] [Server thread/INFO]: System chat: The base value for attribute Armor for entity Zombie set to 20.0",
        "[18:06:55] [Server thread/INFO]: System chat: The base value for attribute Armor Toughness for entity Zombie set to 8.0",
        "[18:06:55] [Server thread/INFO]: System chat: Applied 9.0 damage to Zombie",
        "[18:06:55] [Server thread/INFO]: System chat: Zombie has the following entity data: 17.39f"
      ]
    },
    {
      "commands": [
        "summon zombie 8 100 12 {Tags:[\"subject3\"],NoAI:1b,Health:20f}",
        "attribute @e[tag=subject3,limit=1] minecraft:armor base set 20",
        "attribute @e[tag=subject3,limit=1] minecraft:armor_toughness base set 8",
        "damage @e[tag=subject3,limit=1] 9 minecraft:fall",
        "data get entity @e[tag=subject3,limit=1] Health"
      ],
      "log": [
        "[18:06:55] [Server thread/INFO]: System chat: Summoned new Zombie",
        "[18:06:55] [Server thread/INFO]: System chat: The base value for attribute Armor for entity Zombie set to 20.0",
        "[18:06:55] [Server thread/INFO]: System chat: The base value for attribute Armor Toughness for entity Zombie set to 8.0",
        "[18:06:55] [Server thread/INFO]: System chat: Applied 9.0 damage to Zombie",
        "[18:06:55] [Server thread/INFO]: System chat: Zombie has the following entity data: 11.0f"
      ]
    }
  ],
  "rail": [
    {
      "commands": [
        "fill 2 104 2 6 104 6 stone",
        "setblock 4 105 3 rail[shape=north_south]",
        "setblock 4 105 5 rail[shape=north_south]",
        "setblock 5 105 4 rail[shape=east_west]",
        "setblock 4 105 4 rail",
        "execute if block 4 105 4 rail[shape=south_east] run say PASS-rail-initial",
        "setblock 3 105 4 lever[face=floor,powered=true]",
        "execute if block 4 105 4 rail[shape=north_east] run say PASS-rail-powered",
        "setblock 3 105 4 lever[face=floor,powered=false]",
        "execute if block 4 105 4 rail[shape=south_east] run say PASS-rail-reset"
      ],
      "log": [
        "[18:06:55] [Server thread/INFO]: System chat: Successfully filled 25 block(s)",
        "[18:06:55] [Server thread/INFO]: System chat: Changed the block at 4, 105, 3",
        "[18:06:55] [Server thread/INFO]: System chat: Changed the block at 4, 105, 5",
        "[18:06:55] [Server thread/INFO]: System chat: Changed the block at 5, 105, 4",
        "[18:06:55] [Server thread/INFO]: System chat: Changed the block at 4, 105, 4",
        "[18:06:55] [Server thread/INFO]: [Not Secure] [Server] PASS-rail-initial",
        "[18:06:55] [Server thread/INFO]: System chat: Changed the block at 3, 105, 4",
        "[18:06:55] [Server thread/INFO]: [Not Secure] [Server] PASS-rail-powered",
        "[18:06:55] [Server thread/INFO]: System chat: Changed the block at 3, 105, 4",
        "[18:06:55] [Server thread/INFO]: [Not Secure] [Server] PASS-rail-reset"
      ]
    }
  ],
  "furnace": [
    {
      "commands": [
        "setblock 1 105 9 furnace",
        "item replace block 1 105 9 container.0 with minecraft:cobblestone",
        "data merge block 1 105 9 {cooking_time_spent:41,cooking_total_time:200,lit_time_remaining:0}",
        "data get block 1 105 9 cooking_time_spent"
      ],
      "log": [
        "[18:06:55] [Server thread/INFO]: System chat: Changed the block at 1, 105, 9",
        "[18:06:55] [Server thread/INFO]: System chat: Replaced 1 slot(s) at 1, 105, 9 with [Cobblestone]",
        "[18:06:55] [Server thread/INFO]: System chat: Modified block data of 1, 105, 9",
        "[18:06:55] [Server thread/INFO]: System chat: 1, 105, 9 has the following block data: 41"
      ]
    },
    {
      "commands": [
        "setblock 4 105 9 furnace",
        "item replace block 4 105 9 container.0 with minecraft:cobblestone",
        "item replace block 4 105 9 container.2 with minecraft:stone 64",
        "data merge block 4 105 9 {cooking_time_spent:41,cooking_total_time:200,lit_time_remaining:20}",
        "data get block 4 105 9 cooking_time_spent"
      ],
      "log": [
        "[18:06:55] [Server thread/INFO]: System chat: Changed the block at 4, 105, 9",
        "[18:06:55] [Server thread/INFO]: System chat: Replaced 1 slot(s) at 4, 105, 9 with [Cobblestone]",
        "[18:06:55] [Server thread/INFO]: System chat: Replaced 1 slot(s) at 4, 105, 9 with [Stone]",
        "[18:06:55] [Server thread/INFO]: System chat: Modified block data of 4, 105, 9",
        "[18:06:55] [Server thread/INFO]: System chat: 4, 105, 9 has the following block data: 41"
      ]
    },
    {
      "commands": [
        "setblock 7 105 9 furnace",
        "item replace block 7 105 9 container.0 with minecraft:cobblestone",
        "data merge block 7 105 9 {cooking_time_spent:41,cooking_total_time:200,lit_time_remaining:20}",
        "data get block 7 105 9 cooking_time_spent"
      ],
      "log": [
        "[18:06:56] [Server thread/INFO]: System chat: Changed the block at 7, 105, 9",
        "[18:06:56] [Server thread/INFO]: System chat: Replaced 1 slot(s) at 7, 105, 9 with [Cobblestone]",
        "[18:06:56] [Server thread/INFO]: System chat: Modified block data of 7, 105, 9",
        "[18:06:56] [Server thread/INFO]: System chat: 7, 105, 9 has the following block data: 41"
      ]
    },
    {
      "commands": [
        "tick step 1"
      ],
      "log": [
        "[18:06:56] [Server thread/INFO]: System chat: Stepping 1 tick(s)"
      ]
    },
    {
      "commands": [
        "time query gametime"
      ],
      "log": [
        "[18:06:56] [Server thread/INFO]: System chat: The game time is 55 tick(s)"
      ]
    },
    {
      "commands": [
        "data get block 1 105 9 cooking_time_spent",
        "data get block 4 105 9 cooking_time_spent",
        "data get block 7 105 9 cooking_time_spent"
      ],
      "log": [
        "[18:06:56] [Server thread/INFO]: System chat: 1, 105, 9 has the following block data: 39",
        "[18:06:56] [Server thread/INFO]: System chat: 4, 105, 9 has the following block data: 0",
        "[18:06:56] [Server thread/INFO]: System chat: 7, 105, 9 has the following block data: 42"
      ]
    },
    {
      "commands": [
        "tick step 1"
      ],
      "log": [
        "[18:06:56] [Server thread/INFO]: System chat: Stepping 1 tick(s)"
      ]
    },
    {
      "commands": [
        "time query gametime"
      ],
      "log": [
        "[18:06:57] [Server thread/INFO]: System chat: The game time is 56 tick(s)"
      ]
    },
    {
      "commands": [
        "data get block 1 105 9 cooking_time_spent",
        "data get block 4 105 9 cooking_time_spent",
        "data get block 7 105 9 cooking_time_spent"
      ],
      "log": [
        "[18:06:57] [Server thread/INFO]: System chat: 1, 105, 9 has the following block data: 37",
        "[18:06:57] [Server thread/INFO]: System chat: 4, 105, 9 has the following block data: 0",
        "[18:06:57] [Server thread/INFO]: System chat: 7, 105, 9 has the following block data: 43"
      ]
    },
    {
      "commands": [
        "tick step 1"
      ],
      "log": [
        "[18:06:57] [Server thread/INFO]: System chat: Stepping 1 tick(s)"
      ]
    },
    {
      "commands": [
        "time query gametime"
      ],
      "log": [
        "[18:06:57] [Server thread/INFO]: System chat: The game time is 57 tick(s)"
      ]
    },
    {
      "commands": [
        "data get block 1 105 9 cooking_time_spent",
        "data get block 4 105 9 cooking_time_spent",
        "data get block 7 105 9 cooking_time_spent"
      ],
      "log": [
        "[18:06:57] [Server thread/INFO]: System chat: 1, 105, 9 has the following block data: 35",
        "[18:06:57] [Server thread/INFO]: System chat: 4, 105, 9 has the following block data: 0",
        "[18:06:57] [Server thread/INFO]: System chat: 7, 105, 9 has the following block data: 44"
      ]
    }
  ],
  "water": [
    {
      "commands": [
        "fill 0 110 1 10 111 3 stone",
        "fill 1 111 2 9 111 2 air",
        "setblock 1 111 2 water"
      ],
      "log": [
        "[18:06:57] [Server thread/INFO]: System chat: Successfully filled 66 block(s)",
        "[18:06:57] [Server thread/INFO]: System chat: Successfully filled 9 block(s)",
        "[18:06:57] [Server thread/INFO]: System chat: Changed the block at 1, 111, 2"
      ]
    },
    {
      "commands": [
        "tick step 40"
      ],
      "log": [
        "[18:06:57] [Server thread/INFO]: System chat: Stepping 40 tick(s)"
      ]
    },
    {
      "commands": [
        "time query gametime"
      ],
      "log": [
        "[18:07:02] [Server thread/INFO]: System chat: The game time is 97 tick(s)"
      ]
    },
    {
      "commands": [
        "execute if block 1 111 2 water[level=0] run say PASS-water-source",
        "execute if block 5 111 2 water[level=4] run say PASS-water-four",
        "execute if block 8 111 2 water[level=7] run say PASS-water-seven",
        "execute if block 9 111 2 air run say PASS-water-end"
      ],
      "log": [
        "[18:07:02] [Server thread/INFO]: [Not Secure] [Server] PASS-water-source",
        "[18:07:02] [Server thread/INFO]: [Not Secure] [Server] PASS-water-four",
        "[18:07:02] [Server thread/INFO]: [Not Secure] [Server] PASS-water-seven",
        "[18:07:02] [Server thread/INFO]: [Not Secure] [Server] PASS-water-end"
      ]
    }
  ],
  "tnt": [
    {
      "commands": [
        "setblock 13 100 14 tnt",
        "setblock 13 101 14 redstone_block",
        "execute if block 13 100 14 air run say PASS-tnt-air",
        "execute if entity @e[type=minecraft:tnt] run say PASS-primed",
        "execute if entity @e[type=minecraft:tnt]"
      ],
      "log": [
        "[18:07:02] [Server thread/INFO]: System chat: Changed the block at 13, 100, 14",
        "[18:07:02] [Server thread/INFO]: System chat: Changed the block at 13, 101, 14",
        "[18:07:02] [Server thread/INFO]: [Not Secure] [Server] PASS-tnt-air",
        "[18:07:02] [Server thread/INFO]: [Not Secure] [Server] PASS-primed",
        "[18:07:02] [Server thread/INFO]: System chat: Test passed. Count: 1"
      ]
    }
  ]
};
