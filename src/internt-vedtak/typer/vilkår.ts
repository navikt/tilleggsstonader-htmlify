import { SvarVurdering } from './vilkårperiode';
import { tekstEllerFeil } from '../../felles/tekstutils';

export interface Vilkår {
    type: Vilkårtype;
    resultat: Vilkårsresultat;
    delvilkår: DelvilkårInternt[];
    fødselsdatoBarn?: string;
    fom?: string;
    tom?: string;
    utgift?: number;
    slettetKommentar?: string;
    fakta?: VilkårFakta;
}

export type VilkårFakta =
    | FaktaDagligReiseOffentligTransport
    | FaktaDagligReisePrivatBil
    | FaktaReiseTilSamlingOffentligTransport
    | FaktaReiseTilSamlingPrivatBil
    | FaktaReiseTilSamlingDrosje
    | FaktaFlyttebyrå
    | FaktaFlyttingSelv
    | FaktaFlyttingUbestemt
    | FaktaLøpendeUtgifterEnBolig
    | FaktaROAHOffentligTransport
    | FaktaROAHPrivatBil
    | FaktaROAHUbestemt
    | FaktaROAHMidlertidigBosted;

export interface VilkårFaktaBase {
    adresse?: string;
    type: VilkårFaktaType;
}

export interface ReiseVilkårFaktaBase extends VilkårFaktaBase {
    reiseId: string;
}

export interface FaktaDagligReiseOffentligTransport extends ReiseVilkårFaktaBase {
    type: VilkårFaktaType.DAGLIG_REISE_OFFENTLIG_TRANSPORT;
    reisedagerPerUke: number;
    prisEnkelbillett?: number | null;
    prisSyvdagersbillett?: number | null;
    prisTrettidagersbillett?: number | null;
}

export interface FaktaDagligReisePrivatBil extends ReiseVilkårFaktaBase {
    type: VilkårFaktaType.DAGLIG_REISE_PRIVAT_BIL;
    totalReiseavstand: number;
    faktaDelperioder: FaktaDelperiodeDagligReisePrivatBil[];
    aktivitetId: string;
}

export interface FaktaDelperiodeDagligReisePrivatBil {
    fom: string;
    tom: string;
    reisedagerPerUke: number;
    bompengerPerDag?: number;
    fergekostnadPerDag?: number;
}
export interface FaktaReiseTilSamlingOffentligTransport extends ReiseVilkårFaktaBase {
    type: VilkårFaktaType.REISE_TIL_SAMLING_OFFENTLIG_TRANSPORT;
    nødvendigUtgift: NødvendigUtgiftReiseTilSamling;
    utgifterOffentligTransport: number;
    begrunnelse?: string;
    aktivitetId?: string;
}
export interface FaktaReiseTilSamlingPrivatBil extends ReiseVilkårFaktaBase {
    type: VilkårFaktaType.REISE_TIL_SAMLING_PRIVAT_BIL;
    nødvendigUtgift: NødvendigUtgiftReiseTilSamling;
    reiseAvstand: number;
    bompenger?: number | null;
    fergekostnad?: number | null;
    parkering?: number | null;
    piggdekkavgift?: number | null;
    begrunnelse?: string;
    aktivitetId?: string;
}

export interface FaktaReiseTilSamlingDrosje extends VilkårFaktaBase {
    type: VilkårFaktaType.REISE_TIL_SAMLING_DROSJE;
    nødvendigUtgift: NødvendigUtgiftReiseTilSamling;
    utgifterDrosje: number;
    begrunnelse: string;
    aktivitetId?: string;
}

export interface NødvendigUtgiftReiseTilSamling {
    erUtgiftenNødvendig: SvarVurdering;
    begrunnelse?: string;
}

export interface FaktaFlyttebyrå extends VilkårFaktaBase {
    type: VilkårFaktaType.FLYTTING_FLYTTEBYRÅ;
    tilbud: TilbudFlyttebyrå[];
    erUtgifterDokumentert: boolean;
    nødvendigUtgift: NødvendigUtgiftReiseTilSamling;
}

export interface FaktaFlyttingSelv extends VilkårFaktaBase {
    type: VilkårFaktaType.FLYTTING_FLYTTE_SELV;
    erUtgifterDokumentert: boolean;
    avstandEnVei: number | null;
    henger: number | null;
    leiebil: number | null;
    bompenger: number | null;
    ferge: number | null;
    parkering: number | null;
    annet: number | null;
    nødvendigUtgift: NødvendigUtgiftReiseTilSamling;
}

export interface FaktaFlyttingUbestemt extends VilkårFaktaBase {
    type: VilkårFaktaType.FLYTTING_UBESTEMT;
}

export interface FaktaLøpendeUtgifterEnBolig extends VilkårFaktaBase {
    type: VilkårFaktaType.LØPENDE_UTGIFTER_EN_BOLIG;
    utgiftHjemsted: number;
    utgiftAktivitetssted: number;
}

export interface FaktaROAHOffentligTransport extends VilkårFaktaBase {
    type: VilkårFaktaType.REISE_OPPSTART_AVSLUTNING_HJEMREISE_OFFENTLIG_TRANSPORT;
    reiseId: string;
    aktivitetId: string;
    typeReiseformål: TypeReiseformål;
    nødvendigUtgift: NødvendigUtgiftReiseTilSamling;
    utgifterOffentligTransport: number;
    begrunnelse?: string | null;
}

export interface FaktaROAHPrivatBil extends VilkårFaktaBase {
    type: VilkårFaktaType.REISE_OPPSTART_AVSLUTNING_HJEMREISE_PRIVAT_BIL;
    reiseId: string;
    aktivitetId: string;
    typeReiseformål: TypeReiseformål;
    nødvendigUtgift: NødvendigUtgiftReiseTilSamling;
    reiseavstand: number;
    bompenger?: number | null;
    fergekostnad?: number | null;
    parkering?: number | null;
    piggdekkavgift?: number | null;
    begrunnelse?: string | null;
}

export interface FaktaROAHUbestemt extends VilkårFaktaBase {
    type: VilkårFaktaType.REISE_OPPSTART_AVSLUTNING_HJEMREISE_UBESTEMT;
    reiseId: string;
    aktivitetId: string;
    typeReiseformål: TypeReiseformål;
}

export interface FaktaROAHMidlertidigBosted extends VilkårFaktaBase {
    type: VilkårFaktaType.REISE_OPPSTART_AVSLUTNING_HJEMREISE_MIDLERTIDIG_BOSTED;
    aktivitetId: string;
    fraAdresse: string;
    tilAdresse: string;
    antallHjemreiserOrdinærKvote?: number | null;
    begrunnelseAntallHjemreiser?: string | null;
}

export type TypeReiseformål = 'OPPSTART' | 'AVSLUTNING' | 'HJEMREISE';

export const typeReiseformålTilTekst: Record<TypeReiseformål, string> = {
    OPPSTART: 'Oppstart',
    AVSLUTNING: 'Avslutning',
    HJEMREISE: 'Hjemreise',
};

export interface TilbudFlyttebyrå {
    navn: string | null;
    pris: number | null;
}

export enum VilkårFaktaType {
    DAGLIG_REISE_PRIVAT_BIL = 'DAGLIG_REISE_PRIVAT_BIL',
    DAGLIG_REISE_OFFENTLIG_TRANSPORT = 'DAGLIG_REISE_OFFENTLIG_TRANSPORT',
    REISE_TIL_SAMLING_OFFENTLIG_TRANSPORT = 'REISE_TIL_SAMLING_OFFENTLIG_TRANSPORT',
    REISE_TIL_SAMLING_PRIVAT_BIL = 'REISE_TIL_SAMLING_PRIVAT_BIL',
    REISE_TIL_SAMLING_DROSJE = 'REISE_TIL_SAMLING_DROSJE',
    FLYTTING_FLYTTEBYRÅ = 'FLYTTING_FLYTTEBYRÅ',
    FLYTTING_FLYTTE_SELV = 'FLYTTING_FLYTTE_SELV',
    FLYTTING_UBESTEMT = 'FLYTTING_UBESTEMT',
    LØPENDE_UTGIFTER_EN_BOLIG = 'LØPENDE_UTGIFTER_EN_BOLIG',
    REISE_OPPSTART_AVSLUTNING_HJEMREISE_OFFENTLIG_TRANSPORT = 'REISE_OPPSTART_AVSLUTNING_HJEMREISE_OFFENTLIG_TRANSPORT',
    REISE_OPPSTART_AVSLUTNING_HJEMREISE_PRIVAT_BIL = 'REISE_OPPSTART_AVSLUTNING_HJEMREISE_PRIVAT_BIL',
    REISE_OPPSTART_AVSLUTNING_HJEMREISE_UBESTEMT = 'REISE_OPPSTART_AVSLUTNING_HJEMREISE_UBESTEMT',
    REISE_OPPSTART_AVSLUTNING_HJEMREISE_MIDLERTIDIG_BOSTED = 'REISE_OPPSTART_AVSLUTNING_HJEMREISE_MIDLERTIDIG_BOSTED',
}

export const vilkårFaktaTypeTilTeXt: Record<VilkårFaktaType, string> = {
    DAGLIG_REISE_OFFENTLIG_TRANSPORT: 'Offentlig transport',
    DAGLIG_REISE_PRIVAT_BIL: 'Privat bil',
    REISE_TIL_SAMLING_OFFENTLIG_TRANSPORT: 'Offentlig transport',
    REISE_TIL_SAMLING_PRIVAT_BIL: 'Privat bil',
    REISE_TIL_SAMLING_DROSJE: 'Drosje',
    FLYTTING_FLYTTEBYRÅ: 'Flyttebyrå',
    FLYTTING_FLYTTE_SELV: 'Flytting selv',
    FLYTTING_UBESTEMT: 'Ubestemt flytting',
    LØPENDE_UTGIFTER_EN_BOLIG: 'Løpende utgifter én bolig',
    REISE_OPPSTART_AVSLUTNING_HJEMREISE_OFFENTLIG_TRANSPORT: 'Offentlig transport',
    REISE_OPPSTART_AVSLUTNING_HJEMREISE_PRIVAT_BIL: 'Privat bil',
    REISE_OPPSTART_AVSLUTNING_HJEMREISE_UBESTEMT: 'Ubestemt reisemåte',
    REISE_OPPSTART_AVSLUTNING_HJEMREISE_MIDLERTIDIG_BOSTED: 'Midlertidig bosted',
};

export interface DelvilkårInternt {
    resultat: Vilkårsresultat;
    vurderinger: Vurdering[];
}

export interface Vurdering {
    regel: string;
    svar?: string;
    begrunnelse?: string;
}

export enum Vilkårtype {
    PASS_BARN = 'PASS_BARN',
    UTGIFTER_OVERNATTING = 'UTGIFTER_OVERNATTING',
    LØPENDE_UTGIFTER_EN_BOLIG = 'LØPENDE_UTGIFTER_EN_BOLIG',
    LØPENDE_UTGIFTER_TO_BOLIGER = 'LØPENDE_UTGIFTER_TO_BOLIGER',
    DAGLIG_REISE = 'DAGLIG_REISE',
    REISE_TIL_SAMLING = 'REISE_TIL_SAMLING',
    FLYTTING_TSO = 'FLYTTING_TSO',
    FLYTTING_TSR = 'FLYTTING_TSR',
    ROAH_OPPSTART_AVSLUTNING = 'ROAH_OPPSTART_AVSLUTNING',
    ROAH_HJEMREISE = 'ROAH_HJEMREISE',
    ROAH_MIDLERTIDIG_BOSTED_PERIODE = 'ROAH_MIDLERTIDIG_BOSTED_PERIODE',
}

export const vilkårtypeTilTekst: Record<Vilkårtype, string> = {
    PASS_BARN: 'Vilkår om pass av barn',
    LØPENDE_UTGIFTER_EN_BOLIG: 'Løpende utgifter én bolig',
    LØPENDE_UTGIFTER_TO_BOLIGER: 'Løpende utgifter to boliger',
    UTGIFTER_OVERNATTING: 'Utgifter til overnatting',
    DAGLIG_REISE: 'Vilkår om daglige reiser',
    REISE_TIL_SAMLING: 'Vilkår om reise til samling',
    FLYTTING_TSO: 'Vilkår om flytting',
    FLYTTING_TSR: 'Vilkår om flytting',
    ROAH_OPPSTART_AVSLUTNING: 'Vilkår om reise ved oppstart eller avslutning',
    ROAH_HJEMREISE: 'Vilkår om hjemreise',
    ROAH_MIDLERTIDIG_BOSTED_PERIODE: 'Midlertidig bosted i perioden',
};

export interface ROAHVilkår {
    midlertidigBosted: Vilkår;
    reiser: Vilkår[];
}

export enum Vilkårsresultat {
    OPPFYLT = 'OPPFYLT',
    AUTOMATISK_OPPFYLT = 'AUTOMATISK_OPPFYLT',
    IKKE_OPPFYLT = 'IKKE_OPPFYLT',
    IKKE_AKTUELL = 'IKKE_AKTUELL',
    IKKE_TATT_STILLING_TIL = 'IKKE_TATT_STILLING_TIL',
    SKAL_IKKE_VURDERES = 'SKAL_IKKE_VURDERES',
    SLETTET = 'SLETTET',
}

export const resultatTilTekst: Record<Vilkårsresultat, string> = {
    OPPFYLT: 'Oppfylt',
    AUTOMATISK_OPPFYLT: 'Automatisk oppfylt',
    IKKE_OPPFYLT: 'Ikke oppfylt',
    IKKE_AKTUELL: 'Ikke aktuell',
    IKKE_TATT_STILLING_TIL: 'Ikke tatt stilling til',
    SKAL_IKKE_VURDERES: 'Skal ikke vurderes',
    SLETTET: 'Slettet', // Denne metoden brukes til delvilkår, men delvilkår kan ikke slettes
};

export const vilkårTitle = (vilkår: Vilkår): string => {
    if (vilkår.type === Vilkårtype.DAGLIG_REISE && vilkår.fakta?.type) {
        return `Vilkår om daglige reiser ${vilkårFaktaTypeTilTeXt[vilkår.fakta.type] ?? 'ukjent type'}`;
    }
    return tekstEllerFeil(vilkårtypeTilTekst, vilkår.type) ?? 'Ukjent vilkår';
};

export const erFaktaDagligReiseOffentligTransport = (
    fakta: VilkårFakta
): fakta is FaktaDagligReiseOffentligTransport =>
    fakta.type === VilkårFaktaType.DAGLIG_REISE_OFFENTLIG_TRANSPORT;

export const erFaktaDagligReisePrivatBil = (
    fakta: VilkårFakta
): fakta is FaktaDagligReisePrivatBil => fakta.type === VilkårFaktaType.DAGLIG_REISE_PRIVAT_BIL;

export const erFaktaReiseTilSamlingOffentligTransport = (
    fakta: VilkårFakta
): fakta is FaktaReiseTilSamlingOffentligTransport =>
    fakta.type === VilkårFaktaType.REISE_TIL_SAMLING_OFFENTLIG_TRANSPORT;

export const erFaktaReiseTilSamlingPrivatBil = (
    fakta: VilkårFakta
): fakta is FaktaReiseTilSamlingPrivatBil =>
    fakta.type === VilkårFaktaType.REISE_TIL_SAMLING_PRIVAT_BIL;

export const erFaktaReiseTilSamlingDrosje = (
    fakta: VilkårFakta
): fakta is FaktaReiseTilSamlingDrosje => fakta.type === VilkårFaktaType.REISE_TIL_SAMLING_DROSJE;

export const erFaktaFlyttebyrå = (fakta: VilkårFakta): fakta is FaktaFlyttebyrå =>
    fakta.type === VilkårFaktaType.FLYTTING_FLYTTEBYRÅ;

export const erFaktaFlyttingSelv = (fakta: VilkårFakta): fakta is FaktaFlyttingSelv =>
    fakta.type === VilkårFaktaType.FLYTTING_FLYTTE_SELV;

export const erFaktaFlyttingUbestemt = (fakta: VilkårFakta): fakta is FaktaFlyttingUbestemt =>
    fakta.type === VilkårFaktaType.FLYTTING_UBESTEMT;

export const erFaktaLøpendeUtgifterEnBolig = (
    fakta: VilkårFakta
): fakta is FaktaLøpendeUtgifterEnBolig => fakta.type === VilkårFaktaType.LØPENDE_UTGIFTER_EN_BOLIG;
