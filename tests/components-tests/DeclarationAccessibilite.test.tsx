import { render, screen, waitFor } from "@testing-library/react";
import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import DeclarationAccessibilite from "../../src/components/DeclarationAccessibilite";
import { routeTree } from "../../src/routeTree.gen";

describe("DeclarationAccessibilite", () => {
    it("structure le contenu avec des titres hiérarchisés (h1 puis h2)", () => {
        render(
            <DeclarationAccessibilite
                appName="Compas"
                contactEmail="contact@insee.fr"
                conformite="non conforme"
            />
        );

        expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
            "Déclaration d’accessibilité"
        );
        expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(4);
    });

    it("annonce l’ouverture en nouvelle fenêtre dans l’intitulé accessible des liens externes", () => {
        render(
            <DeclarationAccessibilite
                appName="Compas"
                contactEmail="contact@insee.fr"
                conformite="non conforme"
            />
        );

        const defenseur = screen.getByRole("link", {
            name: /Défenseur des droits\s*\(nouvelle fenêtre\)/
        });
        expect(defenseur).toHaveAttribute("href", "https://formulaire.defenseurdesdroits.fr/");
        expect(defenseur).toHaveAttribute("rel", "noopener noreferrer");

        const delegue = screen.getByRole("link", {
            name: /délégué du Défenseur des droits dans votre région\s*\(nouvelle fenêtre\)/
        });
        expect(delegue).toHaveAttribute("href", "https://www.defenseurdesdroits.fr/carte-des-delegues");
    });

    it("expose un lien courriel explicite", () => {
        render(
            <DeclarationAccessibilite
                appName="Compas"
                contactEmail="contact@insee.fr"
                conformite="non conforme"
            />
        );

        expect(screen.getByRole("link", { name: "contact@insee.fr" })).toHaveAttribute(
            "href",
            "mailto:contact@insee.fr"
        );
    });

    it("met à jour le titre du document sur la route (RGAA 8.6)", async () => {
        document.title = "Compas";
        const router = createRouter({
            routeTree,
            history: createMemoryHistory({ initialEntries: ["/declaration-accessibilite"] })
        });

        render(<RouterProvider router={router} />);

        expect(await screen.findByRole("heading", { level: 1 })).toBeInTheDocument();
        await waitFor(() => expect(document.title).toBe("Déclaration d’accessibilité — Compas"));
    });
});
