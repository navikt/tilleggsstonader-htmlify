import React from 'react';

import { ResultatOgIkon } from './ResultatOgIkon';
import { Fakta } from './VilkårFakta';
import { Vurderinger } from './Vurderinger';
import { formaterNorskDato, formaterNullablePeriodeEllerTomStreng } from '../../felles/datoFormat';
import { tekstEllerFeil } from '../../felles/tekstutils';
import { NonBreakingDiv } from '../felles';
import { Vilkår, vilkårtypeTilTekst } from '../typer/vilkår';

const grupperPerTypeOgBarn = (vilkårsett: Vilkår[]): Record<string, Vilkår[]> => {
    return vilkårsett.reduce(
        (acc, vilkår) => {
            const key = `${vilkår.type}-${vilkår.fødselsdatoBarn}`;
            acc[key] = [...(acc[key] || []), vilkår];
            return acc;
        },
        {} as Record<string, Vilkår[]>
    );
};

export const VilkårContent: React.FC<{
    vilkårsett: Vilkår[];
    visKantlinje?: boolean;
    visOverskrift?: boolean;
}> = ({ vilkårsett, visKantlinje = true, visOverskrift = true }) => (
    <NonBreakingDiv>
        {Object.values(grupperPerTypeOgBarn(vilkårsett)).map((liste, indexVilkår) => {
            const førsteVilkår = liste[0];

            return (
                <NonBreakingDiv key={indexVilkår}>
                    {visOverskrift && (
                        <h2>{tekstEllerFeil(vilkårtypeTilTekst, førsteVilkår.type)}</h2>
                    )}
                    {førsteVilkår.fødselsdatoBarn && (
                        <div>
                            Barn med fødselsdato: {formaterNorskDato(førsteVilkår.fødselsdatoBarn)}
                        </div>
                    )}
                    {liste.map((vilkår, index) => (
                        <NonBreakingDiv
                            key={index}
                            className={`vilkar-rad-content${visKantlinje ? '' : ' uten-kantlinje'}`}
                        >
                            <h3>
                                {formaterNullablePeriodeEllerTomStreng(vilkår.fom, vilkår.tom)}{' '}
                                {vilkår.fakta?.adresse && `- ${vilkår.fakta.adresse}`} (
                                <ResultatOgIkon resultat={vilkår.resultat} ikonStørrelse={20} />)
                            </h3>
                            {vilkår.utgift && <div>Utgift: {vilkår.utgift} kr</div>}
                            {vilkår.slettetKommentar && (
                                <div>Slettet kommentar: {vilkår.slettetKommentar}</div>
                            )}
                            <Vurderinger delvilkår={vilkår.delvilkår} />
                            {vilkår.fakta && <Fakta fakta={vilkår.fakta} />}
                        </NonBreakingDiv>
                    ))}
                </NonBreakingDiv>
            );
        })}
    </NonBreakingDiv>
);
