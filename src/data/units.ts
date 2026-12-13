import { Unit } from '../types/unit';
import { INFANTRY_UNITS } from './unitsInfantry';
import { RANGED_CAVALRY_UNITS } from './unitsRangedCavalry';

export const ALL_UNITS: Unit[] = [...INFANTRY_UNITS, ...RANGED_CAVALRY_UNITS];
