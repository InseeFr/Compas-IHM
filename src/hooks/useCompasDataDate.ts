import { format, parse, parseISO } from "date-fns";
import { useEffect, useRef, useState } from "react";
import type { ActionTendance } from "store/tendance-context";
import { getValidDates } from "todos-api/client.gen";

export function useValidDates() {
    const [validDates, setValidDates] = useState<string[]>([]);
    const [validDatesSet, setValidDatesSet] = useState<Set<string>>(new Set());

    useEffect(() => {
        let cancelled = false;
        getValidDates().then(dates => {
            if (cancelled) return;

            const formatted = dates.map(d => format(parseISO(d), "dd/MM/yyyy"));
            const sorted = [...formatted].sort(
                (a, b) =>
                    parse(a, "dd/MM/yyyy", new Date()).getTime() -
                    parse(b, "dd/MM/yyyy", new Date()).getTime()
            );

            setValidDates(sorted);
            setValidDatesSet(new Set(sorted));
        });
        return () => {
            cancelled = true;
        };
    }, []);

    return { validDates, validDatesSet };
}

export function useInitTendanceDates(
    validDates: string[],
    dispatchTendance: React.Dispatch<ActionTendance>
) {
    const isInitialized = useRef(false);

    useEffect(() => {
        if (isInitialized.current || validDates.length === 0) return;

        // On veut la date principale = avant-dernière si elle existe,
        // sinon la seule date disponible.
        const dateFin =
            validDates.length >= 2
                ? validDates[validDates.length - 2]
                : validDates[validDates.length - 1];

        // La date secondaire = antépénultième si elle existe,
        // sinon on retombe sur dateFin (comportement "une seule date").
        const dateDebut =
            validDates.length >= 3
                ? validDates[validDates.length - 3]
                : dateFin;

        dispatchTendance({ type: "GREEN_DATE", payload: { dateDebut, dateFin } });
        isInitialized.current = true;
    }, [validDates, dispatchTendance]);
}