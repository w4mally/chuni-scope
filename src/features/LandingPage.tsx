import Logo from '../components/Logo';
import VersionHistory from './VersionHistory';

interface LandingViewProps {
	onShowHowTo: () => void;
	onDemo: () => void;
}

export default function LandingPage({ onShowHowTo, onDemo }: LandingViewProps) {
	return (
		<div className="mx-auto max-w-3xl text-sm leading-6 text-slate-700">
			<header className="mb-7">
				<div className="mb-6 pt-2 text-center">
					<Logo size="landing" />
				</div>
				<p>CHUNISCOPEはCHUNITHMの今の実力をワンタッチで可視化する非公式スコアツールです。</p>
				<p>
					CHUNITHM-NETの記録から、MASTER・ULTIMA譜面の平均スコア、ランク分布、達成率を集計します。
				</p>
				<button
					onClick={onDemo}
					className="mt-2 font-semibold text-blue-700 underline underline-offset-4"
				>
					サンプルを表示
				</button>
			</header>
			<section className="border-t border-slate-300 py-5">
				<h2 className="mb-2 text-base font-bold text-slate-950">使い方</h2>
				<p>初回は、スコアを集計するためのコードをブラウザのブックマークに登録します。</p>
				<p className="mt-1">
					登録後は、
					<a
						href="https://new.chunithm-net.com/"
						target="_blank"
						rel="noreferrer"
						className="font-semibold text-blue-700 underline underline-offset-4"
					>
						CHUNITHM-NET
					</a>{' '}
					にログインし、ホーム画面でそのブックマークを開くと、集計結果が表示されます。
				</p>
				<p className="mt-2 text-xs leading-5 text-slate-600">
					ゲキチュウマイ-NET利用権 スタンダードコースが必要です。
				</p>
				<button
					onClick={onShowHowTo}
					aria-haspopup="dialog"
					className="mt-4 w-full rounded-sm bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800 sm:w-auto"
				>
					詳しい手順を見る
				</button>
			</section>
			<VersionHistory />
			<footer className="mt-5 text-xs leading-5 text-slate-500">
				<p>
					CHUNISCOPE PLUS
					は個人が開発した非公式ツールです。株式会社セガ（SEGA）様とは一切関係ありません。
				</p>
				<p>本ツールの利用によって生じたトラブルや損害について、開発者は責任を負いかねます。</p>
			</footer>
		</div>
	);
}
