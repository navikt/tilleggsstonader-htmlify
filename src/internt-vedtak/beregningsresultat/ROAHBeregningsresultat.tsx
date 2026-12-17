import { formaterNorskDato } from '../../felles/datoFormat';
import { kronerMedTusenSkilleEllerStrek, tallMedTusenSkille } from '../../felles/tekstutils';
import { NonBreakingDiv } from '../felles';
import {
    BeregningsgrunnlagPrivatBilROAH,
    BeregningsresultatPeriodeMidlertidigBosted,
    BeregningsresultatReiseROAH,
    BeregningsresultatROAH,
} from '../typer/beregningsresultat';
import { typeReiseformålTilTekst } from '../typer/vilkår';

const celle: React.CSSProperties = {
    border: '1px solid black',
    padding: '5px',
    boxSizing: 'border-box',
    whiteSpace: 'pre-line',
    overflowWrap: 'anywhere',
};
const datocelle: React.CSSProperties = { ...celle, width: '1%', whiteSpace: 'pre' };
const beløpscelle: React.CSSProperties = {
    ...celle,
    textAlign: 'right',
    whiteSpace: 'nowrap',
    fontVariantNumeric: 'tabular-nums',
};
const detaljcelle: React.CSSProperties = {
    border: 'none',
    padding: 0,
    textAlign: 'left',
    whiteSpace: 'nowrap',
};
const detaljverdi: React.CSSProperties = {
    ...detaljcelle,
    paddingLeft: 8,
    textAlign: 'right',
    fontVariantNumeric: 'tabular-nums',
};
const skillelinje: React.CSSProperties = { borderTop: '1px solid #949494', fontStyle: 'italic' };

const PrivatBilReisedetaljerRad: React.FC<{ navn: string; verdi: string; medSkillelinje?: boolean }> = ({
    navn,
    verdi,
    medSkillelinje,
}) => (
    <tr>
        <td style={{ ...detaljcelle, ...(medSkillelinje && skillelinje) }}>{navn}</td>
        <td style={{ ...detaljverdi, ...(medSkillelinje && skillelinje) }}>{verdi}</td>
    </tr>
);

const PrivatBilReisedetaljer: React.FC<{ grunnlag: BeregningsgrunnlagPrivatBilROAH }> = ({ grunnlag }) => {
    const { sats, totalReiseavstand, ekstrakostnader, kjøreutgift } = grunnlag;
    const kostnader = [
        { navn: 'Bom', beløp: ekstrakostnader?.bompenger },
        { navn: 'Ferge', beløp: ekstrakostnader?.fergekostnad },
        { navn: 'Parkering', beløp: ekstrakostnader?.parkering },
        { navn: 'Piggdekk', beløp: ekstrakostnader?.piggdekkavgift },
    ].filter(({ beløp }) => (beløp ?? 0) > 0);

    return (
        <table
            role="presentation"
            style={{
                width: '100%',
                border: 'none',
                borderCollapse: 'collapse',
                fontSize: 'inherit',
            }}
        >
            <tbody>
                <PrivatBilReisedetaljerRad
                    navn="Total reiseavstand"
                    verdi={`${tallMedTusenSkille(totalReiseavstand)} km`}
                />
                <PrivatBilReisedetaljerRad
                    navn="Kilometersats"
                    verdi={`${kronerMedTusenSkilleEllerStrek(sats)}/km`}
                />
                <PrivatBilReisedetaljerRad
                    navn="Kjøreutgift"
                    verdi={kronerMedTusenSkilleEllerStrek(kjøreutgift)}
                    medSkillelinje
                />
                <tr aria-hidden="true">
                    <td colSpan={2} style={{ ...detaljcelle, height: '0.75em' }} />
                </tr>
                {kostnader.map(({ navn, beløp }) => (
                    <PrivatBilReisedetaljerRad
                        key={navn}
                        navn={navn}
                        verdi={kronerMedTusenSkilleEllerStrek(beløp)}
                    />
                ))}
                <PrivatBilReisedetaljerRad
                    navn="Sum ekstrakostnader"
                    verdi={kostnader.length ? kronerMedTusenSkilleEllerStrek(ekstrakostnader.totalsum) : '-'}
                    medSkillelinje
                />
            </tbody>
        </table>
    );
};

const Reiserad: React.FC<{ reise: BeregningsresultatReiseROAH }> = ({ reise }) => {
    const { grunnlag, beløp } = reise;
    const { fom, tom, typeReiseformål } = grunnlag;
    const dato =
        typeReiseformål === 'HJEMREISE'
            ? `${formaterNorskDato(fom)} -\n${formaterNorskDato(tom)}`
            : formaterNorskDato(fom);

    return (
        <tr style={{ breakInside: 'avoid', pageBreakInside: 'avoid' }}>
            <td style={celle}>{typeReiseformålTilTekst[typeReiseformål]}</td>
            <td style={datocelle}>{dato}</td>
            <td style={celle}>
                {grunnlag.transportmiddel === 'PRIVAT_BIL' ? 'Privat bil' : 'Offentlig transport'}
            </td>
            <td style={celle}>
                {grunnlag.transportmiddel === 'PRIVAT_BIL' ? (
                    <PrivatBilReisedetaljer grunnlag={grunnlag} />
                ) : (
                    kronerMedTusenSkilleEllerStrek(grunnlag.utgifter)
                )}
            </td>
            <td style={beløpscelle}>{kronerMedTusenSkilleEllerStrek(beløp)}</td>
        </tr>
    );
};

const Reisetabell: React.FC<{
    periode: BeregningsresultatPeriodeMidlertidigBosted;
}> = ({ periode }) => {
    const reiser = periode.reiser.toSorted(
        ({ grunnlag: grunnlagA }, { grunnlag: grunnlagB }) =>
            grunnlagA.fom.localeCompare(grunnlagB.fom) ||
            grunnlagA.tom.localeCompare(grunnlagB.tom) ||
            grunnlagA.typeReiseformål.localeCompare(grunnlagB.typeReiseformål)
    );

    return (
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '100%' }}>
            <caption
                style={{
                    textAlign: 'left',
                    paddingBottom: 8,
                    breakAfter: 'avoid',
                    pageBreakAfter: 'avoid',
                }}
            >
                Reiser mellom {periode.adresseOriginaltBosted || '-'} og{' '}
                {periode.adresseMidlertidigBosted || '-'}
            </caption>
            <thead style={{ backgroundColor: '#ECEDEF' }}>
                <tr>
                    <th scope="col" style={celle}>
                        Reiseformål
                    </th>
                    <th scope="col" style={datocelle}>
                        Dato
                    </th>
                    <th scope="col" style={celle}>
                        Reisemåte
                    </th>
                    <th scope="col" style={celle}>
                        Reisedetaljer
                    </th>
                    <th scope="col" style={{ ...celle, textAlign: 'right' }}>
                        Stønadsbeløp
                    </th>
                </tr>
            </thead>
            <tbody>
                {reiser.map((reise) => (
                    <Reiserad key={reise.reiseId} reise={reise} />
                ))}
            </tbody>
        </table>
    );
};

export const ROAHBeregningsresultat: React.FC<{
    beregningsresultat: BeregningsresultatROAH;
}> = ({ beregningsresultat }) => (
    <NonBreakingDiv>
        {beregningsresultat.perioder.length === 0 ? (
            <p>Ingen reiser å vise</p>
        ) : (
            beregningsresultat.perioder.map((periode, indeks) => (
                <div
                    key={`${periode.fom}-${periode.tom}-${periode.adresseOriginaltBosted}`}
                    style={indeks > 0 ? { marginTop: 24 } : undefined}
                >
                    <Reisetabell periode={periode} />
                </div>
            ))
        )}
    </NonBreakingDiv>
);
