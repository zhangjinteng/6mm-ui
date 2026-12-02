export declare function profileColumns(tab: string, t: (value: unknown) => string, leader?: boolean): {
    key: string;
    title: string;
    width: number;
    formatter: (value: unknown) => string;
}[];
