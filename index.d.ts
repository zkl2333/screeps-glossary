export type ResourceCategory =
  | 'base'
  | 'mineral'
  | 'compound'
  | 'compressed'
  | 'deposit'
  | 'commodity'
  | 'account';

export type StructureCategory =
  | 'structure'
  | 'natural'
  | 'npc'
  | 'roomObject';

export type PowerCategory =
  | 'class'
  | 'economy'
  | 'defense'
  | 'offense'
  | 'logistics';

export type ResourceCode =
  | 'energy'
  | 'power'
  | 'ops'
  | 'H'
  | 'O'
  | 'U'
  | 'L'
  | 'K'
  | 'Z'
  | 'X'
  | 'G'
  | 'token'
  | 'pixel'
  | 'cpuUnlock'
  | 'accessKey'
  | 'OH'
  | 'ZK'
  | 'UL'
  | 'UH'
  | 'UO'
  | 'KH'
  | 'KO'
  | 'LH'
  | 'LO'
  | 'ZH'
  | 'ZO'
  | 'GH'
  | 'GO'
  | 'UH2O'
  | 'UHO2'
  | 'KH2O'
  | 'KHO2'
  | 'LH2O'
  | 'LHO2'
  | 'ZH2O'
  | 'ZHO2'
  | 'GH2O'
  | 'GHO2'
  | 'XUH2O'
  | 'XUHO2'
  | 'XKH2O'
  | 'XKHO2'
  | 'XLH2O'
  | 'XLHO2'
  | 'XZH2O'
  | 'XZHO2'
  | 'XGH2O'
  | 'XGHO2'
  | 'utrium_bar'
  | 'lemergium_bar'
  | 'zynthium_bar'
  | 'keanium_bar'
  | 'ghodium_melt'
  | 'oxidant'
  | 'reductant'
  | 'purifier'
  | 'battery'
  | 'metal'
  | 'biomass'
  | 'silicon'
  | 'mist'
  | 'composite'
  | 'crystal'
  | 'liquid'
  | 'wire'
  | 'switch'
  | 'transistor'
  | 'microchip'
  | 'circuit'
  | 'device'
  | 'alloy'
  | 'tube'
  | 'fixtures'
  | 'frame'
  | 'hydraulics'
  | 'machine'
  | 'cell'
  | 'phlegm'
  | 'tissue'
  | 'muscle'
  | 'organoid'
  | 'organism'
  | 'condensate'
  | 'concentrate'
  | 'extract'
  | 'spirit'
  | 'emanation'
  | 'essence';

export type StructureCode =
  | 'spawn'
  | 'extension'
  | 'road'
  | 'container'
  | 'storage'
  | 'tower'
  | 'rampart'
  | 'constructedWall'
  | 'link'
  | 'extractor'
  | 'lab'
  | 'terminal'
  | 'observer'
  | 'factory'
  | 'powerSpawn'
  | 'nuker'
  | 'controller'
  | 'source'
  | 'mineral'
  | 'deposit'
  | 'powerBank'
  | 'portal'
  | 'keeperLair'
  | 'invaderCore'
  | 'terminalNode'
  | 'nuke'
  | 'constructionSite'
  | 'tombstone'
  | 'ruin'
  | 'flag'
  | 'creep'
  | 'powerCreep'
  | 'energy'
  | 'resource';

export type PowerCode =
  | 'operator'
  | 'PWR_GENERATE_OPS'
  | 'PWR_OPERATE_SPAWN'
  | 'PWR_OPERATE_TOWER'
  | 'PWR_OPERATE_STORAGE'
  | 'PWR_OPERATE_LAB'
  | 'PWR_OPERATE_EXTENSION'
  | 'PWR_OPERATE_OBSERVER'
  | 'PWR_OPERATE_TERMINAL'
  | 'PWR_DISRUPT_SPAWN'
  | 'PWR_DISRUPT_TOWER'
  | 'PWR_DISRUPT_SOURCE'
  | 'PWR_SHIELD'
  | 'PWR_REGEN_SOURCE'
  | 'PWR_REGEN_MINERAL'
  | 'PWR_DISRUPT_TERMINAL'
  | 'PWR_OPERATE_POWER'
  | 'PWR_FORTIFY'
  | 'PWR_OPERATE_CONTROLLER'
  | 'PWR_OPERATE_FACTORY';

export type TermCode =
  | 'shard'
  | 'cpu'
  | 'bucket'
  | 'gcl'
  | 'gpl'
  | 'rcl'
  | 'credits'
  | 'ttl'
  | 'safeMode'
  | 'segment'
  | 'room'
  | 'creep'
  | 'powerCreep'
  | 'flag'
  | 'constructionSite'
  | 'tick'
  | 'memory'
  | 'bodyPart'
  | 'fatigue'
  | 'hits'
  | 'highway'
  | 'sourceKeeperRoom'
  | 'centerPortal'
  | 'noviceArea'
  | 'respawnArea'
  | 'stronghold'
  | 'terrainPlain'
  | 'terrainSwamp'
  | 'terrainWall'
  | 'reservation'
  | 'roomVisual'
  | 'mapVisual'
  | 'boost'
  | 'marketFee'
  | 'freight';

export interface GlossaryEntry {
  readonly en: string;
  readonly zhHans: string;
  readonly shortZh?: string;
  readonly category?: string;
  readonly id?: number;
}

export interface ResourceEntry extends GlossaryEntry {
  readonly category: ResourceCategory;
}

export interface StructureEntry extends GlossaryEntry {
  readonly category: StructureCategory;
}

export interface PowerEntry extends GlossaryEntry {
  readonly category: PowerCategory;
  readonly id?: number;
}

export interface TermEntry {
  readonly en: string;
  readonly zhHans: string;
  readonly shortZh?: string;
}

export type GlossarySection<K extends string, V> = Readonly<Record<K, V>> &
  Readonly<Record<string, V | undefined>>;

export type ResourceGlossary = GlossarySection<ResourceCode, ResourceEntry>;
export type StructureGlossary = GlossarySection<StructureCode, StructureEntry>;
export type PowerGlossary = GlossarySection<PowerCode, PowerEntry>;
export type TermGlossary = GlossarySection<TermCode, TermEntry>;

export interface Glossary {
  readonly resources: ResourceGlossary;
  readonly structures: StructureGlossary;
  readonly powers: PowerGlossary;
  readonly terms: TermGlossary;
}

export declare const resources: ResourceGlossary;
export declare const structures: StructureGlossary;
export declare const powers: PowerGlossary;
export declare const terms: TermGlossary;
export declare const glossary: Glossary;

export default glossary;
