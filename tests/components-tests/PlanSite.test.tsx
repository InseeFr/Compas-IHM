import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import PlanDuSite from "../../src/components/PlanSite";
import { PLAN_SITE } from "constantes/plan-site";

// Mock des icônes MUI pour éviter les erreurs
vi.mock("@mui/icons-material/Dashboard", () => ({
    default: () => <span data-testid="dashboard-icon" aria-hidden={true} />
}));
vi.mock("@mui/icons-material/BarChart", () => ({
    default: () => <span data-testid="barchart-icon" aria-hidden={true} />
}));
vi.mock("@mui/icons-material/Edit", () => ({
    default: () => <span data-testid="edit-icon" aria-hidden={true} />
}));
vi.mock("@mui/icons-material/Home", () => ({
    default: () => <span data-testid="home-icon" aria-hidden={true} />
}));
vi.mock("@mui/icons-material/ExpandMore", () => ({
    default: () => <span data-testid="expand-more-icon" aria-hidden={true} />
}));
vi.mock("@mui/icons-material/ExpandLess", () => ({
    default: () => <span data-testid="expand-less-icon" aria-hidden={true} />
}));

// Mock du Link de @tanstack/react-router
vi.mock("@tanstack/react-router", () => ({
    Link: ({ to, children, preload }: { to: string; children: React.ReactNode; preload?: string }) => (
        <a href={to} data-preload={preload}>
            {children}
        </a>
    )
}));

describe("PlanDuSite", () => {
    it("rends correctement le titre et la structure de navigation", () => {
        render(<PlanDuSite />);

        expect(screen.getByRole("heading", { name: "Plan du site" })).toBeInTheDocument();

        expect(screen.getByRole("navigation", { name: "Plan du site" })).toBeInTheDocument();
    });

    it("a toutes les sections du PLAN_SITE", () => {
        render(<PlanDuSite />);

        PLAN_SITE.forEach(item => {
            expect(screen.getByText(item.section)).toBeInTheDocument();
        });
    });

    it("les sections avec sous-pages ont des boutons disclosure fermés par défaut", () => {
        render(<PlanDuSite />);

        const sectionsWithPages = PLAN_SITE.filter(item => item.pages && item.pages.length > 0);

        sectionsWithPages.forEach(item => {
            const button = screen.getByRole("button", { name: item.section });
            expect(button).toBeInTheDocument();
            expect(button).toHaveAttribute("aria-expanded", "false");
            expect(button).toHaveAttribute("aria-haspopup", "true");
            expect(button).toHaveAttribute("aria-controls");
        });
    });

    it("les sous-pages ne sont pas visibles par défaut", () => {
        render(<PlanDuSite />);

        PLAN_SITE.forEach(item => {
            if (item.pages) {
                const listId = `list-${item.section.toLowerCase().replace(/\s+/g, "-")}`;
                const list = document.getElementById(listId);
                expect(list).toBeInTheDocument();
                expect(list).toHaveStyle({ display: "none" });
            }
        });
    });

    it("cliquer sur un bouton disclosure ouvre la section", () => {
        render(<PlanDuSite />);

        // Trouve le bouton Dashboard
        const dashboardButton = screen.getByRole("button", { name: /Dashboard/i });

        // Vérifie qu'il est fermé
        expect(dashboardButton).toHaveAttribute("aria-expanded", "false");

        // Clique sur le bouton
        fireEvent.click(dashboardButton);

        // Vérifie qu'il est ouvert
        expect(dashboardButton).toHaveAttribute("aria-expanded", "true");

        // Vérifie que les sous-pages sont visibles
        PLAN_SITE.find(item => item.section === "Dashboard")?.pages?.forEach(page => {
            const link = screen.getByRole("link", { name: page.label });
            const list = link.closest("ul");
            expect(list).toHaveStyle({ display: "flex" });
        });
    });

    it("appuyer sur Entrée ouvre la section", () => {
        render(<PlanDuSite />);

        const dashboardButton = screen.getByRole("button", { name: /Dashboard/i });

        expect(dashboardButton).toHaveAttribute("aria-expanded", "false");

        fireEvent.keyDown(dashboardButton, { key: "Enter" });

        expect(dashboardButton).toHaveAttribute("aria-expanded", "true");
    });

    it("appuyer sur Espace ouvre la section", () => {
        render(<PlanDuSite />);

        const dashboardButton = screen.getByRole("button", { name: /Dashboard/i });

        expect(dashboardButton).toHaveAttribute("aria-expanded", "false");

        fireEvent.keyDown(dashboardButton, { key: " " });

        expect(dashboardButton).toHaveAttribute("aria-expanded", "true");
    });

    it("cliquer sur une section sans sous-pages mais avec path affiche un lien", () => {
        render(<PlanDuSite />);

        const accueilLink = screen.getByRole("link", { name: "Accueil" });
        expect(accueilLink).toBeInTheDocument();
        expect(accueilLink).toHaveAttribute("href", "/");
    });

    it("les icônes ont aria-hidden=true", () => {
        render(<PlanDuSite />);

        const expandIcons = screen.getAllByTestId(/expand-.*-icon/);
        expandIcons.forEach(icon => {
            expect(icon).toHaveAttribute("aria-hidden", "true");
        });
    });
    it("les liens ont preload intent ou render", () => {
        render(<PlanDuSite />);

        const links = screen.getAllByRole("link");
        links.forEach(link => {
            const preload = link.getAttribute("data-preload");
            expect(preload).toMatch(/intent|render/);
        });
    });
});
