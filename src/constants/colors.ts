// 統計カード用の基本色定義
export const COLOR_VARIANTS = {
    yellow: { 
        text: 'text-yellow-500', 
        bg: 'bg-yellow-500' 
    },
    orange: { 
        text: 'text-orange-500', 
        bg: 'bg-orange-500' 
    },
    emerald: { 
        text: 'text-emerald-500', 
        bg: 'bg-emerald-500' 
    },
    red: { 
        text: 'text-red-500', 
        bg: 'bg-red-500' 
    },
    rose: { 
        text: 'text-rose-400', 
        bg: 'bg-rose-400' 
    },
} as const;

// 型定義（他のコンポーネントで利用するため）
export type ColorKey = keyof typeof COLOR_VARIANTS;
