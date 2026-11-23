import * as React from "react";
import { Box, Button, Typography } from "@mui/material";
import { Link } from "@tanstack/react-router";
import type { NavBarModel } from "../models/navbar-models";
import "styles/navbar.css";

interface IMenuLayoutProps {
    props: NavBarModel;
    darkMode: boolean;
}

/**
 * Navigation principale selon le pattern "Disclosure Navigation" du W3C :
 * https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/
 *
 * - Chaque bouton affiche / masque une simple liste de liens (pas de role menu / menuitem).
 * - La liste est placée juste après le bouton dans le DOM (pas de portail),
 *   donc Tab parcourt naturellement le bouton puis les liens du sous-menu.
 * - Échap ferme le sous-menu et rend le focus au bouton.
 * - Le sous-menu se ferme quand le focus ou un clic sort de la zone.
 */
export default function MenuNavBarLayout({ props, darkMode }: Readonly<IMenuLayoutProps>) {
    const [openIndex, setOpenIndex] = React.useState<number | null>(null);
    const navRef = React.useRef<HTMLUListElement>(null);
    const buttonRefs = React.useRef<Array<HTMLButtonElement | null>>([]);

    const close = React.useCallback((): void => setOpenIndex(null), []);

    const toggle = (index: number): void => {
        setOpenIndex(prev => (prev === index ? null : index));
    };

    // Fermeture au clic en dehors de la navigation
    React.useEffect(() => {
        if (openIndex === null) return;

        const handlePointerDown = (event: PointerEvent): void => {
            if (navRef.current && !navRef.current.contains(event.target as Node)) {
                close();
            }
        };

        document.addEventListener("pointerdown", handlePointerDown);
        return () => document.removeEventListener("pointerdown", handlePointerDown);
    }, [openIndex, close]);

    // Échap : ferme le sous-menu ouvert et remet le focus sur son bouton
    const handleKeyDown = (event: React.KeyboardEvent<HTMLLIElement>, index: number): void => {
        if (event.key === "Escape" && openIndex === index) {
            event.stopPropagation();
            close();
            buttonRefs.current[index]?.focus();
        }
    };

    // Fermeture quand le focus quitte le bouton + son sous-menu (ex. Tab après le dernier lien)
    const handleBlur = (event: React.FocusEvent<HTMLLIElement>, index: number): void => {
        if (openIndex === index && !event.currentTarget.contains(event.relatedTarget as Node | null)) {
            close();
        }
    };

    return (
        <Box
            component="ul"
            ref={navRef}
            sx={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexWrap: "wrap" }}
        >
            {props.items.map((item, index) => {
                const isExpanded = openIndex === index;
                const subMenuId = `submenu-${index}`;
                const buttonId = `navbar-button-${index}-${item.title.replace(/\s+/g, "-")}`;

                return (
                    <Box
                        component="li"
                        key={item.title}
                        className={`navbar-item ${darkMode ? "dark-mode" : "light-mode"}`}
                        onKeyDown={(e: React.KeyboardEvent<HTMLLIElement>) => handleKeyDown(e, index)}
                        onBlur={(e: React.FocusEvent<HTMLLIElement>) => handleBlur(e, index)}
                    >
                        {item.subItem ? (
                            <>
                                {/* Bouton natif : Entrée et Espace sont gérés par le navigateur */}
                                <Button
                                    id={buttonId}
                                    ref={el => {
                                        buttonRefs.current[index] = el;
                                    }}
                                    className="navbar-button"
                                    data-testid={buttonId}
                                    aria-expanded={isExpanded}
                                    aria-controls={subMenuId}
                                    onClick={() => toggle(index)}
                                >
                                    <Typography noWrap component="span" className="navbar-title">
                                        {item.title}
                                    </Typography>
                                </Button>

                                {/* Simple liste de liens, dans le flux du DOM, juste après le bouton */}
                                <ul id={subMenuId} className="navbar-submenu" hidden={!isExpanded}>
                                    {item.subItem.map((sub, subIndex) => (
                                        <li key={sub.label}>
                                            <Link
                                                to={sub.to}
                                                className="navbar-menu-item"
                                                data-testid={`navbar-menu-${index}-${subIndex}-${sub.label}`}
                                                onClick={close}
                                            >
                                                {sub.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </>
                        ) : (
                            <Button className="navbar-button" component={Link} to={item.to}>
                                <Typography noWrap component="span" className="navbar-title">
                                    {item.title}
                                </Typography>
                            </Button>
                        )}
                    </Box>
                );
            })}
        </Box>
    );
}
