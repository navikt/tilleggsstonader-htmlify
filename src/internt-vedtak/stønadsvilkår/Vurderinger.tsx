import { ResultatOgIkon } from './ResultatOgIkon';
import { DelvilkårInternt } from '../typer/vilkår';

export const Vurderinger: React.FC<{ delvilkår: DelvilkårInternt[] }> = ({ delvilkår }) => {
    return (
        <div style={{ marginTop: '16px' }}>
            <h4>Vurderinger</h4>
            <table className="vilkårvurdering-tabell">
                <colgroup>
                    <col style={{ width: '40%' }} />
                    <col style={{ width: '10%' }} />
                    <col style={{ width: '20%' }} />
                    <col style={{ width: '30%' }} />
                </colgroup>
                <thead>
                    <tr>
                        <th>Vurdering</th>
                        <th>Svar</th>
                        <th>Resultat</th>
                        <th>Begrunnelse</th>
                    </tr>
                </thead>
                <tbody>
                    {delvilkår.map((delvilkår) =>
                        delvilkår.vurderinger.map((vurdering, indexVurdering) => (
                            <tr key={indexVurdering}>
                                <td>{vurdering.regel}</td>
                                <td>{vurdering.svar ?? '-'}</td>
                                <td>
                                    {indexVurdering === delvilkår.vurderinger.length - 1 ? (
                                        <ResultatOgIkon
                                            resultat={delvilkår.resultat}
                                            ikonStørrelse={16}
                                        />
                                    ) : (
                                        '-'
                                    )}
                                </td>
                                <td>{vurdering.begrunnelse ?? '-'}</td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
};
