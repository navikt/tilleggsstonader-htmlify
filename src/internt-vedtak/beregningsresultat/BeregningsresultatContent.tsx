import { NonBreakingDiv } from '../felles';
import { DagligReiseBeregningsresultatTabell } from './dagligeReiser/DagligeReiserBeregningsresultatTabell';
import { ReiseTilSamlingBeregningsresultatTabell } from './reiseTilSamling/ReiseTilSamlingBeregningsresultatTabell';
import { ROAHBeregningsresultat } from './ROAHBeregningsresultat';
import { formaterPeriode } from '../../felles/datoFormat';
import { booleanTilJaNei, kronerMedTusenSkilleEllerStrek } from '../../felles/tekstutils';
import {
    Beregningsresultat,
    BeregningsresultatBoutgifter,
    BeregningsresultatFlytting,
    BeregningsresultatLæremidler,
    BeregningsresultatTilsynBarn,
} from '../typer/beregningsresultat';
import { faktiskMålgruppeTilTekst } from '../typer/målgruppeOgAktivitet';

export const BeregningsresultatContent: React.FC<{
    beregningsresultat?: Beregningsresultat;
}> = ({ beregningsresultat }) => {
    if (!beregningsresultat) {
        return null;
    }
    return (
        <NonBreakingDiv>
            <h2 style={{ marginBottom: '1rem' }}>Beregning</h2>
            {beregningsresultat.tilsynBarn && (
                <TilsynBarnBeregningsresultatTabell
                    beregningsresultatTilsynBarn={beregningsresultat.tilsynBarn}
                />
            )}
            {beregningsresultat.læremidler && (
                <LæremidlerBeregningsresultatTabell
                    beregningsresultatLæremidler={beregningsresultat.læremidler}
                />
            )}
            {beregningsresultat.boutgifter && (
                <BoutgifterBeregningsresultatTabell
                    beregningsresultatBoutgifter={beregningsresultat.boutgifter}
                />
            )}
            {beregningsresultat.dagligReise && (
                <DagligReiseBeregningsresultatTabell
                    beregningsresultat={beregningsresultat.dagligReise}
                />
            )}
            {beregningsresultat.reiseTilSamling && (
                <ReiseTilSamlingBeregningsresultatTabell
                    beregningsresultat={beregningsresultat.reiseTilSamling}
                />
            )}
            {beregningsresultat.reiseOppstartAvslutningHjemreise && (
                <ROAHBeregningsresultat
                    beregningsresultat={beregningsresultat.reiseOppstartAvslutningHjemreise}
                />
            )}
            {beregningsresultat.flytting && (
                <FlyttingBeregningsresultatTabell
                    beregningsresultat={beregningsresultat.flytting}
                />
            )}
        </NonBreakingDiv>
    );
};

const FlyttingBeregningsresultatTabell: React.FC<{
    beregningsresultat: BeregningsresultatFlytting;
}> = ({ beregningsresultat }) => (
    <table>
        <thead>
            <tr>
                <th>Periode</th>
                <th>Målgruppe</th>
                <th>Stønadsbeløp</th>
                <th>Beregningsgrunnlag</th>
            </tr>
        </thead>
        <tbody>
            {beregningsresultat.resultater.map((resultat, index) => (
                <tr key={index}>
                    <td>{formaterPeriode(resultat)}</td>
                    <td>{faktiskMålgruppeTilTekst[resultat.målgruppe]}</td>
                    <td>{kronerMedTusenSkilleEllerStrek(resultat.beløp)}</td>
                    <td style={{ fontSize: '75%' }}>
                        {resultat.grunnlag.type === 'FLYTTEBYRÅ' ? (
                            <>
                                {resultat.grunnlag.tilbud.map((tilbud, tilbudIndex) => (
                                    <div key={tilbudIndex}>
                                        Tilbud {tilbudIndex + 1}: {tilbud.navn},{' '}
                                        {kronerMedTusenSkilleEllerStrek(tilbud.pris)}
                                        {tilbud.erValgt ? ' (valgt)' : ''}
                                    </div>
                                ))}
                                <div>
                                    Utgifter dokumentert:{' '}
                                    {booleanTilJaNei(resultat.grunnlag.erUtgifterDokumentert)}
                                </div>
                            </>
                        ) : (
                            <>
                                <div>Avstand én vei: {resultat.grunnlag.avstandEnVei} km</div>
                                <div>
                                    Sats:{' '}
                                    {resultat.grunnlag.sats.toLocaleString('nb-NO', {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2,
                                    })}{' '}
                                    kr
                                </div>
                                <div>
                                    Sats bekreftet:{' '}
                                    {booleanTilJaNei(resultat.grunnlag.satsBekreftet)}
                                </div>
                                <div>
                                    Henger:{' '}
                                    {kronerMedTusenSkilleEllerStrek(resultat.grunnlag.henger)}
                                </div>
                                <div>
                                    Leiebil:{' '}
                                    {kronerMedTusenSkilleEllerStrek(resultat.grunnlag.leiebil)}
                                </div>
                                <div>
                                    Bompenger:{' '}
                                    {kronerMedTusenSkilleEllerStrek(resultat.grunnlag.bompenger)}
                                </div>
                                <div>
                                    Ferge: {kronerMedTusenSkilleEllerStrek(resultat.grunnlag.ferge)}
                                </div>
                                <div>
                                    Parkering:{' '}
                                    {kronerMedTusenSkilleEllerStrek(resultat.grunnlag.parkering)}
                                </div>
                                <div>
                                    Annet: {kronerMedTusenSkilleEllerStrek(resultat.grunnlag.annet)}
                                </div>
                                <div>
                                    Utgifter dokumentert:{' '}
                                    {booleanTilJaNei(resultat.grunnlag.erUtgifterDokumentert)}
                                </div>
                            </>
                        )}
                        <div>
                            Fra tidligere vedtak: {booleanTilJaNei(resultat.fraTidligereVedtak)}
                        </div>
                    </td>
                </tr>
            ))}
        </tbody>
    </table>
);

const TilsynBarnBeregningsresultatTabell: React.FC<{
    beregningsresultatTilsynBarn: BeregningsresultatTilsynBarn[];
}> = ({ beregningsresultatTilsynBarn }) => (
    <table>
        <thead>
            <tr>
                <th>Periode</th>
                <th>Antall barn</th>
                <th>Månedlige utgifter</th>
                <th>Dagsats</th>
                <th>Stønadsbeløp</th>
            </tr>
        </thead>
        <tbody>
            {beregningsresultatTilsynBarn.map((beregningsresultat, index) => (
                <tr key={index}>
                    <td>{beregningsresultat.grunnlag.måned}</td>
                    <td>{beregningsresultat.grunnlag.antallBarn}</td>
                    <td>{beregningsresultat.grunnlag.utgifterTotal}</td>
                    <td>{beregningsresultat.dagsats}</td>
                    <td>{beregningsresultat.månedsbeløp}</td>
                </tr>
            ))}
        </tbody>
    </table>
);

const LæremidlerBeregningsresultatTabell: React.FC<{
    beregningsresultatLæremidler: BeregningsresultatLæremidler[];
}> = ({ beregningsresultatLæremidler }) => (
    <table>
        <thead>
            <tr>
                <th>Periode</th>
                <th>Ant. månder</th>
                <th>Månedsbeløp</th>
                <th>Stønadsbeløp</th>
                <th>Utbetalingsdato</th>
                <th>Ekstrainformasjon</th>
            </tr>
        </thead>
        <tbody>
            {beregningsresultatLæremidler.map((beregningsresultat, index) => (
                <tr key={index}>
                    <td>{formaterPeriode(beregningsresultat)}</td>
                    <td>{beregningsresultat.antallMåneder}</td>
                    <td>{beregningsresultat.stønadsbeløpPerMåned}</td>
                    <td>{beregningsresultat.stønadsbeløpForPeriode}</td>
                    <td>{beregningsresultat.utbetalingsdato}</td>
                    <td style={{ fontSize: '75%' }}>
                        <div>Studienivå: {beregningsresultat.studienivå}</div>
                        <div>Studieprosent: {beregningsresultat.studieprosent}</div>
                        <div>Aktivitet: {beregningsresultat.aktivitet}</div>
                        <div>Faktisk målgruppe: {beregningsresultat.målgruppe}</div>
                        <div>
                            Del av tidligere utbetaling:{' '}
                            {booleanTilJaNei(beregningsresultat.delAvTidligereUtbetaling)}
                        </div>
                    </td>
                </tr>
            ))}
        </tbody>
    </table>
);

const BoutgifterBeregningsresultatTabell: React.FC<{
    beregningsresultatBoutgifter: BeregningsresultatBoutgifter[];
}> = ({ beregningsresultatBoutgifter }) => (
    <table>
        <thead>
            <tr>
                <th>Periode</th>
                <th>Sum utgifter</th>
                <th>Stønadsbeløp</th>
                <th>Ekstrainformasjon</th>
            </tr>
        </thead>
        <tbody>
            {beregningsresultatBoutgifter.map((beregningsresultat, index) => (
                <tr key={index}>
                    <td>{formaterPeriode(beregningsresultat)}</td>
                    <td>{beregningsresultat.sumUtgifter}</td>
                    <td>{beregningsresultat.stønadsbeløp}</td>
                    <td style={{ fontSize: '75%' }}>
                        <div>
                            Del av tidligere utbetaling:{' '}
                            {booleanTilJaNei(beregningsresultat.delAvTidligereUtbetaling)}
                        </div>
                        <div>
                            Makssats bekreftet:{' '}
                            {booleanTilJaNei(beregningsresultat.makssatsBekreftet)}
                        </div>
                        <div>
                            {' '}
                            Får dekt faktiske utgifter:{' '}
                            {booleanTilJaNei(beregningsresultat.skalFåDekketFaktiskeUtgifter)}
                        </div>
                        <div>
                            Inneholder utgifter overnatting:{' '}
                            {booleanTilJaNei(beregningsresultat.inneholderUtgifterOvernatting)}
                        </div>
                        <div>Aktivitet: {beregningsresultat.aktivitet}</div>
                        <div>Faktisk målgruppe: {beregningsresultat.målgruppe}</div>
                    </td>
                </tr>
            ))}
        </tbody>
    </table>
);
