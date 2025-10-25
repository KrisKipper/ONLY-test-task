export type TypeTabStore = {
    tab: number;
    nextTab: (max: number) => void;
    prevTab: () => void;
    toTab: (tab: number) => void;
};

export type YearTab = {
    name: string;
    from: string;
    to: string;
};

export type YearsTabs = {
    [key: number]: YearTab;
};

export type CirclePosition = {
    left: string;
    top: string;
};
