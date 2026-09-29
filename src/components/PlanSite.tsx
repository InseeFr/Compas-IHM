import { useState } from "react";
import { PLAN_SITE } from "constantes/plan-site";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import { Link } from "@tanstack/react-router";

export default function PlanDuSite() {
    const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});

    const toggleSection = (section: string) => {
        setExpandedSections(prev => ({
            ...prev,
            [section]: !prev[section]
        }));
    };

    const handleKeyDown = (section: string, event: React.KeyboardEvent) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            toggleSection(section);
        }
    };

    return (
        <main
            id="contenu-principal"
            style={{ padding: "1.5rem 2rem", maxWidth: "800px", margin: "0 auto", paddingTop: "3em" }}
        >
            <h1>Plan du site</h1>
            <nav aria-label="Plan du site">
                <ul
                    style={{
                        listStyle: "none",
                        padding: 0,
                        margin: 0,
                        display: "flex",
                        flexDirection: "column",
                        gap: "1rem"
                    }}
                >
                    {PLAN_SITE.map(item => {
                        const isExpanded = expandedSections[item.section] || false;
                        const listId = `list-${item.section.toLowerCase().replaceAll(/\s+/g, "-")}`;

                        return (
                            <li key={item.section}>
                                {item.pages && item.pages.length > 0 ? (
                                    <>
                                        <button
                                            type="button"
                                            aria-expanded={isExpanded ? "true" : "false"}
                                            aria-haspopup="true"
                                            aria-controls={listId}
                                            onClick={() => toggleSection(item.section)}
                                            onKeyDown={e => handleKeyDown(item.section, e)}
                                            style={{
                                                display: "flex",
                                                alignItems: "center",
                                                gap: "8px",
                                                marginBottom: "0.5rem",
                                                background: "none",
                                                border: "none",
                                                padding: 0,
                                                fontWeight: 600,
                                                fontSize: "1rem",
                                                textAlign: "left",
                                                cursor: "pointer",
                                                width: "100%"
                                            }}
                                        >
                                            {item.icon}
                                            <span>{item.section}</span>
                                            {isExpanded ? (
                                                <ExpandLessIcon fontSize="small" aria-hidden={true} />
                                            ) : (
                                                <ExpandMoreIcon fontSize="small" aria-hidden={true} />
                                            )}
                                        </button>
                                        <ul
                                            id={listId}
                                            style={{
                                                listStyle: "none",
                                                padding: "0 0 0 1.5rem",
                                                margin: 0,
                                                display: isExpanded ? "flex" : "none",
                                                flexDirection: "column",
                                                gap: "4px",
                                                borderLeft: "2px solid rgba(156,39,176,0.2)"
                                            }}
                                        >
                                            {item.pages.map(page => (
                                                <li key={page.path}>
                                                    <Link
                                                        to={page.path}
                                                        preload="render"
                                                        style={{
                                                            fontSize: "0.9rem",
                                                            textDecoration: "underline",
                                                            color: "inherit",
                                                            display: "block",
                                                            padding: "2px 0",
                                                            cursor: "pointer"
                                                        }}
                                                    >
                                                        {page.label}
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </>
                                ) : (
                                    <div
                                        style={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: "8px",
                                            marginBottom: "0.5rem"
                                        }}
                                    >
                                        {item.icon}
                                        {item.path ? (
                                            <Link
                                                to={item.path}
                                                preload="intent"
                                                style={{
                                                    fontWeight: 600,
                                                    fontSize: "1rem",
                                                    cursor: "pointer",
                                                    display: "inline-block",
                                                    textDecoration: "underline"
                                                }}
                                            >
                                                {item.section}
                                            </Link>
                                        ) : (
                                            <strong style={{ fontSize: "1rem" }}>{item.section}</strong>
                                        )}
                                    </div>
                                )}
                            </li>
                        );
                    })}
                </ul>
            </nav>
        </main>
    );
}
