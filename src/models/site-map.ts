import type { ReactNode } from "react";

export interface IPlanSite {
    section: string;
    path?: string;
    icon: ReactNode;
    pages?: ISitePage[];
}

export interface ISitePage {
    label: string;
    path: string;
}
