import { BeregningsresultatDagligReise } from './beregningsresultatDagligeReiser';
import { BeregningsresultatReiseTilSamling } from './beregningsresultatReiseTilSamling';
import { AktivitetType, FaktiskMålgruppeType } from './målgruppeOgAktivitet';

export interface Beregningsresultat {
    tilsynBarn?: BeregningsresultatTilsynBarn[];
    læremidler?: BeregningsresultatLæremidler[];
    boutgifter?: BeregningsresultatBoutgifter[];
    dagligReise?: BeregningsresultatDagligReise;
    reiseTilSamling?: BeregningsresultatReiseTilSamling;
    reiseOppstartAvslutningHjemreise?: BeregningsresultatROAH;
    flytting?: BeregningsresultatFlytting;
}

export interface BeregningsresultatROAH {
    perioder: BeregningsresultatPeriodeMidlertidigBosted[];
}

export interface BeregningsresultatPeriodeMidlertidigBosted {
    adresseOriginaltBosted: string;
    adresseMidlertidigBosted: string;
    fom: string;
    tom: string;
    reiser: BeregningsresultatReiseROAH[];
}

export interface BeregningsresultatReiseROAH {
    reiseId: string;
    beløp: number;
    grunnlag: BeregningsgrunnlagOffentligTransportROAH | BeregningsgrunnlagPrivatBilROAH;
}

interface BeregningsgrunnlagFellesROAH {
    typeReiseformål: 'OPPSTART' | 'AVSLUTNING' | 'HJEMREISE';
    fom: string;
    tom: string;
    begrunnelse?: string;
}

export interface BeregningsgrunnlagOffentligTransportROAH extends BeregningsgrunnlagFellesROAH {
    transportmiddel: 'OFFENTLIG_TRANSPORT';
    utgifter: number;
}

export interface BeregningsgrunnlagPrivatBilROAH extends BeregningsgrunnlagFellesROAH {
    transportmiddel: 'PRIVAT_BIL';
    sats: number;
    totalReiseavstand: number;
    kjøreutgift: number;
    ekstrakostnader: {
        totalsum: number;
        bompenger?: number | null;
        fergekostnad?: number | null;
        parkering?: number | null;
        piggdekkavgift?: number | null;
    };
}

export interface BeregningsresultatFlytting {
    resultater: BeregningsresultatFlyttevilkår[];
}

export interface BeregningsresultatFlyttevilkår {
    fraTidligereVedtak: boolean;
    fom: string;
    tom: string;
    grunnlag: BeregningsgrunnlagFlytting;
    beløp: number;
    målgruppe: FaktiskMålgruppeType;
}

export type BeregningsgrunnlagFlytting =
    BeregningsgrunnlagFlyttebyrå | BeregningsgrunnlagFlytteSelv;

export interface BeregningsgrunnlagFlyttebyrå {
    type: 'FLYTTEBYRÅ';
    tilbud: BeregningsgrunnlagFlyttebyråTilbud[];
    erUtgifterDokumentert: boolean;
}

export interface BeregningsgrunnlagFlyttebyråTilbud {
    navn: string;
    pris: number;
    erValgt: boolean;
}

export interface BeregningsgrunnlagFlytteSelv {
    type: 'FLYTTE_SELV';
    erUtgifterDokumentert: boolean;
    avstandEnVei: number;
    sats: number;
    satsBekreftet: boolean;
    henger: number;
    leiebil: number;
    bompenger: number;
    ferge: number;
    parkering: number;
    annet: number;
}

export interface BeregningsresultatTilsynBarn {
    dagsats: number;
    månedsbeløp: number;
    grunnlag: {
        måned: string;
        utgifterTotal: number;
        antallBarn: number;
    };
}

export interface BeregningsresultatLæremidler {
    fom: string;
    tom: string;
    antallMåneder: number;
    studienivå: string;
    studieprosent: number;
    stønadsbeløpPerMåned: number;
    stønadsbeløpForPeriode: number;
    utbetalingsdato: string;
    delAvTidligereUtbetaling: boolean;
    aktivitet: AktivitetType;
    målgruppe: string; // Faktisk målgruppe
}

export interface BeregningsresultatBoutgifter {
    fom: string;
    tom: string;
    stønadsbeløp: number;
    makssatsBekreftet: boolean;
    delAvTidligereUtbetaling: boolean;
    skalFåDekketFaktiskeUtgifter: boolean;
    inneholderUtgifterOvernatting: boolean;
    sumUtgifter: number;
    målgruppe: string; // Faktisk målgruppe
    aktivitet: AktivitetType;
}

export interface Beregningsplan {
    omfang: Beregningsomfang;
    fraDato?: string;
    tidligsteEndring?: string;
}

enum Beregningsomfang {
    ALLE_PERIODER = 'ALLE_PERIODER',
    FRA_DATO = 'FRA_DATO',
    GJENBRUK_FORRIGE_RESULTAT = 'GJENBRUK_FORRIGE_RESULTAT',
    KUN_NYE_KJORELISTE_UKER = 'KUN_NYE_KJORELISTE_UKER',
}

export type BillettdetaljerEnum = 'ENKELTBILLETT' | 'SYVDAGERSBILLETT' | 'TRETTIDAGERSBILLETT';
