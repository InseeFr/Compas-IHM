import { createRootRouteWithContext, HeadContent, Outlet, useLocation } from "@tanstack/react-router";
import Header from "../pages/Header";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { useState, useEffect, useRef } from "react";
import { darkTheme, lightTheme } from "../themes/create-themes";
import Footer from "pages/Footer";
import AccesRapide from "../components/AccesRapide";
import { ACCESSIBILITE_LEVEL } from "constantes/accessibilite";

export const Route = createRootRouteWithContext()({
    component: RootComponent,
    notFoundComponent: () => <>The route is not defined</>
});

function RootComponent() {
    const [darkMode, setDarkMode] = useState(false);
    const toggleDarkMode = () => setDarkMode(prev => !prev);
    const location = useLocation();
    const skipToRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        window.scrollTo(0, 0);
        if (skipToRef.current) {
            skipToRef.current.focus();
        }
    }, [location.pathname]);

    return (
        <ThemeProvider theme={darkMode ? darkTheme : lightTheme}>
            <CssBaseline />
            <HeadContent />
            <div
                ref={skipToRef}
                tabIndex={-1}
                style={{
                    position: "absolute",
                    left: "-9999px",
                    width: "1px",
                    height: "1px",
                    overflow: "hidden",
                    outline: "none"
                }}
                aria-label="Début du contenu"
            />
            <AccesRapide darkMode={darkMode} />
            <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
            <main id="contenu" role="main" tabIndex={-1}>
                <Outlet />
            </main>
            <Footer darkmode={darkMode} accessibility={ACCESSIBILITE_LEVEL} />
        </ThemeProvider>
    );
}
