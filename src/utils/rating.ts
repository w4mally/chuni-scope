const tiers = [
	{
		min: 17,
		name: '虹極',
		color: 'text-[#b72c66]',
		gradient: 'from-[#b44b20] via-[#bf2866] to-[#5244ac]',
	},
	{
		min: 16,
		name: '虹',
		color: 'text-[#2862ac]',
		gradient: 'from-[#1767ab] via-[#7950ad] to-[#08795e]',
	},
	{ min: 15.25, name: '鉑', color: 'text-[#756951]' },
	{ min: 14.5, name: '金', color: 'text-[#996900]' },
	{ min: 13.25, name: '銀', color: 'text-[#606e85]' },
	{ min: 12, name: '銅', color: 'text-[#a0522d]' },
	{ min: 10, name: '紫', color: 'text-purple-700' },
	{ min: 7, name: '赤', color: 'text-red-700' },
	{ min: 4, name: '橙', color: 'text-orange-700' },
	{ min: 0, name: '緑', color: 'text-green-700' },
];

export function getRatingTier(value: string) {
	const rating = Number(value);
	if (!value.trim() || !Number.isFinite(rating)) return null;
	return tiers.find(({ min }) => rating >= min) ?? null;
}
