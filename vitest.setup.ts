import "@testing-library/jest-dom/vitest";
import { vi } from "vitest";

vi.mock("@axa-fr/react-oidc", () => ({
    OidcProvider: ({ children }: { children: unknown }) => children,
    useOidc: vi.fn(() => ({ isAuthenticated: true, login: vi.fn() })),
    useOidcAccessToken: vi.fn(() => ({ accessToken: "test-token", accessTokenPayload: {} }))
}));
