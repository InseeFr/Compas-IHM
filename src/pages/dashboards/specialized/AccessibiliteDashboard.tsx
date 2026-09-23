import { Box, Grid, CircularProgress } from "@mui/material";
import { AccessibilityOutlined } from "@mui/icons-material";
import { ChartCard } from "pages/dashboards/overview/ChartCard";
import { SpecializedDashboardLayout } from "./SpecializedDashboardLayout";

import {
    AccessibiliteGaugeChart,
    AccessibiliteAuditedAppsChart
} from "../overview/Charts/AccessibiliteCharts";

import type { GlobalIndicator } from "models/indicateurs";
import type { IndicateursModuleA11Y, Module } from "todos-api/client.gen";
import { listerModulesA11y, getModules } from "todos-api/client.gen";
import { useQueryDashboard } from "hooks/useQueryDashboard";

const mapA11yModulesToGlobalIndicators = (
    modulesA11y: IndicateursModuleA11Y[],
    modules: Module[]
): GlobalIndicator[] => {
    const modulesByName = new Map(modules.map(m => [m.modName, m]));

    return modulesA11y.map(a11y => {
        const module = modulesByName.get(a11y.modName || "");
        return {
            applicationName: a11y.modName || a11y.applicationName || "NR",
            appNameLong: module?.appName,
            sndi: a11y.sndi || module?.sndi || "NR",
            domaine: a11y.domaineSndi || module?.domaineSndi || "NR",
            domaineFonc: module?.domaineFonctionnel || "NR",
            isModule: true,
            // A11y fields
            lettreA11y: a11y.notation,
            scoreAuditA11y: a11y.scoreAudit,
            typeAuditA11yId: a11y.typeAuditId,
            typeAuditA11yLibelle: a11y.typeAuditLibelle,
            declarationA11y: a11y.isDeclaration,
            dateDeclarationA11y: a11y.dateDeclaration,
            // Default values for other fields to maintain compatibility
            lettreCouvertureTestUnitaire: "NR",
            lettreFiabilite: "NR",
            lettreDetteTechnique: "NR",
            lettreGlobaleSecurite: "NR",
            pourcentageCouvertureTestUniaire: "NR",
            nbLigneCode: "NR",
            nbLigneCodeTotal: "NR",
            nbLigneCodeNonTeste: "NR",
            nbCveCritical: "NR",
            nbCveHigh: "NR",
            nbCveLow: "NR",
            nbCveMedium: "NR",
            lettreCve: "NR",
            delaiVmNonMiseAjour: "NR",
            nbVmNonMaj: "NR",
            grade: a11y.notation || "NR",
            // Devops
            lettreContributorCount: "NR",
            lettreDeploymentCount: "NR",
            lettreDistanceCount: "NR",
            distanceCount: "NR",
            nbDeploymentCount: "NR",
            nbContributorCount: "NR",
            // Meteo
            meteo: undefined,
            meteoCommentaire: "NR",
            dateMeteoCommentaire: "NR",
            // Green IT
            conso: "NR",
            consoNormalized: "NR",
            impactNormalized: "NR",
            gaspillage: "NR",
            lettreGreen: "NR",
            // Cloud
            maturite: "NR",
            scoreBenefice: "NR",
            scoreComplexite: "NR",
            scoreOrga: "NR",
            scoreTechnique: "NR",
            progressionDeploy: "NR",
            progressionArchi: "NR",
            progressionTechnos: "NR",
            progressionCloud: "NR",
            progressionDevops: "NR",
            progressionMateqip: "NR",
            // Quality
            lettreQualiteGenerale: "NR",
            detteTechnique: "NR"
        };
    });
};

const AccessibiliteDashboard = () => {
    const fetchData = async () => {
        try {
            const [modulesA11y, modules] = await Promise.all([
                listerModulesA11y(),
                getModules()
            ]);

            return mapA11yModulesToGlobalIndicators(modulesA11y, modules);
        } catch (error) {
            console.error("Erreur chargement données accessibilité:", error);
            return [];
        }
    };

    const { data, isLoading, filteredData } = useQueryDashboard({
        queryKey: ["A11yDashboard"],
        fetchData: fetchData
    });

    if (isLoading) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
                <CircularProgress color="primary" />
            </Box>
        );
    }

    return (
        <SpecializedDashboardLayout
            title="Accessibilité"
            subtitle="Indicateurs d'accessibilité et conformité"
            icon={<AccessibilityOutlined fontSize="large" />}
            data={data}
        >
            <Box display="flex" flexDirection="column" gap={4}>
                <Grid container spacing={3} alignItems="flex-start">
                    {/* Gauge couverture */}
                    <Grid size={{ xs: 12, md: 4 }}>
                        <ChartCard>
                            <AccessibiliteGaugeChart data={filteredData} />
                        </ChartCard>
                    </Grid>

                    {/* Détail apps auditées */}
                    <Grid size={{ xs: 12, md: 8 }}>
                        <ChartCard>
                            <AccessibiliteAuditedAppsChart data={filteredData} />
                        </ChartCard>
                    </Grid>
                </Grid>
            </Box>
        </SpecializedDashboardLayout>
    );
};

export default AccessibiliteDashboard;
