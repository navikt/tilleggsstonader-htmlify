import { Beregningsresultat } from './beregningsresultat';
import { RammevedtakPrivatBil } from './rammevedtakPrivatBil';
import { Søknad } from './søknad';
import { Vedtak } from './vedtak';
import { Vedtaksperiode } from './vedtaksperiode';
import { ROAHVilkår, Vilkår } from './vilkår';
import { Vilkårperiode } from './vilkårperiode';
import { Stønadstype } from '../../felles/stønadstype';

export interface InterntVedtak {
    behandling: Behandlinginfo;
    søknad?: Søknad;
    roahVilkår?: ROAHVilkår[];
    roahSlettedeReiser?: Vilkår[];
    målgrupper: Vilkårperiode[];
    aktiviteter: Vilkårperiode[];
    vedtaksperioder: Vedtaksperiode[];
    vilkår: Vilkår[];
    beregningsresultat?: Beregningsresultat;
    vedtak: Vedtak;
    rammevedtakPrivatBil?: RammevedtakPrivatBil;
}

export interface Behandlinginfo {
    behandlingId: string;
    eksternFagsakId: number;
    stønadstype: Stønadstype;
    årsak: ÅrsakBehandling;
    ident: string;
    opprettetTidspunkt: string;
    resultat: ResultatBehandling;
    vedtakstidspunkt: string;
    saksbehandler: string;
    beslutter?: string;
    revurderFra?: string;
}

export enum ÅrsakBehandling {
    KLAGE = 'KLAGE',
    NYE_OPPLYSNINGER = 'NYE_OPPLYSNINGER',
    SØKNAD = 'SØKNAD',
    KORRIGERING_UTEN_BREV = 'KORRIGERING_UTEN_BREV',
    PAPIRSØKNAD = 'PAPIRSØKNAD',
    SATSENDRING = 'SATSENDRING',
    MANUELT_OPPRETTET = 'MANUELT_OPPRETTET',
    MANUELT_OPPRETTET_UTEN_BREV = 'MANUELT_OPPRETTET_UTEN_BREV',
    KJØRELISTE = 'KJØRELISTE',
    OMGJØRING_ETTER_KLAGE = 'OMGJØRING_ETTER_KLAGE',
}

export const årsakBehandlingTilTekst: Record<ÅrsakBehandling, string> = {
    KLAGE: 'Klage',
    NYE_OPPLYSNINGER: 'Nye opplysninger',
    SØKNAD: 'Søknad',
    KORRIGERING_UTEN_BREV: 'Korrigering uten brev',
    PAPIRSØKNAD: 'Papirsøknad',
    SATSENDRING: 'Satsendring',
    MANUELT_OPPRETTET: 'Manuelt opprettet',
    MANUELT_OPPRETTET_UTEN_BREV: 'Manuelt opprettet uten brev',
    KJØRELISTE: 'Kjøreliste',
    OMGJØRING_ETTER_KLAGE: 'Omgjøring etter klage',
};

export enum ResultatBehandling {
    INNVILGET = 'INNVILGET',
    OPPHØRT = 'OPPHØRT',
    AVSLÅTT = 'AVSLÅTT',
}

export const resultatBehandlingTilTekst: Record<ResultatBehandling, string> = {
    INNVILGET: 'Innvilget',
    OPPHØRT: 'Opphørt',
    AVSLÅTT: 'Avslått',
};
