export enum Stønadstype {
    BARNETILSYN = 'BARNETILSYN',
    LÆREMIDLER = 'LÆREMIDLER',
    BOUTGIFTER = 'BOUTGIFTER',
    DAGLIG_REISE_TSO = 'DAGLIG_REISE_TSO',
    DAGLIG_REISE_TSR = 'DAGLIG_REISE_TSR',
    REISE_TIL_SAMLING_TSO = 'REISE_TIL_SAMLING_TSO',
    REISE_TIL_SAMLING_TSR = 'REISE_TIL_SAMLING_TSR',
    FLYTTING_TSO = 'FLYTTING_TSO',
    FLYTTING_TSR = 'FLYTTING_TSR',
    REISE_OPPSTART_AVSLUTNING_HJEMREISE_TSO = 'REISE_OPPSTART_AVSLUTNING_HJEMREISE_TSO',
    REISE_OPPSTART_AVSLUTNING_HJEMREISE_TSR = 'REISE_OPPSTART_AVSLUTNING_HJEMREISE_TSR',
}

export const stønadstypeTilTekst: Record<Stønadstype, string> = {
    BARNETILSYN: 'tilsyn barn',
    LÆREMIDLER: 'læremidler',
    BOUTGIFTER: 'boutgifter',
    DAGLIG_REISE_TSO: 'daglige reiser',
    DAGLIG_REISE_TSR: 'daglige reiser',
    REISE_TIL_SAMLING_TSO: 'reise til samling',
    REISE_TIL_SAMLING_TSR: 'reise til samling',
    FLYTTING_TSO: 'flytting',
    FLYTTING_TSR: 'flytting',
    REISE_OPPSTART_AVSLUTNING_HJEMREISE_TSO: 'reise ved oppstart, avslutning og hjemreise',
    REISE_OPPSTART_AVSLUTNING_HJEMREISE_TSR: 'reise ved oppstart, avslutning og hjemreise',
};

export const tittelInterntVedtak = (stønadstype: Stønadstype): string => {
    const tittel = stønadstypeTilTekst[stønadstype];
    if (!tittel) {
        throw Error(`Finner ikke stønadstype=${stønadstype}`);
    }
    return `Internt vedtak ${tittel}`;
};
