import { format, parse, parseISO } from "date-fns";
import { useEffect, useRef, useState } from "react";
import type { ActionTendance } from "store/tendance-context";
import { getValidDates } from "todos-api/client.gen";

export function useValidDates() {
    const [validDates, setValidDates] = useState<string[]>([]);
    const [validDatesSet, setValidDatesSet] = useState<Set<string>>(new Set());

    useEffect(() => {
        let cancelled = false;
        void getValidDates().then(dates => {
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

        const dateFin: string | undefined =
            validDates.length >= 2 ? validDates.at(-1) : validDates.at(0);

        const dateDebut: string | undefined =
            validDates.length >= 2 ? validDates.at(-2) : validDates.at(0);

        if (!dateDebut || !dateFin) return;

        dispatchTendance({ type: "GREEN_DATE", payload: { dateDebut, dateFin } });
        isInitialized.current = true;
    }, [validDates, dispatchTendance]);
}
