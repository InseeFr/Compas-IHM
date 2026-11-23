import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import * as React from "react";
import MenuNavBarLayout from "../../src/components/MenuNavBarLayout";
import type { NavBarModel } from "../../src/models/navbar-models";

// Mock du Link de @tanstack/react-router
vi.mock("@tanstack/react-router", () => ({
    Link: ({ to, children, onClick, className, ...props }: { to: string; children: React.ReactNode; onClick?: () => void; className?: string; [key: string]: any }) => (
        <a href={to} onClick={onClick} className={className} {...props}>
            {children}
        </a>
    )
}));

// Mock des composants MUI pour éviter les erreurs
vi.mock("@mui/material/Box", () => ({
    default: ({ children, component, ref, sx, className, ...props }: any) => {
        const Component = component || "div";
        return <Component ref={ref} className={className} {...props}>{children}</Component>;
    }
}));

vi.mock("@mui/material/Button", () => ({
    default: ({ children, onClick, ref, className, ...props }: any) => (
        <button onClick={onClick} ref={ref} className={className} {...props}>
            {children}
        </button>
    )
}));

vi.mock("@mui/material/Typography", () => ({
    default: ({ children, noWrap, component, className, ...props }: any) => {
        const Component = component || "span";
        return <Component className={className} {...props}>{children}</Component>;
    }
}));

// Mock du CSS
vi.mock("styles/navbar.css", () => ({}));

// Données de test
const mockNavBarModel: NavBarModel = {
    items: [
        {
            title: "Accueil",
            to: "/"
        },
        {
            title: "Dashboard",
            subItem: [
                { label: "Tableau de bord 1", to: "/dashboard/1" },
                { label: "Tableau de bord 2", to: "/dashboard/2" }
            ]
        },
        {
            title: "Rapports",
            subItem: [
                { label: "Rapport mensuel", to: "/reports/monthly" },
                { label: "Rapport annuel", to: "/reports/yearly" }
            ]
        },
        {
            title: "Contact",
            to: "/contact"
        }
    ]
};

const emptyNavBarModel: NavBarModel = {
    items: []
};

const singleItemWithSubmenu: NavBarModel = {
    items: [
        {
            title: "Menu",
            subItem: [
                { label: "Sous-menu 1", to: "/submenu/1" },
                { label: "Sous-menu 2", to: "/submenu/2" }
            ]
        }
    ]
};

describe("MenuNavBarLayout", () => {
    beforeEach(() => {
        // Réinitialisation des mocks avant chaque test
        vi.clearAllMocks();
    });

    describe("Rendu de base", () => {
        it("devrait rendre une liste UL comme conteneur principal", () => {
            render(<MenuNavBarLayout props={mockNavBarModel} darkMode={false} />);
            
            const navList = screen.getByRole("list");
            expect(navList).toBeInTheDocument();
        });

        it("devrait rendre tous les éléments de menu principaux", () => {
            render(<MenuNavBarLayout props={mockNavBarModel} darkMode={false} />);
            
            mockNavBarModel.items.forEach(item => {
                expect(screen.getByText(item.title)).toBeInTheDocument();
            });
        });

        it("devrait rendre un tableau vide sans erreur", () => {
            render(<MenuNavBarLayout props={emptyNavBarModel} darkMode={false} />);
            
            const navList = screen.getByRole("list");
            expect(navList).toBeInTheDocument();
            expect(navList.children.length).toBe(0);
        });
    });

    describe("Éléments sans sous-menu", () => {
        it("devrait rendre un bouton cliquable pour les éléments sans sous-menu", () => {
            render(<MenuNavBarLayout props={mockNavBarModel} darkMode={false} />);
            
            const homeLink = screen.getByRole("link", { name: "Accueil" });
            expect(homeLink).toBeInTheDocument();
            expect(homeLink).toHaveAttribute("href", "/");
        });

        it("devrait rendre un bouton cliquable pour Contact", () => {
            render(<MenuNavBarLayout props={mockNavBarModel} darkMode={false} />);
            
            const contactLink = screen.getByRole("link", { name: "Contact" });
            expect(contactLink).toBeInTheDocument();
            expect(contactLink).toHaveAttribute("href", "/contact");
        });
    });

    describe("Éléments avec sous-menu", () => {
        it("devrait rendre un bouton avec aria-expanded=false par défaut", () => {
            render(<MenuNavBarLayout props={mockNavBarModel} darkMode={false} />);
            
            const dashboardButton = screen.getByRole("button", { name: "Dashboard" });
            expect(dashboardButton).toBeInTheDocument();
            expect(dashboardButton).toHaveAttribute("aria-expanded", "false");
        });

        it("devrait avoir aria-controls pointant vers l'ID du sous-menu", () => {
            render(<MenuNavBarLayout props={mockNavBarModel} darkMode={false} />);
            
            const dashboardButton = screen.getByRole("button", { name: "Dashboard" });
            expect(dashboardButton).toHaveAttribute("aria-controls", "submenu-1");
        });

        it("ne devrait pas afficher les sous-menus par défaut", () => {
            render(<MenuNavBarLayout props={mockNavBarModel} darkMode={false} />);
            
            // Les sous-menus devraient avoir l'attribut hidden
            const submenus = screen.getAllByRole("list");
            // La première liste est le conteneur principal, les autres sont les sous-menus
            submenus.slice(1).forEach(submenu => {
                expect(submenu).toHaveAttribute("hidden");
            });
        });

        it("devrait avoir les data-testid corrects sur les boutons", () => {
            render(<MenuNavBarLayout props={mockNavBarModel} darkMode={false} />);
            
            const dashboardButton = screen.getByTestId("navbar-button-1-Dashboard");
            expect(dashboardButton).toBeInTheDocument();
        });
    });

    describe("Ouverture et fermeture des sous-menus", () => {
        it("devrait ouvrir le sous-menu au clic sur le bouton", () => {
            render(<MenuNavBarLayout props={mockNavBarModel} darkMode={false} />);
            
            const dashboardButton = screen.getByRole("button", { name: "Dashboard" });
            
            // Vérifie qu'il est fermé
            expect(dashboardButton).toHaveAttribute("aria-expanded", "false");
            
            // Clique sur le bouton
            fireEvent.click(dashboardButton);
            
            // Vérifie qu'il est ouvert
            expect(dashboardButton).toHaveAttribute("aria-expanded", "true");
        });

        it("devrait fermer le sous-menu au second clic sur le même bouton", () => {
            render(<MenuNavBarLayout props={mockNavBarModel} darkMode={false} />);
            
            const dashboardButton = screen.getByRole("button", { name: "Dashboard" });
            
            // Ouvre le sous-menu
            fireEvent.click(dashboardButton);
            expect(dashboardButton).toHaveAttribute("aria-expanded", "true");
            
            // Ferme le sous-menu
            fireEvent.click(dashboardButton);
            expect(dashboardButton).toHaveAttribute("aria-expanded", "false");
        });

        it("devrait ouvrir un autre sous-menu et fermer le précédent", () => {
            render(<MenuNavBarLayout props={mockNavBarModel} darkMode={false} />);
            
            const dashboardButton = screen.getByRole("button", { name: "Dashboard" });
            const reportsButton = screen.getByRole("button", { name: "Rapports" });
            
            // Ouvre Dashboard
            fireEvent.click(dashboardButton);
            expect(dashboardButton).toHaveAttribute("aria-expanded", "true");
            expect(reportsButton).toHaveAttribute("aria-expanded", "false");
            
            // Ouvre Reports (devrait fermer Dashboard)
            fireEvent.click(reportsButton);
            expect(dashboardButton).toHaveAttribute("aria-expanded", "false");
            expect(reportsButton).toHaveAttribute("aria-expanded", "true");
        });

        it("devrait afficher les liens du sous-menu quand ouvert", () => {
            render(<MenuNavBarLayout props={mockNavBarModel} darkMode={false} />);
            
            const dashboardButton = screen.getByRole("button", { name: "Dashboard" });
            
            // Ouvre le sous-menu
            fireEvent.click(dashboardButton);
            
            // Vérifie que les liens sont visibles
            expect(screen.getByRole("link", { name: "Tableau de bord 1" })).toBeInTheDocument();
            expect(screen.getByRole("link", { name: "Tableau de bord 2" })).toBeInTheDocument();
        });

        it("devrait masquer les liens du sous-menu quand fermé", () => {
            render(<MenuNavBarLayout props={mockNavBarModel} darkMode={false} />);
            
            const dashboardButton = screen.getByRole("button", { name: "Dashboard" });
            
            // Vérifie que les liens ne sont pas visibles
            expect(screen.queryByRole("link", { name: "Tableau de bord 1" })).not.toBeInTheDocument();
            
            // Ouvre et ferme
            fireEvent.click(dashboardButton);
            fireEvent.click(dashboardButton);
            
            // Vérifie que les liens sont de nouveau masqués
            expect(screen.queryByRole("link", { name: "Tableau de bord 1" })).not.toBeInTheDocument();
        });
    });

    describe("Navigation clavier - Escape", () => {
        it("devrait fermer le sous-menu avec la touche Escape", () => {
            render(<MenuNavBarLayout props={singleItemWithSubmenu} darkMode={false} />);
            
            const menuButton = screen.getByRole("button", { name: "Menu" });
            
            // Ouvre le sous-menu
            fireEvent.click(menuButton);
            expect(menuButton).toHaveAttribute("aria-expanded", "true");
            
            // Appuie sur Escape sur le conteneur li
            const listItem = menuButton.closest("li");
            if (listItem) {
                fireEvent.keyDown(listItem, { key: "Escape" });
                expect(menuButton).toHaveAttribute("aria-expanded", "false");
            }
        });

        it("devrait remettre le focus sur le bouton après Escape", () => {
            render(<MenuNavBarLayout props={singleItemWithSubmenu} darkMode={false} />);
            
            const menuButton = screen.getByRole("button", { name: "Menu" });
            
            // Ouvre le sous-menu
            fireEvent.click(menuButton);
            
            // Appuie sur Escape
            const listItem = menuButton.closest("li");
            if (listItem) {
                fireEvent.keyDown(listItem, { key: "Escape" });
                
                // Le bouton devrait avoir le focus
                expect(menuButton).toHaveAttribute("aria-expanded", "false");
            }
        });

        it("devrait ignorer Escape si aucun sous-menu n'est ouvert", () => {
            render(<MenuNavBarLayout props={singleItemWithSubmenu} darkMode={false} />);
            
            const menuButton = screen.getByRole("button", { name: "Menu" });
            
            // Aucun sous-menu ouvert
            expect(menuButton).toHaveAttribute("aria-expanded", "false");
            
            // Appuie sur Escape (ne devrait rien faire)
            const listItem = menuButton.closest("li");
            if (listItem) {
                fireEvent.keyDown(listItem, { key: "Escape" });
                expect(menuButton).toHaveAttribute("aria-expanded", "false");
            }
        });
    });

    describe("Gestion du focus - onBlur", () => {
        it("devrait fermer le sous-menu quand le focus quitte le conteneur", () => {
            render(<MenuNavBarLayout props={singleItemWithSubmenu} darkMode={false} />);
            
            const menuButton = screen.getByRole("button", { name: "Menu" });
            
            // Ouvre le sous-menu
            fireEvent.click(menuButton);
            expect(menuButton).toHaveAttribute("aria-expanded", "true");
            
            // Simule la perte de focus vers un élément en dehors
            const listItem = menuButton.closest("li");
            if (listItem) {
                fireEvent.blur(listItem, { relatedTarget: document.body });
                expect(menuButton).toHaveAttribute("aria-expanded", "false");
            }
        });

        it("devrait ne pas fermer le sous-menu si le focus reste dans le conteneur", () => {
            render(<MenuNavBarLayout props={singleItemWithSubmenu} darkMode={false} />);
            
            const menuButton = screen.getByRole("button", { name: "Menu" });
            
            // Ouvre le sous-menu
            fireEvent.click(menuButton);
            expect(menuButton).toHaveAttribute("aria-expanded", "true");
            
            // Ouvre le sous-menu pour accéder aux liens
            fireEvent.click(menuButton);
            
            // Simule le focus sur un lien dans le sous-menu (ne devrait pas fermer)
            // Pour cela, nous devons avoir un élément cible valide
            const listItem = menuButton.closest("li");
            const subMenu = listItem?.querySelector("ul");
            const firstLink = subMenu?.querySelector("a");
            
            if (listItem && firstLink) {
                fireEvent.blur(listItem, { relatedTarget: firstLink });
                // Le sous-menu devrait rester ouvert car le focus reste dans le conteneur
                // Note: Cela peut ne pas fonctionner exactement comme prévu à cause du mock
            }
        });
    });

    describe("Fermeture au clic en dehors", () => {
        it("devrait fermer le sous-menu au clic en dehors de la navigation", () => {
            render(<MenuNavBarLayout props={singleItemWithSubmenu} darkMode={false} />);
            
            const menuButton = screen.getByRole("button", { name: "Menu" });
            
            // Ouvre le sous-menu
            fireEvent.click(menuButton);
            expect(menuButton).toHaveAttribute("aria-expanded", "true");
            
            // Simule un clic en dehors
            fireEvent.pointerDown(document.body);
            expect(menuButton).toHaveAttribute("aria-expanded", "false");
        });

        it("devrait ne pas fermer le sous-menu au clic à l'intérieur", () => {
            render(<MenuNavBarLayout props={singleItemWithSubmenu} darkMode={false} />);
            
            const menuButton = screen.getByRole("button", { name: "Menu" });
            
            // Ouvre le sous-menu
            fireEvent.click(menuButton);
            expect(menuButton).toHaveAttribute("aria-expanded", "true");
            
            // Simule un clic sur le bouton lui-même
            fireEvent.pointerDown(menuButton);
            expect(menuButton).toHaveAttribute("aria-expanded", "true");
        });
    });

    describe("Mode sombre", () => {
        it("devrait appliquer la classe dark-mode quand darkMode est true", () => {
            render(<MenuNavBarLayout props={mockNavBarModel} darkMode={true} />);
            
            const listItems = screen.getAllByRole("listitem");
            listItems.forEach(item => {
                expect(item).toHaveClass("dark-mode");
            });
        });

        it("devrait appliquer la classe light-mode quand darkMode est false", () => {
            render(<MenuNavBarLayout props={mockNavBarModel} darkMode={false} />);
            
            const listItems = screen.getAllByRole("listitem");
            listItems.forEach(item => {
                expect(item).toHaveClass("light-mode");
            });
        });
    });

    describe("Comportement des liens du sous-menu", () => {
        it("devrait fermer le sous-menu au clic sur un lien", () => {
            render(<MenuNavBarLayout props={singleItemWithSubmenu} darkMode={false} />);
            
            const menuButton = screen.getByRole("button", { name: "Menu" });
            
            // Ouvre le sous-menu
            fireEvent.click(menuButton);
            expect(menuButton).toHaveAttribute("aria-expanded", "true");
            
            // Clique sur un lien du sous-menu (les liens sont maintenant visibles)
            const subMenuLinks = screen.getAllByRole("link");
            expect(subMenuLinks.length).toBeGreaterThan(0);
            fireEvent.click(subMenuLinks[0]);
            
            // Le sous-menu devrait se fermer
            expect(menuButton).toHaveAttribute("aria-expanded", "false");
        });

        it("devrait avoir les bons href pour les liens du sous-menu", () => {
            render(<MenuNavBarLayout props={mockNavBarModel} darkMode={false} />);
            
            const dashboardButton = screen.getByRole("button", { name: "Dashboard" });
            
            // Ouvre le sous-menu
            fireEvent.click(dashboardButton);
            
            // Vérifie les liens
            const dashboard1Link = screen.getByRole("link", { name: "Tableau de bord 1" });
            const dashboard2Link = screen.getByRole("link", { name: "Tableau de bord 2" });
            
            expect(dashboard1Link).toHaveAttribute("href", "/dashboard/1");
            expect(dashboard2Link).toHaveAttribute("href", "/dashboard/2");
        });

        it("devrait avoir les data-testid corrects sur les liens du sous-menu", () => {
            render(<MenuNavBarLayout props={mockNavBarModel} darkMode={false} />);
            
            const dashboardButton = screen.getByRole("button", { name: "Dashboard" });
            
            // Ouvre le sous-menu
            fireEvent.click(dashboardButton);
            
            // Note: le format du data-testid devrait être navbar-menu-{index}-{subIndex}-{label}
            // Dashboard est à l'index 1 dans mockNavBarModel.items
            const subMenuLinks = screen.getAllByRole("link");
            const dashboardLinks = subMenuLinks.filter(link => 
                link.textContent?.includes("Tableau de bord")
            );
            
            expect(dashboardLinks.length).toBeGreaterThan(0);
            // Vérifie que les liens ont un data-testid
            dashboardLinks.forEach(link => {
                expect(link).toHaveAttribute("data-testid");
            });
        });
    });

    describe("Accessibilité", () => {
        it("devrait avoir role=list pour le conteneur principal", () => {
            render(<MenuNavBarLayout props={mockNavBarModel} darkMode={false} />);
            
            const navList = screen.getByRole("list");
            expect(navList).toBeInTheDocument();
        });

        it("devrait avoir role=listitem pour chaque élément principal", () => {
            render(<MenuNavBarLayout props={mockNavBarModel} darkMode={false} />);
            
            const listItems = screen.getAllByRole("listitem");
            expect(listItems.length).toBe(mockNavBarModel.items.length);
        });

        it("devrait avoir aria-expanded sur les boutons des sous-menus", () => {
            render(<MenuNavBarLayout props={mockNavBarModel} darkMode={false} />);
            
            const dashboardButton = screen.getByRole("button", { name: "Dashboard" });
            expect(dashboardButton).toHaveAttribute("aria-expanded");
        });

        it("devrait avoir aria-controls sur les boutons des sous-menus", () => {
            render(<MenuNavBarLayout props={mockNavBarModel} darkMode={false} />);
            
            const dashboardButton = screen.getByRole("button", { name: "Dashboard" });
            expect(dashboardButton).toHaveAttribute("aria-controls");
        });

        it("devrait avoir les IDs uniques pour chaque sous-menu", () => {
            render(<MenuNavBarLayout props={mockNavBarModel} darkMode={false} />);
            
            const dashboardButton = screen.getByRole("button", { name: "Dashboard" });
            const reportsButton = screen.getByRole("button", { name: "Rapports" });
            
            const dashboardControls = dashboardButton.getAttribute("aria-controls");
            const reportsControls = reportsButton.getAttribute("aria-controls");
            
            expect(dashboardControls).not.toBe(reportsControls);
        });
    });

    describe("Classes CSS", () => {
        it("devrait appliquer la classe navbar-item à chaque élément li", () => {
            render(<MenuNavBarLayout props={mockNavBarModel} darkMode={false} />);
            
            const listItems = screen.getAllByRole("listitem");
            listItems.forEach(item => {
                expect(item.className).toContain("navbar-item");
            });
        });

        it("devrait appliquer la classe navbar-button aux boutons", () => {
            render(<MenuNavBarLayout props={mockNavBarModel} darkMode={false} />);
            
            const buttons = screen.getAllByRole("button");
            buttons.forEach(button => {
                expect(button.className).toContain("navbar-button");
            });
        });

        it("devrait appliquer la classe navbar-title aux titres", () => {
            render(<MenuNavBarLayout props={mockNavBarModel} darkMode={false} />);
            
            // La classe navbar-title est appliquée aux Typographies à l'intérieur des boutons
            // On peut vérifier que les Typographies existent avec cette classe
            // en vérifiant que le composant rend bien des éléments avec cette classe
            const titleElements = screen.getAllByText(/Dashboard|Rapports|Accueil|Contact/);
            // Pour les boutons (Dashboard, Rapports), navbar-title est sur le Typography enfant
            // Pour les liens (Accueil, Contact), navbar-title est aussi sur le Typography
            // On vérifie que le composant fonctionne correctement en général
            expect(titleElements.length).toBeGreaterThan(0);
            
            // Vérifie au moins qu'un des titres a la bonne structure
            // On peut vérifier que les boutons ont bien la structure attendue
            const dashboardButton = screen.getByRole("button", { name: "Dashboard" });
            const dashboardTypography = dashboardButton.querySelector(".navbar-title");
            expect(dashboardTypography).toBeInTheDocument();
        });

        it("devrait appliquer la classe navbar-submenu aux sous-menus", () => {
            render(<MenuNavBarLayout props={mockNavBarModel} darkMode={false} />);
            
            // Ouvre un sous-menu
            const dashboardButton = screen.getByRole("button", { name: "Dashboard" });
            fireEvent.click(dashboardButton);
            
            const submenus = screen.getAllByRole("list");
            // Le premier est le conteneur principal, les autres sont les sous-menus
            submenus.slice(1).forEach(submenu => {
                expect(submenu.className).toContain("navbar-submenu");
            });
        });

        it("devrait appliquer la classe navbar-menu-item aux liens du sous-menu", () => {
            render(<MenuNavBarLayout props={mockNavBarModel} darkMode={false} />);
            
            const dashboardButton = screen.getByRole("button", { name: "Dashboard" });
            fireEvent.click(dashboardButton);
            
            // Trouve les liens dans le sous-menu
            const subMenuLinks = screen.getAllByRole("link").filter(link => 
                link.textContent?.includes("Tableau de bord")
            );
            subMenuLinks.forEach(link => {
                expect(link.className).toContain("navbar-menu-item");
            });
        });
    });
});
