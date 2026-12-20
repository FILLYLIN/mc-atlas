window.MC_CHAPTERS = [
  {
    "id": "water",
    "title": "水为什么只能流七格？",
    "summary": "一格水源的量是 8。平地上每向外传一格就减 1，剩余量归零时，这一格保持干燥。",
    "art": "water",
    "tag": "流体模拟",
    "group": "世界",
    "trial": "water",
    "object": "water",
    "methods": [
      "FlowingFluid.spread",
      "FlowingFluid.getNewLiquid",
      "WaterFluid.getDropOff",
      "FlowingFluid.getSpread"
    ],
    "classes": [
      "net.minecraft.world.level.material.FlowingFluid",
      "net.minecraft.world.level.material.WaterFluid"
    ]
  },
  {
    "id": "portal",
    "title": "下界传送门如何配对？",
    "summary": "坐标换算只给出搜索中心。候选门的高度、搜索方向和世界边界都会改变最终出口。",
    "art": "nether",
    "tag": "维度传送",
    "group": "世界",
    "object": "nether_portal",
    "methods": [
      "NetherPortalBlock.getPortalDestination",
      "PortalForcer.findClosestPortalPosition",
      "NetherPortalBlock.getExitPortal",
      "NetherPortalBlock.createDimensionTransition"
    ],
    "classes": [
      "net.minecraft.world.level.block.NetherPortalBlock",
      "net.minecraft.world.level.portal.PortalForcer"
    ]
  },
  {
    "id": "end-platform",
    "title": "进入末地时，哪些方块会被重置？",
    "summary": "入境会重新检查一个 5 × 5 × 4 的空间。底层补齐黑曜石，上方三层留空，共检查 100 格。",
    "art": "end",
    "tag": "末地平台",
    "group": "世界",
    "object": "end_portal",
    "methods": [
      "EndPortalBlock.getPortalDestination",
      "EndPlatformFeature.createEndPlatform",
      "EndPlatformFeature.place"
    ],
    "classes": [
      "net.minecraft.world.level.block.EndPortalBlock",
      "net.minecraft.world.level.levelgen.feature.EndPlatformFeature"
    ]
  },
  {
    "id": "block-update",
    "title": "红石灯为什么亮得快、灭得慢？",
    "summary": "红石灯收到供电立即点亮，断电后延迟 4 个游戏刻再检查信号。第 3 刻恢复供电就能阻止熄灭。",
    "art": "timing",
    "tag": "方块更新",
    "group": "红石",
    "trial": "lamp",
    "object": "redstone_lamp",
    "methods": [
      "Level.setBlock",
      "RedstoneLampBlock.neighborChanged",
      "RedstoneLampBlock.tick"
    ],
    "classes": [
      "net.minecraft.world.level.Level",
      "net.minecraft.world.level.block.RedstoneLampBlock"
    ]
  },
  {
    "id": "scheduled-tick",
    "title": "中继器会吞掉一个短脉冲吗？",
    "summary": "三级中继器只接收 1 个游戏刻的高电平，输出仍从第 6 刻持续到第 12 刻之前。关键在到期回调的关灯分支。",
    "art": "redstone",
    "tag": "计划刻",
    "group": "红石",
    "trial": "pulse",
    "object": "repeater",
    "methods": [
      "RepeaterBlock.getDelay",
      "DiodeBlock.checkTickOnNeighbor",
      "DiodeBlock.tick",
      "LevelChunkTicks.schedule"
    ],
    "classes": [
      "net.minecraft.world.level.block.RepeaterBlock",
      "net.minecraft.world.level.block.DiodeBlock",
      "net.minecraft.world.ticks.LevelChunkTicks"
    ]
  },
  {
    "id": "micro-timing",
    "title": "同一游戏刻内，谁先执行？",
    "summary": "方块计划刻、流体刻、方块事件、实体与方块实体分阶段推进。计划刻还有自己的排序和执行预算。",
    "art": "village",
    "tag": "刻内时序",
    "group": "红石",
    "methods": [
      "ServerLevel.tick",
      "LevelTicks.collectTicks",
      "ServerLevel.tickBlock",
      "ServerLevel.runBlockEvents"
    ],
    "classes": [
      "net.minecraft.server.level.ServerLevel",
      "net.minecraft.world.ticks.LevelTicks"
    ]
  },
  {
    "id": "piston",
    "title": "活塞推到第十二块时发生了什么？",
    "summary": "12 块石头可以整体移动，13 块会让伸出检查失败。成功时末端先出现移动占位方块，第三次步进才读到石头。",
    "art": "piston",
    "tag": "活塞运动",
    "group": "红石",
    "trial": "piston",
    "object": "piston",
    "methods": [
      "PistonBaseBlock.checkIfExtend",
      "PistonStructureResolver.addBlockLine",
      "PistonBaseBlock.triggerEvent",
      "PistonMovingBlockEntity.tick",
      "PistonMovingBlockEntity.saveAdditional"
    ],
    "classes": [
      "net.minecraft.world.level.block.piston.PistonBaseBlock",
      "net.minecraft.world.level.block.piston.PistonStructureResolver",
      "net.minecraft.world.level.block.piston.PistonMovingBlockEntity"
    ]
  },
  {
    "id": "instant-components",
    "title": "铜灯怎样记住上一次通电？",
    "summary": "POWERED 记录当前供电，LIT 保存亮灭状态。一次完整的通断只翻转一次 LIT，下一次上升沿才会再次翻转。",
    "art": "canal",
    "tag": "瞬时元件",
    "group": "红石",
    "trial": "bulb",
    "object": "copper_bulb",
    "methods": [
      "CopperBulbBlock.neighborChanged",
      "CopperBulbBlock.checkAndFlip",
      "CopperBulbBlock.getAnalogOutputSignal"
    ],
    "classes": [
      "net.minecraft.world.level.block.CopperBulbBlock"
    ]
  },
  {
    "id": "block-entity",
    "title": "熔炉停火后，进度为什么会倒退？",
    "summary": "燃料时间、烧炼进度和方块亮灭分别更新。燃料耗尽时进度可能逐刻倒退，输出槽堵塞则会直接清零。",
    "art": "machines",
    "tag": "方块实体",
    "group": "世界",
    "trial": "furnace",
    "object": "furnace",
    "methods": [
      "Level.tickBlockEntities",
      "AbstractFurnaceBlockEntity.serverTick",
      "AbstractFurnaceBlockEntity.canBurn",
      "AbstractFurnaceBlockEntity.getTotalCookTime"
    ],
    "classes": [
      "net.minecraft.world.level.Level",
      "net.minecraft.world.level.block.entity.AbstractFurnaceBlockEntity"
    ]
  },
  {
    "id": "entity-motion",
    "title": "两只活塞能把实体推多远？",
    "summary": "活塞位移按游戏时间和坐标轴分别累计。相同方向的多次推动受到 0.51 格限制，之后还要经过碰撞裁剪。",
    "art": "cave",
    "tag": "碰撞裁剪",
    "group": "实体",
    "methods": [
      "Entity.move",
      "Entity.limitPistonMovement",
      "Entity.applyPistonMovementRestriction",
      "Entity.collide"
    ],
    "classes": [
      "net.minecraft.world.entity.Entity"
    ]
  },
  {
    "id": "armor",
    "title": "20 点护甲能挡住多少伤害？",
    "summary": "同样承受 9 点攻击，护甲 20 的僵尸剩余 16.58 点生命。把韧性从 0 提到 8，剩余生命增加到 17.39。",
    "art": "armor",
    "tag": "伤害结算",
    "group": "实体",
    "trial": "armor",
    "object": "zombie",
    "methods": [
      "LivingEntity.getDamageAfterArmorAbsorb",
      "CombatRules.getDamageAfterAbsorb",
      "LivingEntity.actuallyHurt",
      "LivingEntity.getDamageAfterMagicAbsorb"
    ],
    "classes": [
      "net.minecraft.world.entity.LivingEntity",
      "net.minecraft.world.damagesource.CombatRules"
    ]
  },
  {
    "id": "explosion",
    "title": "爆炸为什么会留下不规则的坑？",
    "summary": "爆炸从立方体外壳取 1,352 个方向。每条射线独立抽取初始强度，沿途遇到方块和流体就损耗能量。",
    "art": "creeper",
    "tag": "爆炸传播",
    "group": "实体",
    "trial": "legacy",
    "object": "obsidian",
    "methods": [
      "ServerExplosion.calculateExplodedPositions",
      "ExplosionDamageCalculator.getBlockExplosionResistance",
      "ServerExplosion.getSeenPercent"
    ],
    "classes": [
      "net.minecraft.world.level.ServerExplosion",
      "net.minecraft.world.level.ExplosionDamageCalculator"
    ]
  },
  {
    "id": "tnt",
    "title": "点燃 TNT 后，方块还在吗？",
    "summary": "普通红石点燃会生成一个实体并移除方块。复制假说还需要证明活塞已经保存 TNT 状态，且能在点燃之后恢复它。",
    "art": "tnt",
    "tag": "TNT 复制",
    "group": "红石",
    "trial": "tnt",
    "object": "tnt",
    "methods": [
      "TntBlock.neighborChanged",
      "TntBlock.prime",
      "PistonBaseBlock.moveBlocks",
      "PistonMovingBlockEntity.tick"
    ],
    "classes": [
      "net.minecraft.world.level.block.TntBlock",
      "net.minecraft.world.level.block.piston.PistonBaseBlock",
      "net.minecraft.world.level.block.piston.PistonMovingBlockEntity"
    ]
  },
  {
    "id": "rail",
    "title": "三向道岔通电后，矿车会往哪拐？",
    "summary": "在北、南、东三条支路之间，从东侧进入道岔的矿车，断电时向南转，通电时向北转。服务器可以直接读出轨道的朝向。",
    "art": "rail",
    "tag": "铁轨转向",
    "group": "红石",
    "trial": "rail",
    "object": "rail",
    "methods": [
      "RailBlock.updateState",
      "RailState.countPotentialConnections",
      "RailState.place"
    ],
    "classes": [
      "net.minecraft.world.level.block.RailBlock",
      "net.minecraft.world.level.block.RailState"
    ]
  }
];
