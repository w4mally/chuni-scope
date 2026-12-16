import type { ChuniData } from '../types';
import { calculateAverageForLevel } from '../utils/stats';
import { getRank } from '../utils/rank';
import { LEVELS } from '../constants/levels';

interface DifficultySummaryProps {
	data: ChuniData;
	isExport?: boolean;
	columns?: 'auto' | 1 | 2;
}

const GRIDS = {
	auto: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4',
	1: 'grid-cols-1',
	2: 'grid-cols-2',
};

export default function DifficultySummary({
	data,
	isExport = false,
	columns = 'auto',
}: DifficultySummaryProps) {
	return (
		<div>
			<div className={`grid gap-2 min-[375px]:gap-3 ${isExport ? 'grid-cols-6' : GRIDS[columns]}`}>
				{LEVELS.map((level) => {
					const stats = data.levelStats[level];
					const total = stats ? stats.master.total + stats.ultima.total : 0;
					if (!stats || !total)
						return (
							<article
								key={level}
								className="rounded-2xl border border-dashed border-slate-300 p-4 text-xs text-slate-500"
							>
								<h3 className="font-bold">LV {level}</h3>
								<p className="mt-2">譜面なし</p>
							</article>
						);
					const { master, ultima } = stats;
					const played = data.scores.filter(
						(score) => score.levelStr === level && score.isPlayed
					).length;
					const average = calculateAverageForLevel(data.scores, level);
					const rank = getRank(average);
					const rankColor = rank.startsWith('SSS')
						? 'text-red-600'
						: rank.startsWith('SS')
							? 'text-blue-600'
							: rank.startsWith('S')
								? 'text-orange-700'
								: 'text-slate-600';
					const ajc = master.ajc + ultima.ajc;
					const aj = master.aj + ultima.aj;
					const sss = master.sss + ultima.sss;
					const metrics = [
						{ label: 'AJC', count: ajc, color: 'text-yellow-600' },
						{ label: 'AJ', count: aj, color: 'text-orange-600' },
						{ label: 'SSS', count: sss, color: 'text-rose-500' },
						{ label: 'SSS+', count: master.sssPlus + ultima.sssPlus, color: 'text-red-600' },
					];
					return (
						<article
							key={level}
							className="@container rounded-2xl border border-slate-200 bg-white text-xs tabular-nums text-slate-600"
						>
							<div className="px-2 py-3 @min-[10rem]:px-3 @min-[13rem]:p-4">
								<header className="flex items-center justify-between">
									<h3 className="font-bold tracking-wide text-slate-1500">LV {level}</h3>
									{played > 0 && (
										<span
											className={`rounded bg-slate-50 px-2 py-0.5 font-bold shadow-sm ${rankColor}`}
										>
											<span className="sr-only">平均ランク </span>
											{rank}
										</span>
									)}
								</header>
								<p className="mt-1 flex items-baseline gap-1 whitespace-nowrap font-semibold tracking-tight text-slate-900">
									<span className="text-xs @min-[13rem]:text-base">Average:</span>
									<strong className="text-base @min-[10rem]:text-lg @min-[13rem]:text-xl">
										{played ? average.toLocaleString('ja-JP') : '—'}
									</strong>
								</p>
								<dl className="mt-2 grid grid-cols-4 divide-x divide-slate-100 border-t border-slate-100 pt-2 text-center">
									{metrics.map(({ label, count, color }) => (
										<div key={label}>
											<dt className="text-[10px] font-semibold @min-[11rem]:text-xs">{label}</dt>
											<dd className={`my-0.5 font-bold @min-[11rem]:text-sm ${color}`}>{count}</dd>
											<dd className="text-[10px] tracking-tight @min-[13rem]:text-xs">
												{Number(((count / total) * 100).toFixed(1))}%
											</dd>
										</div>
									))}
								</dl>
								<div
									aria-hidden="true"
									className="relative my-2 h-1.5 overflow-hidden rounded-full bg-slate-100"
								>
									<div
										className="absolute h-full bg-rose-300"
										style={{ width: (sss / total) * 100 + '%' }}
									/>
									<div
										className="absolute h-full bg-orange-400"
										style={{ width: (aj / total) * 100 + '%' }}
									/>
									<div
										className="absolute h-full bg-yellow-400"
										style={{ width: (ajc / total) * 100 + '%' }}
									/>
								</div>
								<p className="text-center">
									Played {played} / {total}
								</p>
								<p className="mt-1 text-center font-semibold text-red-600">
									Max -{played ? (master.lost + ultima.lost).toLocaleString('ja-JP') : '—'}
								</p>
							</div>
						</article>
					);
				})}
			</div>
		</div>
	);
}
