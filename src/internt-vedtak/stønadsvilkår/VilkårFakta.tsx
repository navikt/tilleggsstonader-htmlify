import { formaterPeriode } from '../../felles/datoFormat';
import { kronerMedTusenSkilleEllerStrek, booleanTilJaNei } from '../../felles/tekstutils';
import {
    erFaktaDagligReiseOffentligTransport,
    erFaktaDagligReisePrivatBil,
    erFaktaFlyttebyrå,
    erFaktaFlyttingSelv,
    erFaktaFlyttingUbestemt,
    erFaktaLøpendeUtgifterEnBolig,
    erFaktaReiseTilSamlingDrosje,
    erFaktaReiseTilSamlingOffentligTransport,
    erFaktaReiseTilSamlingPrivatBil,
    FaktaROAHMidlertidigBosted,
    FaktaROAHOffentligTransport,
    FaktaROAHPrivatBil,
    FaktaDagligReiseOffentligTransport,
    FaktaDagligReisePrivatBil,
    FaktaFlyttebyrå,
    FaktaFlyttingSelv,
    FaktaFlyttingUbestemt,
    FaktaLøpendeUtgifterEnBolig,
    FaktaReiseTilSamlingDrosje,
    FaktaReiseTilSamlingOffentligTransport,
    FaktaReiseTilSamlingPrivatBil,
    NødvendigUtgiftReiseTilSamling,
    typeReiseformålTilTekst,
    VilkårFakta,
    VilkårFaktaType,
    vilkårFaktaTypeTilTeXt,
} from '../typer/vilkår';
import { svarVurderingTilTekst } from '../typer/vilkårperiode';

export const Fakta: React.FC<{ fakta: VilkårFakta }> = ({ fakta }) => {
    if (!fakta) return null;

    if (
        fakta.type === VilkårFaktaType.REISE_OPPSTART_AVSLUTNING_HJEMREISE_MIDLERTIDIG_BOSTED ||
        fakta.type === VilkårFaktaType.REISE_OPPSTART_AVSLUTNING_HJEMREISE_OFFENTLIG_TRANSPORT ||
        fakta.type === VilkårFaktaType.REISE_OPPSTART_AVSLUTNING_HJEMREISE_PRIVAT_BIL ||
        fakta.type === VilkårFaktaType.REISE_OPPSTART_AVSLUTNING_HJEMREISE_UBESTEMT
    ) {
        return <FaktaROAHOppsummering fakta={fakta} />;
    }

    if (erFaktaDagligReiseOffentligTransport(fakta)) {
        return <FaktaDagligReiseOffentligTransportOppsummering fakta={fakta} />;
    }

    if (erFaktaDagligReisePrivatBil(fakta)) {
        return <FaktaDagligReisePrivatBilOppsummering fakta={fakta} />;
    }

    if (erFaktaReiseTilSamlingOffentligTransport(fakta)) {
        return <FaktaReiseTilSamlingOffentligTransportOppsummering fakta={fakta} />;
    }

    if (erFaktaReiseTilSamlingPrivatBil(fakta)) {
        return <FaktaReiseTilSamlingPrivatBilOppsummering fakta={fakta} />;
    }

    if (erFaktaReiseTilSamlingDrosje(fakta)) {
        return <FaktaReiseTilSamlingDrosjeOppsummering fakta={fakta} />;
    }

    if (erFaktaFlyttebyrå(fakta)) {
        return <FaktaFlyttebyråOppsummering fakta={fakta} />;
    }

    if (erFaktaFlyttingSelv(fakta)) {
        return <FaktaFlyttingSelvOppsummering fakta={fakta} />;
    }

    if (erFaktaFlyttingUbestemt(fakta)) {
        return <FaktaFlyttingUbestemtOppsummering fakta={fakta} />;
    }

    if (erFaktaLøpendeUtgifterEnBolig(fakta)) {
        return <FaktaLøpendeUtgifterEnBoligOppsummering fakta={fakta} />;
    }

    return null;
};

type FaktaROAH =
    | FaktaROAHMidlertidigBosted
    | FaktaROAHOffentligTransport
    | FaktaROAHPrivatBil
    | Extract<VilkårFakta, { type: VilkårFaktaType.REISE_OPPSTART_AVSLUTNING_HJEMREISE_UBESTEMT }>;

const FaktaROAHOppsummering: React.FC<{ fakta: FaktaROAH }> = ({ fakta }) => (
    <FaktaContainer tittel={`Fakta: ${vilkårFaktaTypeTilTeXt[fakta.type]}`}>
        <div>Aktivitet-ID: {'aktivitetId' in fakta ? fakta.aktivitetId : '-'}</div>
        {fakta.type === VilkårFaktaType.REISE_OPPSTART_AVSLUTNING_HJEMREISE_MIDLERTIDIG_BOSTED && (
            <FaktaROAHMidlertidigBostedOppsummering fakta={fakta} />
        )}
        {fakta.type === VilkårFaktaType.REISE_OPPSTART_AVSLUTNING_HJEMREISE_OFFENTLIG_TRANSPORT && (
            <FaktaROAHOffentligTransportOppsummering fakta={fakta} />
        )}
        {fakta.type === VilkårFaktaType.REISE_OPPSTART_AVSLUTNING_HJEMREISE_PRIVAT_BIL && (
            <FaktaROAHPrivatBilOppsummering fakta={fakta} />
        )}
        {fakta.type === VilkårFaktaType.REISE_OPPSTART_AVSLUTNING_HJEMREISE_UBESTEMT && (
            <div>Reiseformål: {typeReiseformålTilTekst[fakta.typeReiseformål]}</div>
        )}
    </FaktaContainer>
);

const FaktaROAHMidlertidigBostedOppsummering: React.FC<{
    fakta: FaktaROAHMidlertidigBosted;
}> = ({ fakta }) => (
    <>
        <div>Fra adresse: {fakta.fraAdresse}</div>
        <div>Til adresse: {fakta.tilAdresse}</div>
        <div>
            Antall hjemreiser innenfor ordinær kvote: {fakta.antallHjemreiserOrdinærKvote ?? '-'}
        </div>
        <div>Begrunnelse for antall hjemreiser: {fakta.begrunnelseAntallHjemreiser ?? '-'}</div>
    </>
);

const FaktaROAHOffentligTransportOppsummering: React.FC<{
    fakta: FaktaROAHOffentligTransport;
}> = ({ fakta }) => (
    <>
        <div>Reiseformål: {typeReiseformålTilTekst[fakta.typeReiseformål]}</div>
        <NødvendigUtgift fakta={fakta} />
        <div>
            Utgifter til offentlig transport:{' '}
            {kronerMedTusenSkilleEllerStrek(fakta.utgifterOffentligTransport)}
        </div>
        <div>Spesifikasjon av utgift: {fakta.begrunnelse ?? '-'}</div>
    </>
);

const FaktaROAHPrivatBilOppsummering: React.FC<{ fakta: FaktaROAHPrivatBil }> = ({ fakta }) => (
    <>
        <div>Reiseformål: {typeReiseformålTilTekst[fakta.typeReiseformål]}</div>
        <NødvendigUtgift fakta={fakta} />
        <div>Samlet kjøreavstand tur/retur: {fakta.reiseavstand} km</div>
        <div>Bompenger: {kronerMedTusenSkilleEllerStrek(fakta.bompenger ?? undefined)}</div>
        <div>Fergekostnad: {kronerMedTusenSkilleEllerStrek(fakta.fergekostnad ?? undefined)}</div>
        <div>Parkering: {kronerMedTusenSkilleEllerStrek(fakta.parkering ?? undefined)}</div>
        <div>
            Piggdekkavgift: {kronerMedTusenSkilleEllerStrek(fakta.piggdekkavgift ?? undefined)}
        </div>
        <div>Spesifikasjon av utgift: {fakta.begrunnelse ?? '-'}</div>
    </>
);

const NødvendigUtgift: React.FC<{
    fakta: FaktaROAHOffentligTransport | FaktaROAHPrivatBil;
}> = ({ fakta }) => (
    <div>
        <div>
            Er utgiften nødvendig:{' '}
            {svarVurderingTilTekst[fakta.nødvendigUtgift.erUtgiftenNødvendig]}
        </div>
        <div>
            Begrunnelse for nødvendighetsvurderingen: {fakta.nødvendigUtgift.begrunnelse ?? '-'}
        </div>
    </div>
);

const FaktaLøpendeUtgifterEnBoligOppsummering: React.FC<{
    fakta: FaktaLøpendeUtgifterEnBolig;
}> = ({ fakta }) => (
    <FaktaContainer tittel="Løpende utgifter én bolig">
        <div>
            Utgift bolig på tidligere hjemsted per måned:{' '}
            {kronerMedTusenSkilleEllerStrek(fakta.utgiftHjemsted)}
        </div>
        <div>
            Utgift bolig på aktivitetssted per måned:{' '}
            {kronerMedTusenSkilleEllerStrek(fakta.utgiftAktivitetssted)}
        </div>
        <div>
            Merutgift per måned:{' '}
            {kronerMedTusenSkilleEllerStrek(
                Math.max(0, fakta.utgiftAktivitetssted - fakta.utgiftHjemsted)
            )}
        </div>
    </FaktaContainer>
);

export const FaktaDagligReiseOffentligTransportOppsummering: React.FC<{
    fakta: FaktaDagligReiseOffentligTransport;
}> = ({ fakta }) => {
    return (
        <FaktaContainer tittel="Fakta offentlig transport">
            <>
                <div>Reisedager per uke: {fakta.reisedagerPerUke}</div>
                {fakta.prisEnkelbillett && (
                    <div>
                        Pris enkelbillett: {kronerMedTusenSkilleEllerStrek(fakta.prisEnkelbillett)}
                    </div>
                )}
                {fakta.prisSyvdagersbillett != null && (
                    <div>
                        Pris 7-dagersbillett:{' '}
                        {kronerMedTusenSkilleEllerStrek(fakta.prisSyvdagersbillett)}
                    </div>
                )}
                {fakta.prisTrettidagersbillett != null && (
                    <div>
                        Pris 30-dagersbillett:{' '}
                        {kronerMedTusenSkilleEllerStrek(fakta.prisTrettidagersbillett)}
                    </div>
                )}
            </>
        </FaktaContainer>
    );
};

export const FaktaDagligReisePrivatBilOppsummering: React.FC<{
    fakta: FaktaDagligReisePrivatBil;
}> = ({ fakta }) => {
    return (
        <FaktaContainer tittel="Fakta privat bil">
            <p>Total reiseavstand: {fakta.totalReiseavstand} km</p>
            <table>
                <thead>
                    <tr>
                        <th>Periode</th>
                        <th>Reisedager per uke</th>
                        <th>Bompenger per dag</th>
                        <th>Fergekostnad per dag</th>
                    </tr>
                </thead>
                <tbody>
                    {fakta.faktaDelperioder.map((delperiode, index) => (
                        <tr key={index}>
                            <td>{formaterPeriode({ fom: delperiode.fom, tom: delperiode.tom })}</td>
                            <td>{delperiode.reisedagerPerUke}</td>
                            <td>{kronerMedTusenSkilleEllerStrek(delperiode.bompengerPerDag)}</td>
                            <td>{kronerMedTusenSkilleEllerStrek(delperiode.fergekostnadPerDag)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </FaktaContainer>
    );
};

const FaktaReiseTilSamlingOffentligTransportOppsummering: React.FC<{
    fakta: FaktaReiseTilSamlingOffentligTransport;
}> = ({ fakta }) => {
    return (
        <FaktaContainer tittel="Fakta offentlig transport">
            <>
                {fakta.aktivitetId != null && <div>Aktivitet ID: {fakta.aktivitetId}</div>}
                <NødvendigUtgiftOppsummering nødvendigUtgift={fakta.nødvendigUtgift} />
                <div>
                    Utgifter: {kronerMedTusenSkilleEllerStrek(fakta.utgifterOffentligTransport)}
                </div>

                <div>Spesifikasjon av utgift (obligatorisk): {fakta.begrunnelse || '-'}</div>
            </>
        </FaktaContainer>
    );
};

const FaktaReiseTilSamlingDrosjeOppsummering: React.FC<{
    fakta: FaktaReiseTilSamlingDrosje;
}> = ({ fakta }) => {
    return (
        <FaktaContainer tittel="Fakta drosje">
            <>
                {fakta.aktivitetId != null && <div>Aktivitet ID: {fakta.aktivitetId}</div>}
                <NødvendigUtgiftOppsummering nødvendigUtgift={fakta.nødvendigUtgift} />
                <div>Utgifter: {kronerMedTusenSkilleEllerStrek(fakta.utgifterDrosje)}</div>

                <div>Spesifikasjon av utgift (obligatorisk): {fakta.begrunnelse || '-'}</div>
            </>
        </FaktaContainer>
    );
};

const FaktaReiseTilSamlingPrivatBilOppsummering: React.FC<{
    fakta: FaktaReiseTilSamlingPrivatBil;
}> = ({ fakta }) => {
    return (
        <FaktaContainer tittel="Fakta privat bil">
            <>
                {fakta.aktivitetId != null && <div>Aktivitet ID: {fakta.aktivitetId}</div>}
                <NødvendigUtgiftOppsummering nødvendigUtgift={fakta.nødvendigUtgift} />
                <div>Samlet kjøreavstand tur/retur i km: {fakta.reiseAvstand}</div>
                <div>Bompenger: {kronerMedTusenSkilleEllerStrek(fakta.bompenger)}</div>
                <div>Fergekostnad: {kronerMedTusenSkilleEllerStrek(fakta.fergekostnad)}</div>
                <div>Parkering: {kronerMedTusenSkilleEllerStrek(fakta.parkering)}</div>
                <div>Piggdekkavgift: {kronerMedTusenSkilleEllerStrek(fakta.piggdekkavgift)}</div>

                <div style={{ marginTop: '16px' }}>
                    Spesifikasjon av utgift (valgfritt): {fakta.begrunnelse || '-'}
                </div>
            </>
        </FaktaContainer>
    );
};

const NødvendigUtgiftOppsummering: React.FC<{
    nødvendigUtgift: NødvendigUtgiftReiseTilSamling;
}> = ({ nødvendigUtgift }) => {
    return (
        <div style={{ marginTop: '16px', marginBottom: '16px' }}>
            <div>
                Er hele utgiften nødvendig:{' '}
                {svarVurderingTilTekst[nødvendigUtgift.erUtgiftenNødvendig]}
            </div>
            {nødvendigUtgift.begrunnelse && (
                <>
                    <div>Hvorfor vurderes ikke hele eller deler av utgiften som nødvendig?</div>
                    <div>{nødvendigUtgift.begrunnelse}</div>
                </>
            )}
        </div>
    );
};

const FaktaFlyttebyråOppsummering: React.FC<{ fakta: FaktaFlyttebyrå }> = ({ fakta }) => (
    <FaktaContainer tittel="Fakta flyttebyrå">
        {fakta.tilbud.map((tilbud, index) => (
            <div key={index}>
                Tilbud {index + 1}: {tilbud.navn || '-'} (
                {kronerMedTusenSkilleEllerStrek(tilbud.pris)})
            </div>
        ))}

        <div>Utgifter dokumentert: {booleanTilJaNei(fakta.erUtgifterDokumentert)}</div>
        <NødvendigUtgiftOppsummering nødvendigUtgift={fakta.nødvendigUtgift} />
    </FaktaContainer>
);

const FaktaFlyttingSelvOppsummering: React.FC<{ fakta: FaktaFlyttingSelv }> = ({ fakta }) => (
    <FaktaContainer tittel="Fakta flytting selv">
        <div>Avstand én vei: {fakta.avstandEnVei == null ? '-' : `${fakta.avstandEnVei} km`}</div>
        <div>Henger: {kronerMedTusenSkilleEllerStrek(fakta.henger)}</div>
        <div>Leiebil: {kronerMedTusenSkilleEllerStrek(fakta.leiebil)}</div>
        <div>Bompenger: {kronerMedTusenSkilleEllerStrek(fakta.bompenger)}</div>
        <div>Ferge: {kronerMedTusenSkilleEllerStrek(fakta.ferge)}</div>
        <div>Parkering: {kronerMedTusenSkilleEllerStrek(fakta.parkering)}</div>
        <div>Annet: {kronerMedTusenSkilleEllerStrek(fakta.annet)}</div>
        <div>Utgifter dokumentert: {booleanTilJaNei(fakta.erUtgifterDokumentert)}</div>
        <NødvendigUtgiftOppsummering nødvendigUtgift={fakta.nødvendigUtgift} />
    </FaktaContainer>
);

const FaktaFlyttingUbestemtOppsummering: React.FC<{ fakta: FaktaFlyttingUbestemt }> = ({
    fakta,
}) => (
    <FaktaContainer tittel="Fakta flytting">
        <div>Adresse: {fakta.adresse || '-'}</div>
    </FaktaContainer>
);

const FaktaContainer: React.FC<{ tittel: string; children: React.ReactNode }> = ({
    tittel,
    children,
}) => {
    return (
        <div style={{ marginTop: '16px' }}>
            <h4>{tittel}</h4>
            {children}
        </div>
    );
};
