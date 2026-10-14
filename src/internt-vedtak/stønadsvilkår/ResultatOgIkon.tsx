import { tekstEllerFeil } from '../../felles/tekstutils';
import IkkeOppfylt from '../../ikoner/IkkeOppfylt';
import { IkkeVurdert } from '../../ikoner/IkkeVurdert';
import InfoIkon from '../../ikoner/InfoIkon';
import OppfyltIkon from '../../ikoner/OppfyltIkon';
import SlettetIkon from '../../ikoner/SlettetIkon';
import { Vilkårsresultat, resultatTilTekst } from '../typer/vilkår';

export const resultatIkon = (resultat: Vilkårsresultat, størrelse: number = 24) => {
    switch (resultat) {
        case Vilkårsresultat.OPPFYLT:
            return <OppfyltIkon heigth={størrelse} width={størrelse} />;
        case Vilkårsresultat.IKKE_OPPFYLT:
            return <IkkeOppfylt heigth={størrelse} width={størrelse} />;
        case Vilkårsresultat.SKAL_IKKE_VURDERES:
            return <InfoIkon heigth={størrelse} width={størrelse} />;
        case Vilkårsresultat.SLETTET:
            return <SlettetIkon heigth={størrelse} width={størrelse} />;
        default:
            return <IkkeVurdert heigth={størrelse} width={størrelse} />;
    }
};

export const ResultatOgIkon: React.FC<{ resultat: Vilkårsresultat; ikonStørrelse?: number }> = ({
    resultat,
    ikonStørrelse,
}) => (
    <span style={{ whiteSpace: 'nowrap' }}>
        <span style={{ verticalAlign: 'middle' }}>
            {tekstEllerFeil(resultatTilTekst, resultat)}
        </span>
        <span
            style={{
                display: 'inline-block',
                marginLeft: '0.25rem',
                verticalAlign: 'middle',
                lineHeight: 0,
            }}
        >
            {resultatIkon(resultat, ikonStørrelse)}
        </span>
    </span>
);
