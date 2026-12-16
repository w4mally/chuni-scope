import { getRatingTier } from '../utils/rating';

export default function Rating({ value }: { value: string }) {
	const tier = getRatingTier(value);
	if (!tier) return <>—</>;

	const style = tier.gradient
		? `${tier.color} ${tier.gradient} supports-[background-clip:text]:bg-linear-to-r supports-[background-clip:text]:bg-clip-text supports-[background-clip:text]:text-transparent forced-colors:bg-none forced-colors:text-current`
		: tier.color;

	return <span className={style}>{value}</span>;
}
