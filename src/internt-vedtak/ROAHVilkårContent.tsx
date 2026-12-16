import React from 'react';

import { VilkårContent } from './stønadsvilkår/VilkårContent';
import { ROAHVilkår, vilkårtypeTilTekst } from './typer/vilkår';
import { tekstEllerFeil } from '../felles/tekstutils';

export const ROAHVilkårContent: React.FC<{ vilkårsett: ROAHVilkår[] }> = ({ vilkårsett }) => {
    if (vilkårsett.length === 0) {
        return null;
    }

    return (
        <>
            <h2>Vilkår reise ved oppstart, avslutning og hjemreise</h2>
            {vilkårsett.map(({ midlertidigBosted, reiser }, index) => (
                <section key={index}>
                    <h3>{tekstEllerFeil(vilkårtypeTilTekst, midlertidigBosted.type)}</h3>
                    <div className="roah-parent-wrapper">
                        <VilkårContent
                            vilkårsett={[midlertidigBosted]}
                            visKantlinje={false}
                            visOverskrift={false}
                        />
                        {reiser.map((reise, reiseIndex) => (
                            <React.Fragment key={reiseIndex}>
                                <h4>{tekstEllerFeil(vilkårtypeTilTekst, reise.type)}</h4>
                                <div className="roah-reise-wrapper">
                                    <VilkårContent
                                        vilkårsett={[reise]}
                                        visKantlinje={false}
                                        visOverskrift={false}
                                    />
                                </div>
                            </React.Fragment>
                        ))}
                    </div>
                </section>
            ))}
        </>
    );
};
