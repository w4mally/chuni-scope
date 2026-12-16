import { useId } from 'react';
import type { ScoreData } from '../types';
import { getScoreDistribution } from '../utils/stats';

const COLORS = [
	'bg-slate-400',
	'bg-sky-400',
	'bg-blue-500',
	'bg-rose-400',
	'bg-rose-600',
	'bg-slate-200',
];

export default function ScoreDistribution({
	scores,
	isExport = false,
}: {
	scores: ScoreData[];
	isExport?: boolean;
}) {
	const titleId = useId();
	const distribution = [
		...getScoreDistribution(scores),
		{ name: '未プレイ', count: scores.filter((score) => !score.isPlayed).length },
	];
	return (
		<section aria-labelledby={titleId} className="text-slate-900">
			<div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
				<h3 id={titleId} className="text-lg font-bold text-slate-800">
					ランク分布
				</h3>
				<p className="text-xs text-slate-1000">
					全{scores.length.toLocaleString()}譜面
				</p>
			</div>
			{scores.length > 0 ? (
				<div aria-hidden="true" className="flex h-2 overflow-hidden bg-slate-100">
					{distribution.map((item, index) => (
						<div
							key={item.name}
							className={COLORS[index]}
							style={{ width: `${(item.count / scores.length) * 100}%` }}
						/>
					))}
				</div>
			) : (
				<p className="text-sm text-slate-500">スコアデータがありません</p>
			)}
			<ul
				className={`mt-4 grid gap-x-3 gap-y-4 ${isExport ? 'grid-cols-6' : 'grid-cols-3 sm:grid-cols-6'}`}
			>
				{distribution.map((item, index) => (
					<li key={item.name}>
						<p className="flex items-center gap-1.5 text-xs text-slate-500">
							<span className={`h-2 w-2 shrink-0 rounded-full ${COLORS[index]}`} />
							{item.name.replace('～', '')}
						</p>
						<p className="mt-1 text-lg font-bold tabular-nums text-slate-800">
							{item.count.toLocaleString()}
							<span className="ml-1 text-[10px] font-normal text-slate-500">譜面</span>
						</p>
						<p className="text-xs tabular-nums text-slate-500">
							{scores.length ? ((item.count / scores.length) * 100).toFixed(1) : '0.0'}%
						</p>
					</li>
				))}
			</ul>
		</section>
	);
}
