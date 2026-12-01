import { render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useOidc, useOidcAccessToken } from "@axa-fr/react-oidc";
import { PrivateRoute } from "components/helpers/PrivateRoute";
import { setAccessToken } from "todos-api/axiosInstance";

vi.mock("../../src/todos-api/axiosInstance", () => ({ setAccessToken: vi.fn() }));

const mockOidc = (
    isAuthenticated: boolean,
    accessToken: string | null,
    login = vi.fn().mockResolvedValue(undefined)
) => {
    vi.mocked(useOidc).mockReturnValue({ isAuthenticated, login } as unknown as ReturnType<
        typeof useOidc
    >);
    vi.mocked(useOidcAccessToken).mockReturnValue({
        accessToken,
        accessTokenPayload: {}
    } as unknown as ReturnType<typeof useOidcAccessToken>);
    return login;
};

describe("PrivateRoute", () => {
    beforeEach(() => {
        vi.mocked(setAccessToken).mockClear();
    });

    it("affiche les enfants et transmet le jeton quand l'utilisateur est connecté", () => {
        const login = mockOidc(true, "jeton-test");

        render(
            <PrivateRoute>
                <p>contenu protégé</p>
            </PrivateRoute>
        );

        expect(screen.getByText("contenu protégé")).toBeInTheDocument();
        expect(setAccessToken).toHaveBeenCalledWith("jeton-test");
        expect(login).not.toHaveBeenCalled();
    });

    it("lance la connexion et n'affiche rien quand l'utilisateur n'est pas connecté", () => {
        const login = mockOidc(false, null);

        render(
            <PrivateRoute>
                <p>contenu protégé</p>
            </PrivateRoute>
        );

        expect(screen.queryByText("contenu protégé")).not.toBeInTheDocument();
        expect(login).toHaveBeenCalledTimes(1);
        expect(setAccessToken).toHaveBeenCalledWith(undefined);
    });

    it("n'affiche rien tant que le jeton est absent", () => {
        mockOidc(true, null);

        render(
            <PrivateRoute>
                <p>contenu protégé</p>
            </PrivateRoute>
        );

        expect(screen.queryByText("contenu protégé")).not.toBeInTheDocument();
    });

    it("journalise l'erreur si la redirection vers Keycloak échoue", async () => {
        const erreur = new Error("échec");
        const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => undefined);
        mockOidc(false, null, vi.fn().mockRejectedValue(erreur));

        render(
            <PrivateRoute>
                <p>contenu protégé</p>
            </PrivateRoute>
        );

        await waitFor(() =>
            expect(consoleSpy).toHaveBeenCalledWith("Échec de la redirection vers Keycloak", erreur)
        );
        consoleSpy.mockRestore();
    });
});
