import { useState } from 'react';

const CODE =
	"javascript:(function(){var s=document.createElement('script');s.src='https://gist.githack.com/w4mally/4f567e9597df6b66ea41f9098b74d002/raw/chuniscope-scraper.js';s.charset='UTF-8';document.body.appendChild(s);})();";

export default function BookmarkletCode() {
	const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle');
	const copy = async () => {
		try {
			await navigator.clipboard.writeText(CODE);
			setStatus('copied');
		} catch {
			setStatus('error');
		}
	};
	return (
		<div className="space-y-2">
			<button
				onClick={copy}
				className="w-full sm:w-auto rounded-sm bg-blue-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-800"
			>
				{status === 'copied' ? 'コピーしました' : 'ブックマークレットをコピー'}
			</button>
			<p role="status" className="text-xs leading-relaxed text-slate-500">
				{status === 'error'
					? 'コピーできませんでした。下のコードを選択してコピーしてください。'
					: status === 'copied'
						? 'ブックマークのURL欄に貼り付けて保存してください。'
						: ''}
			</p>
			<details open={status === 'error' ? true : undefined} className="text-xs text-slate-500">
				<summary className="cursor-pointer py-1">コードを表示</summary>
				<textarea
					aria-label="ブックマークレットのコード"
					readOnly
					value={CODE}
					onFocus={(event) => event.target.select()}
					rows={5}
					className="mt-2 w-full resize-none rounded-lg border border-slate-200 bg-slate-50 p-3 font-mono text-xs text-slate-700"
				/>
			</details>
		</div>
	);
}
