import React from 'react';

import { VilkårContent } from './stønadsvilkår/VilkårContent';
import { ROAHVilkår, Vilkårtype, vilkårtypeTilTekst } from './typer/vilkår';
import { tekstEllerFeil } from '../felles/tekstutils';

export const ROAHVilkårContent: React.FC<{ vilkårsett: ROAHVilkår[] }> = ({ vilkårsett }) => {
    if (vilkårsett.length === 0) {
        return null;
    }

    return (
        <>
            {vilkårsett.map(({ midlertidigBosted, reiser }, index) => (
                <section key={index}>
                    <h2>
                        {tekstEllerFeil(
                            vilkårtypeTilTekst,
                            Vilkårtype.ROAH_MIDLERTIDIG_BOSTED_PERIODE
                        )}
                    </h2>
                    <div className="vilkar-rad-content">
                        <VilkårContent
                            vilkårsett={[midlertidigBosted]}
                            visKantlinje={false}
                            visOverskrift={false}
                        />
                        {reiser.map((reise, reiseIndex) => (
                            <React.Fragment key={reiseIndex}>
                                <VilkårContent
                                    vilkårsett={[reise]}
                                    visKantlinje={true}
                                    visOverskrift={true}
                                />
                            </React.Fragment>
                        ))}
                    </div>
                </section>
            ))}
        </>
    );
};
