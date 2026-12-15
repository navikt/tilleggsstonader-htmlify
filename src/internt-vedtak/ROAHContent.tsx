import React from 'react';

import { VilkårContent } from './stønadsvilkår/VilkårContent';
import {
    FaktaROAHMidlertidigBosted,
    FaktaROAHOffentligTransport,
    FaktaROAHPrivatBil,
    ROAHVilkår,
    typeReiseformålTilTekst,
    Vilkår,
    VilkårFakta,
    VilkårFaktaType,
    vilkårFaktaTypeTilTeXt,
    vilkårtypeTilTekst,
} from './typer/vilkår';
import { svarVurderingTilTekst } from './typer/vilkårperiode';
import { kronerMedTusenSkilleEllerStrek, tekstEllerFeil } from '../felles/tekstutils';

export const ROAHContent: React.FC<{ vilkårsett: ROAHVilkår[]; slettedeReiser: Vilkår[] }> = ({
    vilkårsett,
    slettedeReiser,
}) => {
    if (vilkårsett.length === 0 && slettedeReiser.length === 0) {
        return null;
    }

    return (
        <>
            <h2>Vilkår om reise ved oppstart, avslutning og hjemreise</h2>
            {vilkårsett.map(({ midlertidigBosted, reiser }, index) => (
                <section key={index}>
                    <h3>{tekstEllerFeil(vilkårtypeTilTekst, midlertidigBosted.type)}</h3>
                    <div className="roah-parent-wrapper">
                        <VilkårOgFakta vilkår={midlertidigBosted} />
                        {reiser.map((reise, reiseIndex) => (
                            <React.Fragment key={reiseIndex}>
                                <h4>{tekstEllerFeil(vilkårtypeTilTekst, reise.type)}</h4>
                                <div className="roah-reise-wrapper">
                                    <VilkårOgFakta vilkår={reise} />
                                </div>
                            </React.Fragment>
                        ))}
                    </div>
                </section>
            ))}
            {slettedeReiser.length > 0 && (
                <section>
                    <h3>Slettede reiser uten tilknyttet midlertidig bosted</h3>
                    {slettedeReiser.map((reise, index) => (
                        <React.Fragment key={index}>
                            <h4>{tekstEllerFeil(vilkårtypeTilTekst, reise.type)}</h4>
                            <div className="roah-reise-wrapper">
                                <VilkårOgFakta vilkår={reise} />
                            </div>
                        </React.Fragment>
                    ))}
                </section>
            )}
        </>
    );
};

const VilkårOgFakta: React.FC<{ vilkår: Vilkår }> = ({ vilkår }) => (
    <>
        <VilkårContent vilkårsett={[vilkår]} visKantlinje={false} visOverskrift={false} />
        {vilkår.fakta && <ROAHFakta fakta={vilkår.fakta} />}
    </>
);

const ROAHFakta: React.FC<{ fakta: VilkårFakta }> = ({ fakta }) => {
    if (fakta.type === VilkårFaktaType.REISE_OPPSTART_AVSLUTNING_HJEMREISE_MIDLERTIDIG_BOSTED) {
        return <FaktaMidlertidigBosted fakta={fakta} />;
    }

    if (fakta.type === VilkårFaktaType.REISE_OPPSTART_AVSLUTNING_HJEMREISE_OFFENTLIG_TRANSPORT) {
        return <FaktaOffentligTransport fakta={fakta} />;
    }

    if (fakta.type === VilkårFaktaType.REISE_OPPSTART_AVSLUTNING_HJEMREISE_PRIVAT_BIL) {
        return <FaktaPrivatBil fakta={fakta} />;
    }

    if (fakta.type === VilkårFaktaType.REISE_OPPSTART_AVSLUTNING_HJEMREISE_UBESTEMT) {
        return (
            <FaktaContainer fakta={fakta}>
                <div>Reiseformål: {typeReiseformålTilTekst[fakta.typeReiseformål]}</div>
            </FaktaContainer>
        );
    }

    return null;
};

const FaktaMidlertidigBosted: React.FC<{ fakta: FaktaROAHMidlertidigBosted }> = ({ fakta }) => (
    <FaktaContainer fakta={fakta}>
        <div>Fra adresse: {fakta.fraAdresse}</div>
        <div>Til adresse: {fakta.tilAdresse}</div>
        <div>
            Antall hjemreiser innenfor ordinær kvote: {fakta.antallHjemreiserOrdinærKvote ?? '-'}
        </div>
        <div>Begrunnelse for antall hjemreiser: {fakta.begrunnelseAntallHjemreiser ?? '-'}</div>
    </FaktaContainer>
);

const FaktaOffentligTransport: React.FC<{ fakta: FaktaROAHOffentligTransport }> = ({ fakta }) => (
    <FaktaContainer fakta={fakta}>
        <div>Reiseformål: {typeReiseformålTilTekst[fakta.typeReiseformål]}</div>
        <NødvendigUtgift fakta={fakta} />
        <div>
            Utgifter til offentlig transport:{' '}
            {kronerMedTusenSkilleEllerStrek(fakta.utgifterOffentligTransport)}
        </div>
        <div>Spesifikasjon av utgift: {fakta.begrunnelse ?? '-'}</div>
    </FaktaContainer>
);

const FaktaPrivatBil: React.FC<{ fakta: FaktaROAHPrivatBil }> = ({ fakta }) => (
    <FaktaContainer fakta={fakta}>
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
    </FaktaContainer>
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

const FaktaContainer: React.FC<{ fakta: VilkårFakta; children: React.ReactNode }> = ({
    fakta,
    children,
}) => (
    <div style={{ marginTop: '16px' }}>
        <h4>Fakta: {vilkårFaktaTypeTilTeXt[fakta.type]}</h4>
        {children}
    </div>
);
