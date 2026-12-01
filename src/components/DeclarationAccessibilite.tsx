import { Box, Container, Link, Typography } from "@mui/material";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import "styles/declaration-accessibilite.css";

interface ExternalLinkProps {
    readonly href: string;
    readonly children: string;
}

function ExternalLink({ href, children }: ExternalLinkProps) {
    return (
        <Link href={href} target="_blank" rel="noopener noreferrer" className="declaration-a11y-link">
            {children}
            <span className="declaration-a11y-sr-only"> (nouvelle fenêtre)</span>
            <OpenInNewIcon className="declaration-a11y-link-icon" aria-hidden="true" />
        </Link>
    );
}

interface IDeclarationAccessibilite {
    readonly appName: string;
    readonly contactEmail: string;
    readonly conformite: string;
}

export default function DeclarationAccessibilite({
    appName,
    contactEmail,
    conformite
}: Readonly<IDeclarationAccessibilite>) {
    return (
        <Container maxWidth="md" className="declaration-a11y" component="article">
            <Typography variant="h4" component="h1" className="declaration-a11y-title">
                Déclaration d’accessibilité
            </Typography>
            <br />
            <Typography component="p" className="declaration-a11y-paragraph">
                L’Insee s’engage à rendre ses services numériques accessibles conformément à l’article 47
                de la loi n° 2005-102 du 11 février 2005.
            </Typography>
            <br />
            <Typography component="p" className="declaration-a11y-paragraph">
                Cette déclaration d’accessibilité s’applique à l’application <strong>{appName}</strong>.
            </Typography>
            <br />
            <Typography variant="h5" component="h2" className="declaration-a11y-subtitle">
                État de conformité
            </Typography>

            <Box className="declaration-a11y-conformite">
                <Typography component="p">
                    L’application <strong>{appName}</strong> est <strong>{conformite}</strong> avec le
                    référentiel général d’amélioration de l’accessibilité (RGAA). Elle n’a pas encore
                    fait l’objet d’un audit formel de conformité.
                </Typography>
            </Box>
            <br />
            <Typography variant="h5" component="h2" className="declaration-a11y-subtitle">
                Technologies utilisées
            </Typography>

            <Box component="ul" className="declaration-a11y-list">
                <li>HTML5 / CSS</li>
                <li>JavaScript / TypeScript (React, Material UI)</li>
            </Box>
            <br />
            <Typography variant="h5" component="h2" className="declaration-a11y-subtitle">
                Retour d’information et contact
            </Typography>
            <br />
            <Typography component="p" className="declaration-a11y-paragraph">
                Si vous n’arrivez pas à accéder à un contenu ou à un service, vous pouvez contacter
                l’équipe de développement pour être orienté vers une alternative accessible :
            </Typography>
            <br />
            <Typography component="p" className="declaration-a11y-paragraph">
                Courriel :{" "}
                <Link href={`mailto:${contactEmail}`} className="declaration-a11y-link">
                    {contactEmail}
                </Link>
            </Typography>
            <br />
            <Typography variant="h5" component="h2" className="declaration-a11y-subtitle">
                Voies de recours
            </Typography>
            <br />
            <Typography component="p" className="declaration-a11y-paragraph">
                Si vous constatez un défaut d’accessibilité vous empêchant d’accéder à un contenu ou une
                fonctionnalité, que vous nous l’avez signalé et que vous n’avez pas réussi à obtenir de
                réponse satisfaisante, vous pouvez :
            </Typography>
            <br />
            <Box component="ul" className="declaration-a11y-list">
                <li>
                    Écrire un message au{" "}
                    <ExternalLink href="https://formulaire.defenseurdesdroits.fr/">
                        Défenseur des droits
                    </ExternalLink>
                </li>
                <li>
                    Contacter le{" "}
                    <ExternalLink href="https://www.defenseurdesdroits.fr/carte-des-delegues">
                        délégué du Défenseur des droits dans votre région
                    </ExternalLink>
                </li>
                <li>
                    Envoyer un courrier par la poste (gratuit, ne pas affranchir) :
                    <br />
                    <Box component="address" className="declaration-a11y-address">
                        Défenseur des droits
                        <br />
                        Libre réponse 71120
                        <br />
                        75342 Paris CEDEX 07
                    </Box>
                </li>
            </Box>
        </Container>
    );
}
