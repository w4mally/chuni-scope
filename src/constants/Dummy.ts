import type { ChuniData, DifficultyStat } from '../types';
import { LEVELS } from './levels.ts';

// 架空の記録。スコアと集計値を同じデータから生成して、表示例の数値を一致させる。
const emptyStat = (): DifficultyStat => ({
	total: 0,
	sss: 0,
	sssPlus: 0,
	aj: 0,
	ajc: 0,
	fc: 0,
	lost: 0,
});
const data: ChuniData = {
	allCharts: 0,
	player: {
		name: 'CHUNI PLAYER',
		reborn: 2,
		level: 45,
		rating: '16.25',
		overpower: '85000.00 (62.50%)',
		sss: 0,
		sssPlus: 0,
		aj: 0,
		ajc: 0,
		fc: 0,
	},
	levelStats: {},
	scores: [],
	totals: { master: emptyStat(), ultima: emptyStat() },
};

LEVELS.forEach((level, levelIndex) => {
	data.levelStats[level] = { master: emptyStat(), ultima: emptyStat() };
	const chartCount = level === '16' ? 2 : 24;
	for (let index = 0; index < chartCount; index++) {
		const difficulty = index % 5 === 0 ? 'ULTIMA' : 'MASTER';
		const isPlayed = (index + levelIndex) % 11 !== 0;
		const score = isPlayed ? Math.min(1010000, 1011000 - levelIndex * 720 - (index % 7) * 430) : 0;
		data.scores.push({
			title: `サンプル曲 ${level}-${index + 1}`,
			difficulty,
			levelStr: level,
			score,
			isPlayed,
		});
		const stat = data.levelStats[level][difficulty === 'MASTER' ? 'master' : 'ultima'];
		stat.total++;
		if (isPlayed) {
			stat.lost += 1010000 - score;
			if (score >= 1007500) stat.sss++;
			if (score >= 1009000) stat.sssPlus++;
			if (score >= 1009500) stat.aj++;
			if (score === 1010000) stat.ajc++;
			if (index % 4 === 0) stat.fc++;
		}
	}
});
for (const level of Object.values(data.levelStats)) {
	for (const difficulty of ['master', 'ultima'] as const) {
		for (const key of Object.keys(level[difficulty]) as (keyof DifficultyStat)[]) {
			data.totals[difficulty][key] += level[difficulty][key];
		}
	}
}
for (const key of ['sss', 'sssPlus', 'aj', 'ajc', 'fc'] as const) {
	data.player[key] = data.totals.master[key] + data.totals.ultima[key];
}
data.allCharts = data.scores.length;
export const DUMMY_DATA = data;
