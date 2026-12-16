import { useState } from 'react';
import PlayerProfile from '../features/PlayerProfile';
import Achievements from './Achievements';
import DifficultySummary from '../features/DifficultySummary';
import ScoreDistribution from '../features/ScoreDistribution';
import type { ChuniData } from '../types';

export const Dashboard = ({ data }: { data: ChuniData }) => {
	const [columns, setColumns] = useState<'auto' | 1 | 2>('auto');
	return (
		<div className="space-y-6 sm:space-y-8">
			<PlayerProfile data={data} />
			<Achievements data={data} />
			<ScoreDistribution scores={data.scores} />
			<section aria-labelledby="levels-title">
				<div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
					<h2 id="levels-title" className="text-lg font-bold">
						レベル別集計
					</h2>
					<div
						role="group"
						aria-label="1行に表示するレベル数"
						className="flex overflow-hidden rounded-lg border border-slate-200 bg-white"
					>
						{(['auto', 1, 2] as const).map((n) => (
							<button
								key={n}
								aria-pressed={columns === n}
								onClick={() => setColumns(n)}
								className="px-3 py-2 text-xs font-semibold text-slate-600 aria-pressed:bg-slate-900 aria-pressed:text-white"
							>
								{n === 'auto' ? '自動' : n + '列'}
							</button>
						))}
					</div>
				</div>
				<DifficultySummary data={data} columns={columns} />
			</section>
		</div>
	);
};
