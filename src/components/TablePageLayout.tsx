import {
    MaterialReactTable,
    type MRT_ColumnDef,
    type MRT_Row,
    type MRT_RowData,
    type MRT_TableInstance,
    type MRT_VisibilityState
} from "material-react-table";
import { MRT_Localization_FR } from "material-react-table/locales/fr";
import { useMemo, useState, type JSX, type ReactNode } from "react";
import type { Pagination } from "../models/table-model";
import { Paper, Stack } from "@mui/material";
import "styles/tablePageLayout.css";
import Ariane from "./Ariane";
import RefreshButton from "./RefreshButton";

interface TablePageLayoutProps<T extends MRT_RowData> {
    titleTable: string;
    columns: MRT_ColumnDef<T>[];
    data: T[];
    fetch: () => Promise<unknown>;
    isLoading: boolean;
    paginationConfig: Pagination;
    reactKey?: string;
    rowId?: (originalRow: T, index?: number, parentRow?: MRT_Row<T>) => string;
    subRow?: (originalRow: T, index: number) => T[] | undefined;
    renderTopCustom: (props: { table: MRT_TableInstance<T> }) => React.ReactNode;
    filters: ReactNode;
    enableHiding?: boolean;
    columnVisibility?: Record<string, boolean>;
    onColumnVisibilityChange?: (
        updater: MRT_VisibilityState | ((old: MRT_VisibilityState) => MRT_VisibilityState)
    ) => void;
    // prédicat appliqué aux lignes de 1er niveau ; si absent, aucun filtrage manuel
    filterPredicate?: (row: T, search: string) => boolean;
}

export default function TablePageLayout<T extends MRT_RowData>(
    props: Readonly<TablePageLayoutProps<T>>
): JSX.Element {
    const [globalFilter, setGlobalFilter] = useState("");

    const displayedData = useMemo(() => {
        if (!props.filterPredicate || !globalFilter?.trim()) return props.data;
        return props.data.filter(row => props.filterPredicate!(row, globalFilter));
    }, [props.data, props.filterPredicate, globalFilter]);

    return (
        <Paper className="table-page-layout">
            <Ariane items={[{ nav: props.titleTable, link: "" }]} />
            <MaterialReactTable
                key={props.reactKey}
                data={displayedData}
                columns={props.columns}
                enableFullScreenToggle={false}
                enableExpanding={true}
                enableColumnFilters={true}
                enableColumnActions={false}
                enableGlobalFilter={true}
                enableDensityToggle={false}
                enableHiding={props.enableHiding ?? false}
                onColumnVisibilityChange={props.onColumnVisibilityChange}
                manualFiltering={!!props.filterPredicate}
                onGlobalFilterChange={(value: string | undefined) => setGlobalFilter(value ?? "")}
                muiTableProps={{
                    "aria-label": props.titleTable
                }}
                state={{
                    isLoading: props.isLoading,
                    columnVisibility: props.columnVisibility ?? {},
                    globalFilter
                }}
                initialState={{
                    pagination: props.paginationConfig.pagination,
                    showGlobalFilter: true,
                    columnVisibility: props.columnVisibility ?? {}
                }}
                getRowId={props.rowId}
                getSubRows={props.subRow}
                renderTopToolbarCustomActions={({ table }) => (
                    <Stack
                        direction="row"
                        flexWrap="wrap"
                        justifyContent="space-between"
                        alignItems="flex-start"
                        width={"100%"}
                        gap={2}
                        sx={{
                            padding: "0 16px"
                        }}
                    >
                        <Stack direction="row" gap={4}>
                            {props.filters}
                        </Stack>
                        <Stack direction={"row"} gap={10}>
                            {props.renderTopCustom({ table })}
                            <RefreshButton refetch={props.fetch} disabled={props.isLoading} />
                        </Stack>
                    </Stack>
                )}
                localization={MRT_Localization_FR}
                muiSearchTextFieldProps={{
                    type: "search",
                    label: "Rechercher",
                    InputLabelProps: { htmlFor: "recherche-global" },
                    inputProps: { id: "recherche-global" }
                }}
                displayColumnDefOptions={{
                    "mrt-row-expand": {
                        muiTableHeadCellProps: {
                            scope: "col"
                        }
                    }
                }}
                muiExpandButtonProps={({ row }) => ({
                    "aria-label": row.getIsExpanded() ? "Réduire la ligne" : "Développer la ligne",
                    "aria-expanded": row.getIsExpanded(),
                    "aria-controls": `expand-${row.id}`
                })}
            />
        </Paper>
    );
}
