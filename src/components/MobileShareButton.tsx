import { useEffect, useRef, useState } from 'react';
import ShareButton from './shareButton';
import { RiShare2Line } from 'react-icons/ri';

interface MobileShareButtonProps {
	exportRef: React.RefObject<HTMLDivElement | null>;
	levelStatsExportRef: React.RefObject<HTMLDivElement | null>;
}

export const MobileShareButton = ({ exportRef, levelStatsExportRef }: MobileShareButtonProps) => {
	const [isOpen, setIsOpen] = useState(false);
	const menuRef = useRef<HTMLDivElement>(null);
	const triggerRef = useRef<HTMLButtonElement>(null);
	useEffect(() => {
		if (!isOpen) return;
		const closeOnEscape = (event: KeyboardEvent) => {
			if (event.key === 'Escape') {
				setIsOpen(false);
				triggerRef.current?.focus();
			}
		};
		const outside = (event: Event) => {
			if (event.target instanceof Node && !menuRef.current?.contains(event.target))
				setIsOpen(false);
		};
		window.addEventListener('pointerdown', outside);
		window.addEventListener('focusin', outside);
		window.addEventListener('keydown', closeOnEscape);
		return () => {
			window.removeEventListener('keydown', closeOnEscape);
			window.removeEventListener('pointerdown', outside);
			window.removeEventListener('focusin', outside);
		};
	}, [isOpen]);

	return (
		<div className="relative md:hidden" ref={menuRef}>
			<button
				ref={triggerRef}
				aria-label={isOpen ? '共有メニューを閉じる' : '画像を保存・共有'}
				aria-expanded={isOpen}
				aria-controls={isOpen ? 'mobile-share-options' : undefined}
				onClick={() => setIsOpen(!isOpen)}
				className="flex items-center gap-1 rounded-sm bg-blue-700 px-2 py-2.5 text-xs text-white"
			>
				<RiShare2Line size={16} />
				共有
			</button>
			{isOpen && (
				<div
					id="mobile-share-options"
					className="absolute top-full -right-8 mt-2 grid gap-2 border border-slate-300 bg-white p-2 shadow-md"
				>
					<ShareButton targetRef={exportRef} fileName="chuni-all.png" label="全体を共有" />
					<ShareButton
						targetRef={levelStatsExportRef}
						fileName="chuni-level.png"
						label="レベル別のみ共有"
					/>
				</div>
			)}
		</div>
	);
};
