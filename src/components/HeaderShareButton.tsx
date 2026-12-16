import { MobileShareButton } from './MobileShareButton';
import ShareButton from './shareButton';

interface HeaderShareButtonProps {
	exportRef: React.RefObject<HTMLDivElement | null>;
	levelStatsExportRef: React.RefObject<HTMLDivElement | null>;
	onReset: () => void;
}

export const HeaderShareButton = ({
	exportRef,
	levelStatsExportRef,
	onReset,
}: HeaderShareButtonProps) => {
	return (
		<div className="flex items-center gap-2">
			<div className="hidden md:flex items-center gap-2">
				<ShareButton targetRef={exportRef} fileName="chuni-all.png" label="画像を共有" />
				<ShareButton
					targetRef={levelStatsExportRef}
					fileName="chuni-level.png"
					label="レベル別のみ共有"
				/>
			</div>
			<MobileShareButton exportRef={exportRef} levelStatsExportRef={levelStatsExportRef} />
			<button
				onClick={onReset}
				className="text-xs whitespace-nowrap text-slate-600 py-2 hover:underline md:ml-3"
			>
				トップ<span className="hidden sm:inline">に戻る</span>
			</button>
		</div>
	);
};
