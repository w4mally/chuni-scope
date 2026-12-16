import type { ChuniData } from '../types';

const isObject = (value: unknown): value is Record<string, unknown> =>
	typeof value === 'object' && value !== null && !Array.isArray(value);
const isCount = (value: unknown) =>
	typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;
const isStat = (value: unknown) =>
	isObject(value) &&
	['total', 'sss', 'sssPlus', 'aj', 'ajc', 'fc', 'lost'].every((key) => isCount(value[key]));

export function isChuniData(value: unknown): value is ChuniData {
	if (
		!isObject(value) ||
		!isObject(value.player) ||
		!isObject(value.levelStats) ||
		!isObject(value.totals) ||
		!Array.isArray(value.scores)
	)
		return false;
	const { player } = value;
	return (
		isCount(value.allCharts) &&
		['name', 'rating', 'overpower'].every((key) => typeof player[key] === 'string') &&
		['reborn', 'level', 'sss', 'sssPlus', 'aj', 'ajc', 'fc'].every((key) => isCount(player[key])) &&
		isStat(value.totals.master) &&
		isStat(value.totals.ultima) &&
		Object.values(value.levelStats).every(
			(level) => isObject(level) && isStat(level.master) && isStat(level.ultima)
		) &&
		value.scores.every(
			(score) =>
				isObject(score) &&
				typeof score.title === 'string' &&
				(score.difficulty === 'MASTER' || score.difficulty === 'ULTIMA') &&
				typeof score.levelStr === 'string' &&
				isCount(score.score) &&
				(score.score as number) <= 1010000 &&
				typeof score.isPlayed === 'boolean'
		)
	);
}
