import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
	calculateAverageForLevel,
	calculatePlayRate,
	getScoreDistribution,
} from '../src/utils/stats.ts';
import { getRatingTier } from '../src/utils/rating.ts';
import { isChuniData } from '../src/utils/data.ts';
import { DUMMY_DATA } from '../src/constants/Dummy.ts';

const score = (value, isPlayed = true, levelStr = '14') => ({
	title: '',
	difficulty: 'MASTER',
	levelStr,
	score: value,
	isPlayed,
});

test('S+帯を含むすべての境界値を、重複・欠落なく分類する', () => {
	const scores = [
		0, 974999, 975000, 989999, 990000, 999999, 1000000, 1004999, 1005000, 1007499, 1007500, 1008999,
		1009000, 1010000,
	].map((value) => score(value));
	const result = getScoreDistribution([...scores, score(0, false)]);
	assert.deepEqual(
		result.map((bucket) => bucket.count),
		[6, 2, 2, 2, 2]
	);
	assert.equal(
		result.reduce((sum, bucket) => sum + bucket.count, 0),
		scores.length
	);
});

test('平均点は対象レベルのプレイ済みだけ、プレイ率は未プレイを含む', () => {
	const scores = [score(1000000), score(1009001), score(0, false), score(500000, true, '15')];
	assert.equal(calculateAverageForLevel(scores, '14'), 1004500);
	assert.equal(calculateAverageForLevel(scores, '16'), 0);
	assert.equal(calculatePlayRate(scores), 75);
	assert.equal(calculatePlayRate([]), 0);
});

test('空データ・形式不正を検出し、旧形式の曲名なしデータも受け付ける', () => {
	assert.equal(isChuniData(DUMMY_DATA), true);
	assert.equal(isChuniData(null), false);
	assert.equal(isChuniData({}), false);
	assert.equal(
		isChuniData({ ...DUMMY_DATA, player: { ...DUMMY_DATA.player, overpower: null } }),
		false
	);
	assert.equal(isChuniData({ ...DUMMY_DATA, scores: [score(NaN)] }), false);
	assert.equal(isChuniData({ ...DUMMY_DATA, scores: [score(1010001)] }), false);
	assert.equal(isChuniData({ ...DUMMY_DATA, scores: [score(1000000)] }), true);
});

test('Lv.16がない旧データも有効で、未プレイの平均は安全に計算する', () => {
	const data = structuredClone(DUMMY_DATA);
	delete data.levelStats['16'];
	data.scores = data.scores.filter((item) => item.levelStr !== '16');
	assert.equal(isChuniData(data), true);
	assert.equal(calculateAverageForLevel(data.scores, '16'), 0);
});

test('サンプルの分布・達成件数・譜面数が一致する', () => {
	assert.equal(DUMMY_DATA.allCharts, DUMMY_DATA.scores.length);
	for (const [level, stats] of Object.entries(DUMMY_DATA.levelStats)) {
		for (const difficulty of ['master', 'ultima']) {
			const scores = DUMMY_DATA.scores.filter(
				(item) => item.levelStr === level && item.difficulty.toLowerCase() === difficulty
			);
			assert.equal(stats[difficulty].total, scores.length);
			assert.equal(
				stats[difficulty].sss,
				scores.filter((item) => item.isPlayed && item.score >= 1007500).length
			);
			assert.equal(
				stats[difficulty].sssPlus,
				scores.filter((item) => item.isPlayed && item.score >= 1009000).length
			);
		}
	}
});

test('レーティングの各境界で配色を切り替え、17.00以上は虹極になる', () => {
	const bands = [
		['0.00', '3.99', '緑'],
		['4.00', '6.99', '橙'],
		['7.00', '9.99', '赤'],
		['10.00', '11.99', '紫'],
		['12.00', '13.24', '銅'],
		['13.25', '14.49', '銀'],
		['14.50', '15.24', '金'],
		['15.25', '15.99', '鉑'],
		['16.00', '16.99', '虹'],
		['17.00', '18.00', '虹極'],
	];
	for (const [low, high, label] of bands) {
		for (const value of [low, high]) assert.equal(getRatingTier(value)?.name, label, value);
	}
	assert.equal(getRatingTier(''), null);
});
