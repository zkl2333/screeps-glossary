# screeps-glossary

极简、零运行时依赖、单 JSON 真源的 Screeps 中英双语术语词典（`en` / `zh-Hans`），面向移动客户端、Bot 监控面板、文档工具与 AI 协作场景提供统一命名口径。

## 目录结构

仓库严格保持 5 个文件，零构建步骤、零运行时依赖：

- `glossary.json` — 唯一真源词典，包含 `resources`、`structures`、`powers`、`terms` 四个顶层字典
- `index.js` — 极薄 CommonJS 导出层，同时兼容 CJS 与 ESM 具名/默认导入
- `index.d.ts` — 兼容 TypeScript 4.0+ 与 TS 5 的完整类型声明
- `package.json` — 包元信息（MIT）
- `README.md` — 使用说明、术语口径约定与完整双语对照表

## 各端引入方式

### Node.js (CommonJS)

```js
const { resources, structures, powers, terms, glossary } = require('screeps-glossary');
// 或直接默认引用
const pkg = require('screeps-glossary');
console.log(pkg.resources.XUH2O.zhHans); // "T3 攻击强化"
```

### Node.js (ESM)

```js
import glossary, { resources, structures, powers, terms } from 'screeps-glossary';

console.log(glossary.structures.powerSpawn.zhHans); // "Power Spawn"
console.log(powers.PWR_GENERATE_OPS.zhHans); // "生成 ops"
```

### TypeScript (4.0+ / 5.x)

```ts
import glossary, {
  resources,
  type Glossary,
  type ResourceCode,
  type StructureCode,
} from 'screeps-glossary';

const code: ResourceCode = 'ghodium_melt';
const label = resources[code].shortZh ?? resources[code].zhHans; // "熔融 G"
```

### Expo Metro / esbuild / Jest 26 / 直接读取 JSON

`index.js` 基于标准 `require('./glossary.json')` 实现，`main` 与 `exports` 均指向零构建静态文件，可在 Expo Metro、esbuild、Jest 26 等环境下开箱即用；非 JS 环境也可直接读取 `glossary.json`：

```js
import rawGlossary from 'screeps-glossary/glossary.json';
```

## 核心翻译口径约定

1. **`Shard` 保持原词**：一律保留 `Shard` 原词，跨端统一称作 `Shard` / `跨 Shard`。
2. **矿物元素边界**：仅 `H`（氢）、`O`（氧）、`X`（催化剂）译为中文；5 种虚构矿（`U` / `L` / `K` / `Z` / `G`）一律保留英文原词（`Utrium` / `Lemergium` / `Keanium` / `Zynthium` / `Ghodium`）及字母代码；压缩矿与基础合剂采用「压缩 U/L/Z/K 棒」「熔融 G」「ZK 合剂」「UL 合剂」。
3. **保留英文原词的资源与账号道具**：`power`（Power）、`ops`（Ops）、`token`（Subscription Token / Token）、`pixel`（Pixel）、`accessKey`（Access Key）全部保留英文原词不翻；窄屏紧凑场景使用 `shortZh`（当其与 `zhHans` 不同时提供）。
4. **单位与高频概念**：`Creep` / `creep`、`Power Creep`、`Power Spawn`、`Power Bank` 等专有名词保留英文原词；`Link`、`Tick`、`Segment` 等社区通用标识符保持可辨识的英文缩写或双语标注。

### 禁止错译说明

为避免跨项目术语分裂或语义失真，业务译文中严禁出现以下错译：
- 不得将 `Shard` 译为「分片」或「镜面」。
- 不得对 `U`/`L`/`K`/`Z`/`G` 错套现实化学元素名（如「铀」「锂」「钾」「锌」）或使用自造词（如「幽灵矿」）。

---

## 完整术语对照表

### 1. 资源与商品 (`resources` · 88)

| Code | English (`en`) | 中文全称 (`zhHans`) | 窄屏短名 (`shortZh`) | 分组 (`category`) |
| --- | --- | --- | --- | --- |
| `energy` | Energy | 能量 | — | `base` |
| `power` | Power | Power | — | `base` |
| `ops` | Ops | Ops | — | `base` |
| `H` | Hydrogen (H) | 氢 (Hydrogen) | 氢 | `mineral` |
| `O` | Oxygen (O) | 氧 (Oxygen) | 氧 | `mineral` |
| `U` | Utrium (U) | Utrium (U) | Utrium | `mineral` |
| `L` | Lemergium (L) | Lemergium (L) | Lemergium | `mineral` |
| `K` | Keanium (K) | Keanium (K) | Keanium | `mineral` |
| `Z` | Zynthium (Z) | Zynthium (Z) | Zynthium | `mineral` |
| `X` | Catalyst (X) | 催化剂 (Catalyst) | 催化剂 | `mineral` |
| `G` | Ghodium (G) | Ghodium (G) | Ghodium | `mineral` |
| `token` | Subscription Token | Subscription Token | Token | `account` |
| `pixel` | Pixel | Pixel | — | `account` |
| `cpuUnlock` | CPU Unlock | CPU 解锁卡 | CPU 解锁 | `account` |
| `accessKey` | Access Key | Access Key | — | `account` |
| `OH` | Hydroxide (OH) | 氢氧根 (OH) | OH | `compound` |
| `ZK` | Zynthium Keanite (ZK) | ZK 合剂 (Zynthium Keanite) | ZK | `compound` |
| `UL` | Utrium Lemergite (UL) | UL 合剂 (Utrium Lemergite) | UL | `compound` |
| `UH` | T1 Attack Boost | T1 攻击强化 | T1 攻击 | `compound` |
| `UO` | T1 Harvest Boost | T1 采集强化 | T1 采集 | `compound` |
| `KH` | T1 Carry Boost | T1 运载强化 | T1 运载 | `compound` |
| `KO` | T1 Ranged Boost | T1 远程强化 | T1 远程 | `compound` |
| `LH` | T1 Build/Repair Boost | T1 建造/维修强化 | T1 建造 | `compound` |
| `LO` | T1 Heal Boost | T1 治疗强化 | T1 治疗 | `compound` |
| `ZH` | T1 Dismantle Boost | T1 拆除强化 | T1 拆除 | `compound` |
| `ZO` | T1 Move Boost | T1 移动强化 | T1 移动 | `compound` |
| `GH` | T1 Upgrade Boost | T1 升级强化 | T1 升级 | `compound` |
| `GO` | T1 Tough Boost | T1 减伤强化 | T1 减伤 | `compound` |
| `UH2O` | T2 Attack Boost | T2 攻击强化 | T2 攻击 | `compound` |
| `UHO2` | T2 Harvest Boost | T2 采集强化 | T2 采集 | `compound` |
| `KH2O` | T2 Carry Boost | T2 运载强化 | T2 运载 | `compound` |
| `KHO2` | T2 Ranged Boost | T2 远程强化 | T2 远程 | `compound` |
| `LH2O` | T2 Build/Repair Boost | T2 建造/维修强化 | T2 建造 | `compound` |
| `LHO2` | T2 Heal Boost | T2 治疗强化 | T2 治疗 | `compound` |
| `ZH2O` | T2 Dismantle Boost | T2 拆除强化 | T2 拆除 | `compound` |
| `ZHO2` | T2 Move Boost | T2 移动强化 | T2 移动 | `compound` |
| `GH2O` | T2 Upgrade Boost | T2 升级强化 | T2 升级 | `compound` |
| `GHO2` | T2 Tough Boost | T2 减伤强化 | T2 减伤 | `compound` |
| `XUH2O` | T3 Attack Boost | T3 攻击强化 | T3 攻击 | `compound` |
| `XUHO2` | T3 Harvest Boost | T3 采集强化 | T3 采集 | `compound` |
| `XKH2O` | T3 Carry Boost | T3 运载强化 | T3 运载 | `compound` |
| `XKHO2` | T3 Ranged Boost | T3 远程强化 | T3 远程 | `compound` |
| `XLH2O` | T3 Build/Repair Boost | T3 建造/维修强化 | T3 建造 | `compound` |
| `XLHO2` | T3 Heal Boost | T3 治疗强化 | T3 治疗 | `compound` |
| `XZH2O` | T3 Dismantle Boost | T3 拆除强化 | T3 拆除 | `compound` |
| `XZHO2` | T3 Move Boost | T3 移动强化 | T3 移动 | `compound` |
| `XGH2O` | T3 Upgrade Boost | T3 升级强化 | T3 升级 | `compound` |
| `XGHO2` | T3 Tough Boost | T3 减伤强化 | T3 减伤 | `compound` |
| `utrium_bar` | Utrium Bar | 压缩 U 棒 (Utrium Bar) | 压缩 U | `compressed` |
| `lemergium_bar` | Lemergium Bar | 压缩 L 棒 (Lemergium Bar) | 压缩 L | `compressed` |
| `zynthium_bar` | Zynthium Bar | 压缩 Z 棒 (Zynthium Bar) | 压缩 Z | `compressed` |
| `keanium_bar` | Keanium Bar | 压缩 K 棒 (Keanium Bar) | 压缩 K | `compressed` |
| `ghodium_melt` | Ghodium Melt | 熔融 G (Ghodium Melt) | 熔融 G | `compressed` |
| `oxidant` | Oxidant | 氧化剂 | — | `compressed` |
| `reductant` | Reductant | 还原剂 | — | `compressed` |
| `purifier` | Purifier | 提纯剂 | — | `compressed` |
| `battery` | Battery | 电池 | — | `compressed` |
| `metal` | Metal | 金属 (Metal) | 金属 | `deposit` |
| `biomass` | Biomass | 生物质 (Biomass) | 生物质 | `deposit` |
| `silicon` | Silicon | 硅 (Silicon) | 硅 | `deposit` |
| `mist` | Mist | 薄雾 (Mist) | 薄雾 | `deposit` |
| `composite` | Composite | 复合材料 | — | `commodity` |
| `crystal` | Crystal | 晶体 | — | `commodity` |
| `liquid` | Liquid | 液态核心 | — | `commodity` |
| `wire` | Wire | 导线 (Wire) | 导线 | `commodity` |
| `switch` | Switch | 开关 (Switch) | 开关 | `commodity` |
| `transistor` | Transistor | 晶体管 | — | `commodity` |
| `microchip` | Microchip | 微芯片 | — | `commodity` |
| `circuit` | Circuit | 电路板 | — | `commodity` |
| `device` | Device | 精密设备 | — | `commodity` |
| `alloy` | Alloy | 合金 (Alloy) | 合金 | `commodity` |
| `tube` | Tube | 导管 (Tube) | 导管 | `commodity` |
| `fixtures` | Fixtures | 固定件 (Fixtures) | 固定件 | `commodity` |
| `frame` | Frame | 框架 (Frame) | 框架 | `commodity` |
| `hydraulics` | Hydraulics | 液压件 | — | `commodity` |
| `machine` | Machine | 机械装置 | — | `commodity` |
| `cell` | Cell | 细胞 (Cell) | 细胞 | `commodity` |
| `phlegm` | Phlegm | 黏液 (Phlegm) | 黏液 | `commodity` |
| `tissue` | Tissue | 组织 (Tissue) | 组织 | `commodity` |
| `muscle` | Muscle | 肌肉 (Muscle) | 肌肉 | `commodity` |
| `organoid` | Organoid | 类器官 | — | `commodity` |
| `organism` | Organism | 有机体 | — | `commodity` |
| `condensate` | Condensate | 冷凝液 | — | `commodity` |
| `concentrate` | Concentrate | 浓缩液 | — | `commodity` |
| `extract` | Extract | 萃取液 | — | `commodity` |
| `spirit` | Spirit | 精粹 (Spirit) | 精粹 | `commodity` |
| `emanation` | Emanation | 流溢 (Emanation) | 流溢 | `commodity` |
| `essence` | Essence | 本源 (Essence) | 本源 | `commodity` |

### 2. 建筑与房间对象 (`structures` · 34)

| Key | English (`en`) | 中文全称 (`zhHans`) | 窄屏短名 (`shortZh`) | 分组 (`category`) |
| --- | --- | --- | --- | --- |
| `spawn` | Spawn | 母巢 | — | `structure` |
| `extension` | Extension | 扩展 | — | `structure` |
| `road` | Road | 道路 | — | `structure` |
| `container` | Container | 容器 | — | `structure` |
| `storage` | Storage | 仓库 | — | `structure` |
| `tower` | Tower | 塔 | — | `structure` |
| `rampart` | Rampart | 城墙 | — | `structure` |
| `constructedWall` | Constructed Wall | 建筑墙壁 | — | `structure` |
| `link` | Link | Link | — | `structure` |
| `extractor` | Extractor | 矿机 | — | `structure` |
| `lab` | Lab | 实验室 | — | `structure` |
| `terminal` | Terminal | 终端 | — | `structure` |
| `observer` | Observer | 观察者 | — | `structure` |
| `factory` | Factory | 工厂 | — | `structure` |
| `powerSpawn` | Power Spawn | Power Spawn | — | `structure` |
| `nuker` | Nuker | 核弹发射井 | — | `structure` |
| `controller` | Controller | 控制器 | — | `natural` |
| `source` | Source | 能量源 | — | `natural` |
| `mineral` | Mineral | 矿物 | — | `natural` |
| `deposit` | Deposit | 沉积物 | — | `natural` |
| `powerBank` | Power Bank | Power Bank | — | `natural` |
| `portal` | Portal | 传送门 | — | `natural` |
| `keeperLair` | Keeper Lair | 守卫巢穴 | — | `npc` |
| `invaderCore` | Invader Core | 入侵核心 | — | `npc` |
| `terminalNode` | Terminal Node | 终端节点 | — | `roomObject` |
| `nuke` | Nuke | 核弹 | — | `roomObject` |
| `constructionSite` | Construction Site | 建筑工地 | 工地 | `roomObject` |
| `tombstone` | Tombstone | 墓碑 | — | `roomObject` |
| `ruin` | Ruin | 废墟 | — | `roomObject` |
| `flag` | Flag | 旗帜 | — | `roomObject` |
| `creep` | Creep | creep | — | `roomObject` |
| `powerCreep` | Power Creep | power creep | — | `roomObject` |
| `energy` | Dropped Energy | 掉落能量 | — | `roomObject` |
| `resource` | Dropped Resource | 掉落资源 | — | `roomObject` |

### 3. PowerCreep 职业与技能 (`powers` · 20)

| Key | ID (`id`) | English (`en`) | 中文全称 (`zhHans`) | 分组 (`category`) |
| --- | --- | --- | --- | --- |
| `operator` | — | Operator | 操作员 | `class` |
| `PWR_GENERATE_OPS` | `1` | Generate Ops | 生成 ops | `economy` |
| `PWR_OPERATE_SPAWN` | `2` | Operate Spawn | 强化母巢 | `economy` |
| `PWR_OPERATE_TOWER` | `3` | Operate Tower | 强化塔 | `defense` |
| `PWR_OPERATE_STORAGE` | `4` | Operate Storage | 扩容仓库 | `logistics` |
| `PWR_OPERATE_LAB` | `5` | Operate Lab | 加速实验室 | `economy` |
| `PWR_OPERATE_EXTENSION` | `6` | Operate Extension | 充能扩展 | `logistics` |
| `PWR_OPERATE_OBSERVER` | `7` | Operate Observer | 强化观察者 | `logistics` |
| `PWR_OPERATE_TERMINAL` | `8` | Operate Terminal | 强化终端 | `logistics` |
| `PWR_DISRUPT_SPAWN` | `9` | Disrupt Spawn | 干扰敌方母巢 | `offense` |
| `PWR_DISRUPT_TOWER` | `10` | Disrupt Tower | 干扰敌方塔 | `offense` |
| `PWR_DISRUPT_SOURCE` | `11` | Disrupt Source | 冻结能量源 | `offense` |
| `PWR_SHIELD` | `12` | Shield | 能量护盾 | `defense` |
| `PWR_REGEN_SOURCE` | `13` | Regen Source | 能量源再生 | `economy` |
| `PWR_REGEN_MINERAL` | `14` | Regen Mineral | 矿物再生 | `economy` |
| `PWR_DISRUPT_TERMINAL` | `15` | Disrupt Terminal | 封锁敌方终端 | `offense` |
| `PWR_OPERATE_POWER` | `16` | Operate Power | 强化 Power Spawn | `economy` |
| `PWR_FORTIFY` | `17` | Fortify | 绝对加固 | `defense` |
| `PWR_OPERATE_CONTROLLER` | `18` | Operate Controller | 强化控制器 | `economy` |
| `PWR_OPERATE_FACTORY` | `19` | Operate Factory | 赋能工厂 | `economy` |

### 4. 跨端高频通用术语 (`terms` · 35)

| Key | English (`en`) | 中文全称 (`zhHans`) | 窄屏短名 (`shortZh`) |
| --- | --- | --- | --- |
| `shard` | Shard | Shard | — |
| `cpu` | CPU | CPU | — |
| `bucket` | Bucket | CPU Bucket | 桶 |
| `gcl` | Global Control Level (GCL) | 全局控制等级 (GCL) | GCL |
| `gpl` | Global Power Level (GPL) | 全局 Power 等级 (GPL) | GPL |
| `rcl` | Room Control Level (RCL) | 控制器等级 (RCL) | RCL |
| `credits` | Credits | 信用点 | — |
| `ttl` | Time to Live (TTL) | 剩余寿命 | TTL |
| `safeMode` | Safe Mode | 安全模式 | — |
| `segment` | Segment | 存储段 (Segment) | Segment |
| `room` | Room | 房间 | — |
| `creep` | Creep | creep | — |
| `powerCreep` | Power Creep | Power Creep | power creep |
| `flag` | Flag | 旗帜 | — |
| `constructionSite` | Construction Site | 建筑工地 | 工地 |
| `tick` | Tick | Tick | — |
| `memory` | Memory | 内存 (Memory) | Memory |
| `bodyPart` | Body Part | 身体部件 | 部件 |
| `fatigue` | Fatigue | 疲劳 | — |
| `hits` | Hits | 耐久 | 血量 |
| `highway` | Highway | 高速公路 | — |
| `sourceKeeperRoom` | Keeper Room (SK) | 守卫房 (SK) | SK |
| `centerPortal` | Center Portal | 中心传送门 | — |
| `noviceArea` | Novice Area | 新手区 | — |
| `respawnArea` | Respawn Area | 重生区 | — |
| `stronghold` | Stronghold | 要塞 | — |
| `terrainPlain` | Plain | 平地 | — |
| `terrainSwamp` | Swamp | 沼泽 | — |
| `terrainWall` | Natural Wall | 天然墙壁 | 自然墙 |
| `reservation` | Reservation | 预订 | — |
| `roomVisual` | RoomVisual | 房间视觉效果 (RoomVisual) | RoomVisual |
| `mapVisual` | Map Visuals | 地图视觉效果 | MapVisual |
| `boost` | Boost | 强化 | — |
| `marketFee` | Order Fee | 挂单手续费 | 手续费 |
| `freight` | Freight | 能量路费 | 路费 |
