import { useEffect, useRef } from 'react';
import BookmarkletCode from './BookmarkletCode';

export const HowToUse = ({ onClose }: { onClose: () => void }) => {
	const dialog = useRef<HTMLDialogElement>(null);

	useEffect(() => {
		dialog.current?.showModal();
	}, []);

	return (
		<dialog
			ref={dialog}
			aria-labelledby="how-to-title"
			onClose={onClose}
			onClick={(event) => {
				if (event.target === event.currentTarget) event.currentTarget.close();
			}}
			className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-xl overscroll-contain rounded-lg bg-white text-sm leading-6 text-slate-700 shadow-xl backdrop:bg-slate-950/45"
		>
			<div>
				<header className="sticky top-0 flex items-center justify-between gap-2 border-b border-slate-200 bg-white px-4 py-2 sm:px-6">
					<h2 id="how-to-title" className="text-base font-bold text-slate-950">
						スコアの集計手順
					</h2>
					<form method="dialog">
						<button className="px-2 py-2 font-semibold text-blue-700 hover:underline">
							閉じる
						</button>
					</form>
				</header>
				<div className="px-4 py-5 sm:px-6">
					<p>
						スコアを集計するコードをブックマークに登録して使います。この仕組みを「ブックマークレット」と呼びます。登録済みの場合は手順4に進んでください。
					</p>
					<ol className="mt-5 list-decimal space-y-5 pl-5 marker:font-bold marker:text-blue-700">
						<li>
							<h3 className="font-bold text-slate-950">このページをブックマークする</h3>
							<p>
								ブラウザのメニューからこのページをブックマークに追加します。名前は「CHUNISCOPE
								PLUS」にします。
							</p>
						</li>
						<li>
							<h3 className="mb-2 font-bold text-slate-950">集計用のコードをコピーする</h3>
							<BookmarkletCode />
						</li>
						<li>
							<h3 className="font-bold text-slate-950">ブックマークのURLを書き換える</h3>
							<p>
								手順1で作成したブックマークを編集します。URL欄の内容をすべて削除し、コピーしたコードを貼り付けて保存します。
							</p>
						</li>
						<li>
							<h3 className="font-bold text-slate-950">CHUNITHM-NETで実行する</h3>
							<p>
								ログイン後、ホーム画面で「CHUNISCOPE
								PLUS」のブックマークを開きます。集計が終わると自動で結果が表示されます。
							</p>
							<p className="mt-2 text-xs leading-5 text-slate-600">
								ゲキチュウマイ-NET利用権 スタンダードコースが必要です。
							</p>
							<a
								href="https://new.chunithm-net.com/"
								target="_blank"
								rel="noreferrer"
								className="mt-2 inline-block py-1 font-semibold text-blue-700 underline underline-offset-4"
							>
								CHUNITHM-NETを開く
							</a>
						</li>
					</ol>
				</div>
			</div>
		</dialog>
	);
};
