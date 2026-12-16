import Logo from './components/Logo';
import { useState, useRef, useEffect } from 'react';
import type { ChuniData } from './types';
import LandingPage from './features/LandingPage';
import { ExportView } from './components/ExportView';
import { LevelStatsExportView } from './components/LevelStatsExportView';
import { HowToUse } from './components/HowtoUse';
import { Dashboard } from './components/Dashboard';

import { HeaderShareButton } from './components/HeaderShareButton';
import { isChuniData } from './utils/data';

function App() {
	const [id] = useState(() => new URLSearchParams(window.location.search).get('id'));
	const [data, setData] = useState<ChuniData | null>(null);
	const [loading, setLoading] = useState(Boolean(id));
	const [error, setError] = useState<string | null>(null);
	const [isDemo, setIsDemo] = useState(false);
	const [showHowTo, setShowHowTo] = useState(false);
	const exportRef = useRef<HTMLDivElement>(null);
	const levelStatsExportRef = useRef<HTMLDivElement>(null);
	const requestRef = useRef<Promise<ChuniData> | null>(null);

	useEffect(() => {
		if (!id) return;
		let active = true;
		// 読み込み後に削除されるデータなので、StrictModeでも同じリクエストを共有する。
		if (!requestRef.current) {
			requestRef.current = fetch(`/api/load?id=${encodeURIComponent(id)}`, {
				cache: 'no-store',
			}).then(async (response) => {
				if (response.status === 404)
					throw new Error(
						'取得データの有効期限が切れたか、すでに読み込み済みです。CHUNITHM-NETでブックマークレットを実行し直してください。'
					);
				if (!response.ok)
					throw new Error(
						'データを読み込めませんでした。通信状況を確認してから、このページを再読み込みしてください。'
					);
				const result: unknown = await response.json();
				if (!isChuniData(result))
					throw new Error(
						'取得データの形式を確認できませんでした。CHUNITHM-NETからもう一度取得してください。'
					);
				return result;
			});
		}
		requestRef.current
			.then((result) => {
				if (!active) return;
				setData(result);
				const url = new URL(window.location.href);
				url.searchParams.delete('id');
				window.history.replaceState(null, '', url.pathname + url.search + url.hash);
			})
			.catch((reason: unknown) => {
				if (active)
					setError(
						reason instanceof Error && reason.name !== 'TypeError'
							? reason.message
							: '通信に失敗しました。接続を確認して、このページを再読み込みしてください。'
					);
			})
			.finally(() => {
				if (active) setLoading(false);
			});
		return () => {
			active = false;
		};
	}, [id]);

	const showDemo = async () => {
		setLoading(true);
		setError(null);
		try {
			const { DUMMY_DATA } = await import('./constants/Dummy');
			setData(DUMMY_DATA);
			setIsDemo(true);
			window.scrollTo(0, 0);
		} catch {
			setError('サンプルを読み込めませんでした。通信状況を確認して、もう一度お試しください。');
		} finally {
			setLoading(false);
		}
	};
	const reset = () => {
		setData(null);
		setIsDemo(false);
		window.scrollTo(0, 0);
	};

	return (
		<div className={`min-h-screen pb-10 text-slate-900 ${data ? 'bg-slate-50' : 'bg-white'}`}>
			<nav
				aria-label="メインナビゲーション"
				className="sticky top-0 z-30 mb-6 border-b border-slate-300 bg-white py-2 sm:mb-8"
			>
				<div
					className={`mx-auto flex min-h-10 items-center justify-between gap-1 px-4 ${data ? 'max-w-5xl' : 'max-w-[50rem]'}`}
				>
					<Logo />
					{data && !loading && (
						<HeaderShareButton
							exportRef={exportRef}
							levelStatsExportRef={levelStatsExportRef}
							onReset={reset}
						/>
					)}
				</div>
			</nav>
			<main className="mx-auto max-w-5xl px-4">
				{loading ? (
					<div role="status" className="py-24 text-center">
						<div
							aria-hidden="true"
							className="mx-auto mb-5 h-8 w-8 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600 motion-reduce:animate-none"
						/>
						<h1 className="font-bold text-slate-700">記録を読み込んでいます</h1>
					</div>
				) : (
					<>
						{error && (
							<div
								role="alert"
								className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-7 text-amber-900"
							>
								<p className="font-bold">読み込みを完了できませんでした</p>
								<p>{error}</p>
								<button
									aria-haspopup="dialog"
									onClick={() => setShowHowTo(true)}
									className="mt-2 font-bold underline"
								>
									データの取得方法を確認
								</button>
							</div>
						)}
						{!data && <LandingPage onShowHowTo={() => setShowHowTo(true)} onDemo={showDemo} />}
						{data && (
							<>
								{isDemo && (
									<div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
										<p>サンプルデータ</p>
										<button
											aria-haspopup="dialog"
											onClick={() => setShowHowTo(true)}
											className="font-bold underline"
										>
											登録方法
										</button>
									</div>
								)}
								<Dashboard data={data} />
							</>
						)}
					</>
				)}
			</main>
			{showHowTo && <HowToUse onClose={() => setShowHowTo(false)} />}
			<div
				aria-hidden="true"
				style={{ position: 'fixed', left: '-9999px', top: 0, pointerEvents: 'none' }}
			>
				{data && (
					<>
						<ExportView ref={exportRef} data={data} isDemo={isDemo} />
						<LevelStatsExportView ref={levelStatsExportRef} data={data} isDemo={isDemo} />
					</>
				)}
			</div>
		</div>
	);
}

export default App;
