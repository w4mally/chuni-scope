import type { ChuniData } from '../types';
import { COLOR_VARIANTS } from '../constants/colors';

const METRICS = [
	{ key: 'sss', label: 'SSS', color: 'rose' },
	{ key: 'sssPlus', label: 'SSS+', color: 'red' },
	{ key: 'aj', label: 'AJ', color: 'orange' },
	{ key: 'ajc', label: 'AJC', color: 'yellow' },
	{ key: 'fc', label: 'FULL CHAIN', color: 'emerald' },
] as const;

export default function Achievements({
	data,
	isExport = false,
}: {
	data: ChuniData;
	isExport?: boolean;
}) {
	const { master, ultima } = data.totals;
	const total = master.total + ultima.total;
	return (
		<section>
			<div className="mb-3 flex items-baseline justify-between gap-2">
				<h2 className="text-lg font-bold">全曲集計</h2>
			</div>
			<div
				className={
					isExport
						? 'grid grid-cols-5 gap-4'
						: 'grid grid-cols-2 gap-2 min-[375px]:gap-3 sm:grid-cols-3 lg:grid-cols-5'
				}
			>
				{METRICS.map(({ key, label, color }) => {
					const count = master[key] + ultima[key];
					const rate = total ? (count / total) * 100 : 0;
					const palette = COLOR_VARIANTS[color];
					return (
						<article
							key={key}
							className="rounded-2xl border border-slate-200/80 bg-white px-2 py-4 text-center tabular-nums shadow-sm min-[375px]:px-3 sm:p-4"
						>
							<h3 className="text-xs font-bold tracking-wider text-slate-500">{label}</h3>
							<p className={`mt-2 text-3xl font-bold tracking-tight ${palette.text}`}>
								{count.toLocaleString('ja-JP')}
							</p>
							<p className="mt-1 text-xs text-slate-500">/ {total.toLocaleString('ja-JP')}</p>
							<p className="text-xs font-semibold text-slate-700">
								{total ? rate.toFixed(2) + '%' : '—'}
							</p>
							<div
								aria-hidden="true"
								className="my-3 h-1.5 overflow-hidden rounded-full bg-slate-100"
							>
								<div className={`h-full opacity-80 ${palette.bg}`} style={{ width: rate + '%' }} />
							</div>
							<dl className="mx-auto grid max-w-44 grid-cols-[auto_1fr] items-baseline gap-x-1 gap-y-1 text-left text-[11px] min-[375px]:text-xs">
								<dt className="text-slate-600">MASTER</dt>
								<dd className="text-right">
									{master[key]} / {master.total}
								</dd>
								<dt className="text-slate-600">ULTIMA</dt>
								<dd className="text-right">
									{ultima[key]} / {ultima.total}
								</dd>
							</dl>
						</article>
					);
				})}
			</div>
		</section>
	);
}
