import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider, createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { fr } from "date-fns/locale";
import { OidcProvider } from "@axa-fr/react-oidc";
import { getConfig } from "./utils/config";
import { FilterProvider } from "store/filterContext";
import { MarkdownProvider } from "store/MarkdownIndicatorsContext";
import { TendanceProvider } from "store/tendance-context";
import { PrivateRoute } from "./components/helpers/PrivateRoute";

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
    interface Register {
        router: typeof router;
    }
}

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            retry: 3,
            refetchOnWindowFocus: false,
            staleTime: 5 * 60 * 1000,
            gcTime: 5 * 60 * 1000
        }
    }
});

const OIDC_CLIENT_ID = "compas";

const authority = getConfig("authority");

const oidcConfiguration = {
    authority,
    client_id: OIDC_CLIENT_ID,
    redirect_uri: `${globalThis.location.origin}/authentication/callback`,
    silent_redirect_uri: `${globalThis.location.origin}/authentication/silent-callback`,
    scope: "openid profile email"
};

const AppWrapper = () => {
    if (!authority) {
        return (
            <div>
                Erreur de configuration : URL d'authentification (authority) absente de
                runtime-config.js.
            </div>
        );
    }

    return (
        <OidcProvider configuration={oidcConfiguration}>
            <PrivateRoute>
                <QueryClientProvider client={queryClient}>
                    <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={fr}>
                        <MarkdownProvider>
                            <FilterProvider>
                                <TendanceProvider>
                                    <RouterProvider router={router} />
                                </TendanceProvider>
                            </FilterProvider>
                        </MarkdownProvider>
                    </LocalizationProvider>
                </QueryClientProvider>
            </PrivateRoute>
        </OidcProvider>
    );
};

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <AppWrapper />
    </StrictMode>
);
