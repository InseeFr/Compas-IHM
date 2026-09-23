import type { A11yIndicateur } from "models/indicateurs";
import type { JSX } from "react";
import { ToolTipLayout } from "components/ToolTipLayout";
import { Box   } from "@mui/material";

export function IssueA11yCell({ row }: Readonly<{ row: { original: A11yIndicateur } }>): JSX.Element {
    const nbIssue = row.original.nbIssueAccessibilite;
    const nbIssueFormatted = nbIssue && nbIssue !== "NR" ? String(Math.round(Number(nbIssue))) : "NR";
    return (
        <ToolTipLayout
            title={`Nombre d’issue accessibilité sonar : ${nbIssueFormatted}`}
            content={row.original.lettreIssueAccessibilite ?? "NR"}
        />
    );
}

export function CellWithTooltip({ value }: Readonly<{ value: string | undefined }>): JSX.Element {
    return <ToolTipLayout title={value ?? "Aucune valeur"} content={value ?? "Aucune valeur"} />;
}

export function DeclarationCell({ row }: Readonly<{ row: { original: A11yIndicateur } }>): JSX.Element {
    const { hasDeclaration, dateDeclaration } = row.original.declaration || {};
    const declaration: string = hasDeclaration ? "Déclarée" : "Non déclarée";
    return (
        <Box>
            <ToolTipLayout
                title={`Date : ${dateDeclaration ?? "NR"}`}
                content={declaration ?? "NR"}
            />
        </Box>
    );
}

export function AuditCell({ row }: Readonly<{ row: { original: A11yIndicateur } }>): JSX.Element {
    const {  auditType, dateAudit } = row.original.audit || {};
    return (
        <Box>
             <ToolTipLayout
                title={`Date : ${dateAudit ?? "NR"}`}
                content={auditType ?? "NR"}
            />
                    
        </Box>
    );
}
export function ScoreCell({ row }: Readonly<{ row: { original: A11yIndicateur } }>): JSX.Element {
    const { score } = row.original.audit || {};
    return (
        <Box>
            {score ?? "NR"}
        </Box>
    );
}

