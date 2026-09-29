import { createFileRoute } from "@tanstack/react-router";
import PlanDuSite from "components/PlanSite";

export const Route = createFileRoute("/plan-du-site")({
    component: PlanDuSite
});
