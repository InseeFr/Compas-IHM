import {
    Box,
    Checkbox,
    Chip,
    FormControlLabel,
    FormLabel,
    ListItemText,
    MenuItem,
    Radio,
    RadioGroup,
    Select,
    TextField
} from "@mui/material";
import type { ControllerFieldState, ControllerRenderProps, UseFormStateReturn } from "react-hook-form";
import ThumbDownAlt from "@mui/icons-material/ThumbDownAlt";
import ThumbUpAlt from "@mui/icons-material/ThumbUpAlt";
import type { Module } from "todos-api/client.gen";
import type { A11yFormValues } from "./a11yFormValues";

type Field<T extends keyof A11yFormValues> = {
    field: ControllerRenderProps<A11yFormValues, T>;
    fieldState: ControllerFieldState;
    formState: UseFormStateReturn<A11yFormValues>;
};

type RenderModuleSelectionsProps = Readonly<Field<"idsModule">> & {
    modules: Module[];
};

const toLocalDateString = (value?: string | Date): string => {
    if (!value) return "";
    if (value instanceof Date) {
        return value.toLocaleDateString("fr-CA");
    }
    return value.split("T")[0];
};

export function RenderModuleSelections({ field, fieldState, modules }: RenderModuleSelectionsProps) {
    const selected = field.value ?? [];

    return (
        <Select<number[]>
            multiple
            labelId={"Modules"}
            id={"selected-modules"}
            value={selected}
            error={!!fieldState.error}
            onChange={e => field.onChange(e.target.value as number[])}
            renderValue={value => (
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                    {value.map(id => {
                        const mod = modules.find(m => m.id === id);
                        return <Chip key={id} label={mod?.modName ?? id} />;
                    })}
                </Box>
            )}
            MenuProps={{
                PaperProps: {
                    style: {
                        maxHeight: 48 * 4.5 + 8,
                        width: 250
                    }
                }
            }}
        >
            {modules.map(mod => (
                <MenuItem key={mod.id} value={mod.id}>
                    <Checkbox checked={selected.includes(mod.id!)} />
                    <ListItemText primary={mod.modName} />
                </MenuItem>
            ))}
        </Select>
    );
}

export function RenderDeclaration({ field }: Readonly<Field<"isDeclaration">>) {
    return (
        <RadioGroup
            row
            value={field.value ? "true" : "false"}
            onChange={e => field.onChange(e.target.value === "true")}
        >
            <FormControlLabel
                value="true"
                control={<Radio checkedIcon={<ThumbUpAlt />} />}
                label="Oui"
            />
            <FormControlLabel
                value="false"
                control={<Radio checkedIcon={<ThumbDownAlt />} />}
                label="Non"
            />
        </RadioGroup>
    );
}

export function RenderDateDeclaration(field: Readonly<Field<"dateDeclaration">>) {
    return (
        <TextField
            type="date"
            slotProps={{
                htmlInput: { "aria-label": "date de déclaration" },
                inputLabel: { shrink: true }
            }}
            value={toLocalDateString(field.field.value)}
            onChange={field.field.onChange}
            error={!!field.fieldState.error}
        />
    );
}

const AdresseTextField = ({
    value,
    onChange,
    "aria-label": ariaLabel
}: {
    value?: string | null;
    onChange: (value: string | null) => void;
    "aria-label": string;
}) => {
    return (
        <TextField
            type="text"
            slotProps={{
                htmlInput: { "aria-label": ariaLabel },
                inputLabel: { shrink: true }
            }}
            value={value ?? ""}
            onChange={e => onChange(e.target.value === "" ? null : e.target.value)}
        />
    );
};

export function RenderAdresseDeclaration({ field }: Readonly<Field<"adresseDeclaration">>) {
    return (
        <AdresseTextField
            value={field.value}
            onChange={field.onChange}
            aria-label="Adresse de la déclaration"
        />
    );
}

export function RenderTypeAudit({ field }: Readonly<Field<"idIndicateurTypeAudit">>) {
    return (
        <>
            <FormLabel id="type-audit-label">Type d&apos;audit</FormLabel>
            <Select
                labelId="type-audit-label"
                value={field.value}
                onChange={e => field.onChange(e.target.value)}
            >
                <MenuItem value={510}>Aucun audit</MenuItem>
                <MenuItem value={511}>Audit partiel</MenuItem>
                <MenuItem value={512}>Audit complet</MenuItem>
                <MenuItem value={513}>Audit complet externe</MenuItem>
            </Select>
        </>
    );
}

export function RenderAdresseRapportAudit({ field }: Readonly<Field<"adresseRapportAudit">>) {
    return (
        <AdresseTextField
            value={field.value}
            onChange={field.onChange}
            aria-label="Adresse du rapport d'audit"
        />
    );
}

export function RenderScoreAudit(scoreField: Readonly<Field<"scoreAudit">>) {
    return (
        <TextField
            type="number"
            slotProps={{ htmlInput: { "aria-label": "Score Audit" } }}
            value={scoreField.field.value ?? ""}
            error={!!scoreField.fieldState.error}
            onChange={e => {
                const value = e.target.value;
                scoreField.field.onChange(value === "" ? undefined : Number(value));
            }}
        />
    );
}

export function RenderDateAudit(dateAudit: Readonly<Field<"dateAudit">>) {
    return (
        <TextField
            type="date"
            slotProps={{
                htmlInput: { "aria-label": "Date Audit" },
                inputLabel: { shrink: true }
            }}
            value={toLocalDateString(dateAudit.field.value)}
            onChange={dateAudit.field.onChange}
            error={!!dateAudit.fieldState.error}
        />
    );
}
