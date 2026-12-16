import Rating from './Rating';
import { calculatePlayRate } from '../utils/stats';
import type { ChuniData } from '../types';

export default function PlayerProfile({ data }: { data: ChuniData }) {
	const played = data.scores.filter((score) => score.isPlayed).length;
	const { player } = data;
	const op = player.overpower.match(/^([\d.]+)\s*\(([\d.]+%)\)$/);
	return (
		<section aria-label="プレイヤー情報" className="border-b-2 border-slate-800 pb-4">
			<div className="mb-3 flex flex-wrap items-baseline gap-x-4">
				<h1 className="break-all text-xl font-bold sm:text-2xl">{player.name}</h1>
			</div>
			<dl className="grid grid-cols-[auto_1fr_auto] items-start gap-x-2 text-xs font-semibold text-slate-600 tabular-nums sm:grid-cols-3">
				<div>
					<dt>RATING</dt>
					<dd className="mt-1 text-lg font-bold leading-8 sm:text-2xl">
						<Rating value={player.rating} />
					</dd>
				</div>
				<div className="text-center">
					<dt>OVERPOWER</dt>
					<dd className="mt-1 break-all text-base font-bold leading-8 text-slate-900 sm:text-2xl">
						{op ? op[1] : player.overpower}
					</dd>
					{op && <dd>{op[2]}</dd>}
				</div>
				<div className="text-right">
					<dt>プレイ率</dt>
					<dd className="mt-1 text-lg font-bold leading-8 text-slate-900 sm:text-2xl">
						{calculatePlayRate(data.scores).toFixed(1)}%
					</dd>
					<dd>
						{played} / {data.scores.length}
					</dd>
				</div>
			</dl>
		</section>
	);
}
