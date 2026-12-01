import { createFileRoute } from "@tanstack/react-router";
import DeclarationAccessibilite from "components/DeclarationAccessibilite";
import {
    ACCESSIBILITE_LABELS,
    ACCESSIBILITE_LEVEL,
    APP_NAME,
    CONTACT_EMAIL
} from "constantes/accessibilite";

export const Route = createFileRoute("/declaration-accessibilite")({
    component: () => (
        <DeclarationAccessibilite
            appName={APP_NAME}
            contactEmail={CONTACT_EMAIL}
            conformite={ACCESSIBILITE_LABELS[ACCESSIBILITE_LEVEL]}
        />
    ),
    head: () => ({
        meta: [{ title: "Déclaration d’accessibilité — Compas" }]
    })
});
