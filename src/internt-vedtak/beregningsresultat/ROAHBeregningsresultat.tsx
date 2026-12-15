import { formaterNorskDato, formaterPeriode } from '../../felles/datoFormat';
import { kronerMedTusenSkilleEllerStrek } from '../../felles/tekstutils';
import { NonBreakingDiv } from '../felles';
import {
    BeregningsgrunnlagPrivatBilROAH,
    BeregningsresultatROAH,
} from '../typer/beregningsresultat';

const reiseformålTilTekst = {
    OPPSTART: 'Oppstart',
    AVSLUTNING: 'Avslutning',
    HJEMREISE: 'Hjemreise',
};

const transportmiddelTilTekst = {
    OFFENTLIG_TRANSPORT: 'Offentlig transport',
    PRIVAT_BIL: 'Privat bil',
};

export const ROAHBeregningsresultat: React.FC<{
    beregningsresultat: BeregningsresultatROAH;
}> = ({ beregningsresultat }) => (
    <NonBreakingDiv>
        {beregningsresultat.perioder.length === 0 ? (
            <p>Ingen reiser å vise</p>
        ) : (
            beregningsresultat.perioder.map((periode) => (
                <div
                    key={`${periode.fom}-${periode.tom}-${periode.adresseOriginaltBosted}-${periode.adresseMidlertidigBosted}-${periode.reiser[0]?.reiseId ?? ''}`}
                >
                    <h3>Beregningsresultat for reiser i perioden {formaterPeriode(periode)}</h3>
                    <p>Opprinnelig adresse: {periode.adresseOriginaltBosted || '-'}</p>
                    <p>Midlertidig adresse: {periode.adresseMidlertidigBosted || '-'}</p>
                    <table style={{ fontSize: '90%' }}>
                        <thead>
                            <tr>
                                <th>Periode</th>
                                <th>Reiseformål</th>
                                <th>Reisemåte</th>
                                <th>Sats</th>
                                <th>Total reiseavstand</th>
                                <th>Ekstrakostnader</th>
                                <th>Stønadsbeløp</th>
                                <th>Kommentar</th>
                            </tr>
                        </thead>
                        <tbody>
                            {periode.reiser.map(({ reiseId, grunnlag, beløp }) => {
                                const bil =
                                    grunnlag.transportmiddel === 'PRIVAT_BIL'
                                        ? grunnlag
                                        : undefined;

                                return (
                                    <tr
                                        key={`${reiseId}-${grunnlag.fom}-${grunnlag.tom}-${grunnlag.transportmiddel}`}
                                    >
                                        <td>
                                            {grunnlag.typeReiseformål === 'HJEMREISE'
                                                ? formaterPeriode(grunnlag)
                                                : formaterNorskDato(grunnlag.fom)}
                                        </td>
                                        <td>{reiseformålTilTekst[grunnlag.typeReiseformål]}</td>
                                        <td>{transportmiddelTilTekst[grunnlag.transportmiddel]}</td>
                                        <td>{bil ? `${formatSats(bil.sats)} kr/km` : '-'}</td>
                                        <td>
                                            {bil ? `${formatTall(bil.totalReiseavstand)} km` : '-'}
                                        </td>
                                        <td>
                                            <Ekstrakostnader kostnader={bil?.ekstrakostnader} />
                                        </td>
                                        <td>{kronerMedTusenSkilleEllerStrek(beløp)}</td>
                                        <td style={{ whiteSpace: 'pre-wrap' }}>
                                            {grunnlag.begrunnelse?.trim() || '-'}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            ))
        )}
    </NonBreakingDiv>
);

const formatTall = (verdi: number): string =>
    Number(verdi).toLocaleString('no-NO', {
        ...(Number.isInteger(verdi) ? {} : { minimumFractionDigits: 2 }),
    });

const formatSats = (sats: number): string => formatTall(sats);

const Ekstrakostnader: React.FC<{
    kostnader: BeregningsgrunnlagPrivatBilROAH['ekstrakostnader'] | undefined;
}> = ({ kostnader }) => {
    const linjer = [
        { navn: 'Bompenger', beløp: kostnader?.bompenger },
        { navn: 'Fergekostnad', beløp: kostnader?.fergekostnad },
        { navn: 'Parkering', beløp: kostnader?.parkering },
        { navn: 'Piggdekkavgift', beløp: kostnader?.piggdekkavgift },
    ].filter(({ beløp }) => beløp != null);

    return linjer.length ? (
        <>
            {linjer.map(({ navn, beløp }) => (
                <div key={navn}>
                    {navn}: {kronerMedTusenSkilleEllerStrek(beløp)}
                </div>
            ))}
        </>
    ) : (
        '-'
    );
};
