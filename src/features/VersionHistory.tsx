const versions = [
	{
		version: 'v1.1.0',
		title: 'CHUNISCOPE PLUSリリース',
		date: '2026.12.17',
		description: 'デザインの大幅刷新を行った新バージョンをリリースしました。',
	},
	{
		version: 'v1.0.3',
		date: '2026.12.16',
		title: '不具合修正',
		description: 'Allnetの稼働停止に伴いデータベースがスリープしていた問題を修正しました。Melodiniq(ULTIMA)のスコアが二重に集計されていた問題を修正しました。',
	},
	{
		version: 'v1.0.2',
		date: '2026.05.14',
		title: 'Lv.16の集計に対応',
		description: 'Lv.16の譜面をスコアの集計対象に追加しました。',
	},
	{
		version: 'v1.0.1',
		date: '2026.01.12',
		title: '共有画像とボタンの表示を修正',
		description: '生成した画像の表記の誤りと、ダークモードでボタンが見えにくい問題を修正しました。',
	},
	{
		version: 'v1.0.0',
		date: '2026.01.11',
		title: 'CHUNISCOPEリリース',
		description: 'CHUNISCOPEを公開しました。',
	},
];

const visibleCount = 3;

function VersionEntry({ version, date, title, description }: (typeof versions)[number]) {
	return (
		<article className="border-b border-slate-200 py-3">
			<h3 className="grid grid-cols-[auto_1fr] items-baseline gap-x-3 sm:grid-cols-[5rem_1fr_auto]">
				<span className="font-semibold tabular-nums text-slate-900">{version}</span>
				<span className="col-span-2 font-medium sm:col-span-1">{title}</span>
				{date && (
					<span className="col-start-2 row-start-1 text-xs tabular-nums text-slate-500 sm:col-start-3">
						{date}
					</span>
				)}
			</h3>
			<p className="mt-1 text-sm leading-6 text-slate-600 sm:pl-[5.75rem]">{description}</p>
		</article>
	);
}

export default function VersionHistory() {
	return (
		<section className="border-y border-slate-300 py-4">
			<h2 className="mb-1 text-base font-bold text-slate-950">バージョン履歴</h2>
			{versions.slice(0, visibleCount).map((entry) => (
				<VersionEntry key={entry.version} {...entry} />
			))}
			{versions.length > visibleCount && (
				<details className="group">
					<summary className="cursor-pointer pt-3 text-sm text-blue-700">
						<span className="group-open:hidden">
							過去の履歴を表示（{versions.length - visibleCount}件）
						</span>
						<span className="hidden group-open:inline">過去の履歴を閉じる</span>
					</summary>
					{versions.slice(visibleCount).map((entry) => (
						<VersionEntry key={entry.version} {...entry} />
					))}
				</details>
			)}
		</section>
	);
}
