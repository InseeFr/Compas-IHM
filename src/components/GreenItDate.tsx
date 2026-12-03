import { Typography, Skeleton } from "@mui/material";

interface DataUpdateDateProps {
    label?: string;
    lastDate?: string;
    penultimateDate?: string;
}

const parseDate = (dateStr: string) => {
    const [day, month, year] = dateStr.split("/").map(Number);
    return new Date(year, month - 1, day);
};

const formatMonthYear = (dateStr: string) =>
    parseDate(dateStr).toLocaleDateString("fr-FR", {
        month: "long",
        year: "numeric"
    });

export const GreenItDate = ({
    label = "Données de",
    lastDate,
    penultimateDate
}: DataUpdateDateProps) => {
    if (!lastDate || !penultimateDate) {
        return <Skeleton width={150} height={24} />;
    }

    const sameMonth =
        parseDate(lastDate).getMonth() === parseDate(penultimateDate).getMonth();

    return (
        <Typography variant="body2" color="text.primary" sx={{ whiteSpace: "nowrap" }}>
            {label} {formatMonthYear(lastDate)}
            {!sameMonth && ` (et de ${formatMonthYear(penultimateDate)})`}
        </Typography>
    );
};
