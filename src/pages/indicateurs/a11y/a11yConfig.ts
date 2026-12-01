import type { MRT_ColumnDef, MRT_Row, MRT_TableInstance } from "material-react-table";
import type { A11yIndicateur } from "models/indicateurs";
import type { Pagination } from "models/table-model";
import { handleExportCsv, flattenRows, escapeCsvValue } from "utils/exportCsv";
import type { IndicateursModuleA11Y, Module } from "todos-api/client.gen";
import { AuditCell, DeclarationCell, IssueA11yCell, ScoreCell } from "./A11yCell";
import { generateAriaLabelCell, muiAriaCell } from "utils/accessibility-functions";
import { BASE_COLONNE_A11Y } from "constantes/constantes";
import { ACCESSIBILITE_HEADERS, BASE_HEADERS } from "constantes/constantes-headers";

export const OnExport = (table: MRT_TableInstance<A11yIndicateur>) => {
    const headers = [
        BASE_HEADERS.NOM_MODULE,
        BASE_HEADERS.SERVICE_DEV,
        BASE_HEADERS.DOMAINE_DEV,
        BASE_HEADERS.DOMAINE_FONCTIONNEL,
        ACCESSIBILITE_HEADERS.LETTRE_ACCESSIBILITE,
        ACCESSIBILITE_HEADERS.SCORE_ACCESSIBILITE,
        ACCESSIBILITE_HEADERS.TYPE_AUDIT,
        ACCESSIBILITE_HEADERS.DATE_AUDIT,
        ACCESSIBILITE_HEADERS.ISSUE_SONAR,
        ACCESSIBILITE_HEADERS.NBR_ISSUE_SONAR,
        ACCESSIBILITE_HEADERS.DATE_SAISIE,
        ACCESSIBILITE_HEADERS.ADRESSE_DECLARATION,
        ACCESSIBILITE_HEADERS.ADRESSE_RAPPORT_AUDIT
    ].map(escapeCsvValue);

    const filteredRows: MRT_Row<A11yIndicateur>[] = flattenRows(table.getExpandedRowModel().rows);

    const csvData: string[] = filteredRows.map(row => {
        console.log(row.original.modName === "A-Régie" ? row.original.audit.score : "non");
        return [
            `"${row.original.modName}"`,
            `"${row.original.sndi}"`,
            `"${row.original.domaine}"`,
            `"${row.original.domaineFonc}"`,
            `"${row.original.notation ?? "NR"}"`,
            `"${row.original.audit.score ?? "NR"}"`,
            `"${row.original.audit.auditType ?? "NR"}"`,
            `"${row.original.audit.dateAudit ?? "NR"}"`,
            `"${row.original.lettreIssueAccessibilite ?? "NR"}"`,
            `"${row.original.nbIssueAccessibilite ?? "NR"}"`,
            `"${row.original.dateSaisie ?? "NR"}"`,
            `"${row.original.declaration?.adresseDeclaration ?? "NR"}"`,
            `"${row.original.audit.adresseRapportAudit ?? "NR"}"`
        ].join(",");
    });

    handleExportCsv("accessibilité", table, csvData, headers);
};

export const paginationConfig: Pagination = {
    pagination: {
        pageIndex: 0,
        pageSize: 30
    }
};

export const columnsTable = (): MRT_ColumnDef<A11yIndicateur>[] => {
    const colonnes: MRT_ColumnDef<A11yIndicateur>[] = [
        {
            accessorKey: "notation",
            header: ACCESSIBILITE_HEADERS.LETTRE_ACCESSIBILITE,
            muiTableBodyCellProps: ({ cell, row }) => ({
                "aria-label": generateAriaLabelCell(
                    "Notation",
                    row.original.modName,
                    cell.getValue<string>(),
                    true
                )
            })
        },
        {
            accessorKey: "declaration",
            header: "Déclaration",
            accessorFn: row => row.declaration,
            Cell: DeclarationCell,
            muiTableBodyCellProps: ({ cell, row }) =>
                muiAriaCell({ title: "Déclaration", cell: cell, row: row })
        },
        {
            accessorKey: "audit.auditType",
            header: "Audit",
            Cell: AuditCell,
            muiTableBodyCellProps: ({ cell, row }) =>
                muiAriaCell({ title: "Audit", cell: cell, row: row }),
            sortingFn: (rowA, rowB) => {
                const auditPriority: Record<string, number> = {
                    NR: 0,
                    "Aucun audit": 1,
                    "Audit partiel": 2,
                    "Audit complet externe": 3,
                    "Audit complet": 4
                };
                const valA = rowA.original.audit?.auditType ?? "NR";
                const valB = rowB.original.audit?.auditType ?? "NR";
                const priorityA = auditPriority[valA] ?? 0;
                const priorityB = auditPriority[valB] ?? 0;
                return priorityA - priorityB;
            }
        },
        {
            accessorKey: "audit.score",
            header: "Taux conformité RGAA (%)",
            Cell: ScoreCell,
            muiTableBodyCellProps: ({ cell, row }) =>
                muiAriaCell({ title: "Score", cell: cell, row: row })
        },
        {
            accessorKey: "lettreIssueAccessibilite",
            header: ACCESSIBILITE_HEADERS.ISSUE_SONAR,
            Cell: IssueA11yCell,
            muiTableBodyCellProps: ({ cell, row }) => ({
                "aria-label": generateAriaLabelCell(
                    "Problème Sonar",
                    row.original.modName,
                    cell.getValue<string>(),
                    true
                )
            })
        }
    ];
    return [...BASE_COLONNE_A11Y<A11yIndicateur>(), ...colonnes];
};

const ValueOrDefault = (value?: string | number | null): string => {
    return value !== undefined && value !== null && value !== "" ? String(value) : "NR";
};

export function formatIndicateur(item: IndicateursModuleA11Y, module?: Module): A11yIndicateur {
    return {
        applicationName: ValueOrDefault(item.applicationName),
        modName: ValueOrDefault(item.modName),
        sndi: ValueOrDefault(item.sndi),
        domaine: ValueOrDefault(item.domaineSndi),
        domaineFonc: ValueOrDefault(module?.domaineFonctionnel),
        notation: item.notation,
        dateSaisie: ValueOrDefault(item.dateMajInfosSaisie),
        lettreIssueAccessibilite: item.lettreIssueAccessibilite,
        nbIssueAccessibilite:
            item.nbIssueAccessibilite !== undefined && item.nbIssueAccessibilite !== null
                ? String(item.nbIssueAccessibilite).replace(/\.00$/, "")
                : undefined,

        declaration: item.isDeclaration
            ? {
                  hasDeclaration: item.isDeclaration,
                  dateDeclaration: ValueOrDefault(item.dateDeclaration),
                  adresseDeclaration: ValueOrDefault(item.adresseDeclaration)
              }
            : undefined,
        audit: {
            dateAudit: ValueOrDefault(item.dateAudit),
            auditType: ValueOrDefault(item.typeAuditLibelle),
            score: ValueOrDefault(item.scoreAudit),
            adresseRapportAudit: ValueOrDefault(item.adresseRapportAudit)
        }
    };
}
