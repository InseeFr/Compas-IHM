import type { IPlanSite } from "models/site-map";
import DashboardIcon from "@mui/icons-material/Dashboard";
import BarChartIcon from "@mui/icons-material/BarChart";
import EditIcon from "@mui/icons-material/Edit";
import HomeIcon from "@mui/icons-material/Home";

export const PLAN_SITE: IPlanSite[] = [
    {
        section: "Accueil",
        path: "/",
        icon: <HomeIcon fontSize="small" aria-hidden={true} />
    },
    {
        section: "Dashboard",
        icon: <DashboardIcon fontSize="small" aria-hidden={true} />,
        pages: [
            { label: "Vue d'ensemble", path: "/dashboard/overview" },
            { label: "Synthèse", path: "/dashboard/synthese" },
            { label: "Accessibilité", path: "/dashboard/accessibilite" },
            { label: "Devops", path: "/dashboard/devops" },
            { label: "Écoconception", path: "/dashboard/greenit" },
            { label: "Maturité", path: "/dashboard/maturite" },
            { label: "Météo", path: "/dashboard/meteo" },
            { label: "Qualité", path: "/dashboard/qualite" },
            { label: "Sécurité", path: "/dashboard/securite" }
        ]
    },
    {
        section: "Indicateurs",
        icon: <BarChartIcon fontSize="small" aria-hidden={true} />,
        pages: [
            { label: "Indicateurs principaux", path: "/indicateur/mainIndicators" },
            { label: "Accessibilité", path: "/indicateur/accessibiliteTable" },
            { label: "Devops", path: "/indicateur/devopsTable" },
            { label: "Écoconception", path: "/indicateur/greenITTable" },
            { label: "Météo", path: "/indicateur/meteoTable" },
            { label: "Qualité", path: "/indicateur/qualiteTable" },
            { label: "Sécurité", path: "/indicateur/securiteTable" },
            { label: "Stratégie Cloud", path: "/indicateur/strategieCloudTable" }
        ]
    },
    {
        section: "Saisie",
        icon: <EditIcon fontSize="small" aria-hidden={true} />,
        pages: [
            { label: "Accessibilité", path: "/saisie/accessibilité" },
            { label: "Météo", path: "/saisie/meteo" },
            { label: "Stratégie Cloud", path: "/saisie/strategiecloud" }
        ]
    }
];
