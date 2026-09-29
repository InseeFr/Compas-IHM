/* eslint-disable @typescript-eslint/no-explicit-any */
import { render, screen } from "@testing-library/react";
import {
    AuditCell,
    CellWithTooltip,
    DeclarationCell,
    IssueA11yCell,
    ScoreCell
} from "pages/indicateurs/a11y/A11yCell";
import type { A11yIndicateur } from "models/indicateurs";
import { describe, it, expect, vi } from "vitest";

vi.mock("components/ToolTipLayout", () => ({
    ToolTipLayout: ({ title, content }: any) => (
        <div data-testid="tooltip">
            <div data-testid="tooltip-title">{title}</div>
            <div data-testid="tooltip-content">{content}</div>
        </div>
    )
}));

vi.mock("@mui/material", () => ({
    Box: ({ children }: any) => <div data-testid="box">{children}</div>
}));

describe("IssueA11yCell", () => {
    it("affiche le nombre d'issues arrondi correctement", () => {
        const row: any = {
            original: { nbIssueAccessibilite: "4.7", lettreIssueAccessibilite: "A" }
        };
        render(<IssueA11yCell row={row} />);
        const title = screen.getByTestId("tooltip-title");
        const content = screen.getByTestId("tooltip-content");

        expect(title.textContent).toBe("Nombre d’issue accessibilité sonar : 5");
        expect(content.textContent).toBe("A");
    });

    it("affiche NR si nbIssueAccessibilite est NR", () => {
        const row: any = {
            original: { nbIssueAccessibilite: "NR", lettreIssueAccessibilite: "B" }
        };
        render(<IssueA11yCell row={row} />);
        expect(screen.getByTestId("tooltip-title").textContent).toBe(
            "Nombre d’issue accessibilité sonar : NR"
        );
        expect(screen.getByTestId("tooltip-content").textContent).toBe("B");
    });

    it("affiche NR si nbIssueAccessibilite est undefined", () => {
        const row: any = {
            original: { nbIssueAccessibilite: undefined, lettreIssueAccessibilite: undefined }
        };
        render(<IssueA11yCell row={row} />);
        expect(screen.getByTestId("tooltip-title").textContent).toBe(
            "Nombre d’issue accessibilité sonar : NR"
        );
        expect(screen.getByTestId("tooltip-content").textContent).toBe("NR");
    });
});

describe("CellWithTooltip", () => {
    it("affiche correctement la valeur passée", () => {
        render(<CellWithTooltip value="Test" />);
        expect(screen.getByTestId("tooltip-title").textContent).toBe("Test");
        expect(screen.getByTestId("tooltip-content").textContent).toBe("Test");
    });

    it("affiche le fallback si value est undefined", () => {
        render(<CellWithTooltip value={undefined} />);
        expect(screen.getByTestId("tooltip-title").textContent).toBe("Aucune valeur");
        expect(screen.getByTestId("tooltip-content").textContent).toBe("Aucune valeur");
    });
});

describe("DeclarationCell", () => {
    it('affiche "Déclarée" avec la date en tooltip lorsque la déclaration existe', () => {
        const row = {
            original: {
                declaration: {
                    hasDeclaration: true,
                    dateDeclaration: "2024-01-10"
                }
            } as A11yIndicateur
        };

        render(<DeclarationCell row={row} />);

        expect(screen.getByTestId("tooltip-title").textContent).toBe("Date : 2024-01-10");
        expect(screen.getByTestId("tooltip-content").textContent).toBe("Déclarée");
    });

    it('affiche "Non déclarée" lorsque la déclaration n\'existe pas', () => {
        const row = {
            original: {
                declaration: {
                    hasDeclaration: false,
                    dateDeclaration: undefined
                }
            } as unknown as A11yIndicateur
        };

        render(<DeclarationCell row={row} />);

        expect(screen.getByTestId("tooltip-title").textContent).toBe("Date : NR");
        expect(screen.getByTestId("tooltip-content").textContent).toBe("Non déclarée");
    });
});

describe("AuditCell", () => {
    it("affiche le type d'audit avec la date en tooltip", () => {
        const row = {
            original: {
                audit: {
                    auditType: "RGAA",
                    score: "85",
                    dateAudit: "2023-12-01"
                }
            } as unknown as A11yIndicateur
        };

        render(<AuditCell row={row} />);

        expect(screen.getByTestId("tooltip-title").textContent).toBe("Date : 2023-12-01");
        expect(screen.getByTestId("tooltip-content").textContent).toBe("RGAA");
    });

    it("affiche NR si les données sont manquantes", () => {
        const row = {
            original: {
                audit: undefined
            } as unknown as A11yIndicateur
        };

        render(<AuditCell row={row} />);

        expect(screen.getByTestId("tooltip-title").textContent).toBe("Date : NR");
        expect(screen.getByTestId("tooltip-content").textContent).toBe("NR");
    });
});

describe("ScoreCell", () => {
    it("affiche le score correctement", () => {
        const row = {
            original: {
                audit: {
                    score: "85",
                    auditType: "RGAA",
                    dateAudit: "2023-12-01"
                }
            } as unknown as A11yIndicateur
        };

        render(<ScoreCell row={row} />);
        expect(screen.getByTestId("box").textContent).toBe("85");
    });

    it("affiche NR si le score est NR", () => {
        const row = {
            original: {
                audit: {
                    score: "NR",
                    auditType: "RGAA",
                    dateAudit: "2023-12-01"
                }
            } as unknown as A11yIndicateur
        };

        render(<ScoreCell row={row} />);
        expect(screen.getByTestId("box").textContent).toBe("NR");
    });

    it("affiche NR si le score est undefined", () => {
        const row = {
            original: {
                audit: {
                    score: undefined,
                    auditType: "RGAA",
                    dateAudit: "2023-12-01"
                }
            } as unknown as A11yIndicateur
        };

        render(<ScoreCell row={row} />);
        expect(screen.getByTestId("box").textContent).toBe("NR");
    });

    it("affiche NR si audit est undefined", () => {
        const row = {
            original: {
                audit: undefined
            } as unknown as A11yIndicateur
        };

        render(<ScoreCell row={row} />);
        expect(screen.getByTestId("box").textContent).toBe("NR");
    });
});
