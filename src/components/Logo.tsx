const sizes = {
	header: 'text-sm sm:text-xl',
	landing: 'text-[clamp(1.625rem,8vw,3rem)]',
	export: 'text-4xl',
};

export default function Logo({ size = 'header' }: { size?: keyof typeof sizes }) {
	return (
		<span
			className={`inline-flex items-center gap-[0.25em] whitespace-nowrap font-black italic leading-none tracking-tight text-slate-950 ${sizes[size]}`}
		>
			CHUNISCOPE{' '}
			<span
				className={`-skew-x-12 bg-yellow-300 px-[0.55em] py-[0.3em] not-italic tracking-wide ${size === 'header' ? 'text-[10px]' : 'text-[0.52em]'}`}
			>
				PLUS
			</span>
		</span>
	);
}
