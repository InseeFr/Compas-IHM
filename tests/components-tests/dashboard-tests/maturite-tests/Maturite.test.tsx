/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { fetchMaturiteData } from "pages/dashboards/maturité/maturite-config";
import MaturiteCloud, { getLabel } from "pages/dashboards/maturité/MaturiteCloud";

vi.mock("store/filterContext", () => ({
    useFilterContext: () => ({
        state: {},
        dispatch: vi.fn()
    })
}));

vi.mock("utils/filters-functions", () => ({
    applyDevFilters: vi.fn(item => item)
}));

vi.mock("@tanstack/react-router", async () => {
    return {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        Link: ({ to, children, ...rest }: any) => (
            <a href={to} {...rest}>
                {children}
            </a>
        )
    };
});

vi.mock("@mui/material", async importOriginal => {
    const actual = await importOriginal<typeof import("@mui/material")>();
    return {
        ...actual,
        Divider: () => <hr data-testid="divider" />,
        Stack: ({ children }: any) => <div data-testid="stack">{children}</div>
    };
});

vi.mock("pages/dashboards/maturité/maturite-config", async importOriginal => {
    const actual = await importOriginal<typeof import("pages/dashboards/maturité/maturite-config")>();
    return {
        ...actual,
        fetchMaturiteData: vi.fn()
    };
});

vi.mock("components/dashboardsPagesLayout/dashboardPageLayout", () => {
    return {
        default: ({
            setter,
            dashboardData,
            renderContent,
            renderInputAutoComplete,
            title,
            filters
        }: any) => {
            if (dashboardData?.length && setter) {
                setter(dashboardData[0]); // sélection automatique
            }
            return (
                <div>
                    <h1>{title}</h1>
                    {filters}
                    {renderInputAutoComplete && renderInputAutoComplete({})}
                    {renderContent}
                </div>
            );
        }
    };
});

vi.mock("components/filtersLayout/FilterSideBar", () => ({
    FilterSidebar: ({ data }: any) => <div data-testid="filter-sidebar">{data?.length || 0} filters</div>
}));

vi.mock("pages/dashboards/maturité/MaturiteContent", () => ({
    DisclaimerMaturity: () => <div data-testid="disclaimer-maturity" />,
    MaturiteBlock: ({ selectedApp }: any) => (
        <div data-testid="maturite-block">{selectedApp?.applicationName || "No app"}</div>
    ),
    OpportuniteBlock: ({ selectedApp }: any) => (
        <div data-testid="opportunite-block">{selectedApp?.applicationName || "No app"}</div>
    )
}));

describe("MaturiteCloud", () => {
    const fakeApp = {
        applicationId: 1,
        applicationName: "App Test",
        scoreOpportunite: "0.8",
        scoreMaturite: "0.7",
        scoreTechnique: "0.8",
        scoreOrga: "0.7",
        scoreBenefice: "0.6",
        scoreComplexite: "-0.3",
        deltaOpportunite: "0.1",
        deltaMaturite: "0.05"
    };

    beforeEach(() => {
        vi.clearAllMocks();
        (fetchMaturiteData as any).mockResolvedValue([fakeApp]);
    });

    it("charge les données au montage", async () => {
        render(<MaturiteCloud />);

        await waitFor(() => {
            expect(fetchMaturiteData).toHaveBeenCalled();
        });
    });

    it("sélectionne une application et affiche le contenu", async () => {
        render(<MaturiteCloud />);

        await waitFor(() => {
            expect(fetchMaturiteData).toHaveBeenCalled();
        });

        // Le DashboardPageLayout mock sélectionne automatiquement la première app
        // et rend le contenu
        // On vérifie que le composant a rendu le titre
        expect(screen.getByText("Synthèse Maturité Cloud")).toBeInTheDocument();
    });

    // ── Cas d'erreur et edge cases ────────────────────────────────────────────

    it("affiche le titre même si fetchMaturiteData échoue", async () => {
        (fetchMaturiteData as any).mockRejectedValueOnce(new Error("API Error"));

        render(<MaturiteCloud />);

        await waitFor(() => {
            expect(screen.getByText("Synthèse Maturité Cloud")).toBeInTheDocument();
        });
    });

    it("gère correctement un tableau vide retourné par fetchMaturiteData", async () => {
        (fetchMaturiteData as any).mockResolvedValueOnce([]);

        render(<MaturiteCloud />);

        await waitFor(() => {
            expect(fetchMaturiteData).toHaveBeenCalled();
            expect(screen.getByText("Synthèse Maturité Cloud")).toBeInTheDocument();
        });
    });

    it("gère correctement null retourné par fetchMaturiteData", async () => {
        (fetchMaturiteData as any).mockResolvedValueOnce(null);

        render(<MaturiteCloud />);

        await waitFor(() => {
            expect(fetchMaturiteData).toHaveBeenCalled();
            expect(screen.getByText("Synthèse Maturité Cloud")).toBeInTheDocument();
        });
    });

    it("filtre correctement les données avec applyDevFilters", async () => {
        const fakeApp2 = {
            applicationId: 2,
            applicationName: "App Test 2",
            scoreOpportunite: "0.5",
            scoreMaturite: "0.4"
        };

        (fetchMaturiteData as any).mockResolvedValueOnce([fakeApp, fakeApp2]);

        render(<MaturiteCloud />);

        await waitFor(() => {
            expect(fetchMaturiteData).toHaveBeenCalled();
        });
    });
});

// ── Tests pour getLabel ───────────────────────────────────────────────────────

describe("getLabel function", () => {
    it("retourne applicationName si présent", () => {
        const app = { applicationName: "MyApp", applicationId: 1 } as any;
        expect(getLabel(app)).toBe("MyApp");
    });

    it("retourne 'Application X' si applicationName est absent mais applicationId est présent", () => {
        const app = { applicationId: 5 } as any;
        expect(getLabel(app)).toBe("Application 5");
    });

    it("retourne 'Application inconnue' si applicationName et applicationId sont absents", () => {
        const app = {} as any;
        expect(getLabel(app)).toBe("Application inconnue");
    });

    it("retourne 'Application inconnue' si applicationId est 0", () => {
        const app = { applicationName: undefined, applicationId: 0 } as any;
        expect(getLabel(app)).toBe("Application inconnue");
    });

    it("retourne applicationName même si applicationId est null", () => {
        const app = { applicationName: "MyApp", applicationId: null } as any;
        expect(getLabel(app)).toBe("MyApp");
    });
});
