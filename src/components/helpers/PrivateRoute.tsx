import { useEffect, useLayoutEffect, type ReactNode } from "react";
import { useOidc, useOidcAccessToken } from "@axa-fr/react-oidc";
import { setAccessToken } from "../../todos-api/axiosInstance";

export const PrivateRoute = ({ children }: { children: ReactNode }) => {
    const { isAuthenticated, login } = useOidc();
    const { accessToken } = useOidcAccessToken();

    useLayoutEffect(() => {
        setAccessToken(accessToken ?? undefined);
    }, [accessToken]);

    useEffect(() => {
        if (!isAuthenticated) {
            login().catch((error: unknown) => {
                console.error("Échec de la redirection vers Keycloak", error);
            });
        }
    }, [isAuthenticated, login]);

    return isAuthenticated && accessToken ? <>{children}</> : null;
};
