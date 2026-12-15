import React from 'react';

import { renderToStaticMarkup } from 'react-dom/server';

import Behandling from './Behandling';
import { BeregningsresultatContent } from './beregningsresultat/BeregningsresultatContent';
import interntVedtakCss from './interntVedtakCss';
import { RammevedtakContent } from './RammevedtakContent';
import { ROAHContent } from './ROAHContent';
import { VilkårContent } from './stønadsvilkår/VilkårContent';
import Søknadsinformasjon from './Søknadsinformasjon';
import { InterntVedtak } from './typer/interntVedtak';
import { VedtakContent } from './VedtakContent';
import VedtaksperioderContent from './VedtaksperioderContent';
import { VilkårperioderContent } from './vilkårperioder/VilkårperioderContent';
import { formaterNorskDato } from '../felles/datoFormat';
import { HtmlLang } from '../felles/HtmlLang';
import { NavSvg } from '../felles/nav_svg';
import { tittelInterntVedtak } from '../felles/stønadstype';

const asyncHtml = (data: InterntVedtak) => (
    <html lang={HtmlLang.NB}>
        <head>
            <meta httpEquiv="content-type" content="text/html; charset=utf-8" />
            <style type="text/css" dangerouslySetInnerHTML={{ __html: interntVedtakCss }} />
            <title>{tittelInterntVedtak(data.behandling.stønadstype)}</title>
        </head>
        <body className={'body'}>
            <div className={'header'}>
                <div className={'ikon-og-dato'}>
                    {NavSvg}
                    <p>{formaterNorskDato(data.behandling.vedtakstidspunkt)}</p>
                </div>
            </div>
            <Behandling behandling={data.behandling} />
            <Søknadsinformasjon søknad={data.søknad} />
            <VilkårperioderContent
                navn={'Målgrupper'}
                perioder={data.målgrupper}
                stønadstype={data.behandling.stønadstype}
            />
            <VilkårperioderContent
                navn={'Aktiviteter'}
                perioder={data.aktiviteter}
                stønadstype={data.behandling.stønadstype}
            />
            <VilkårContent vilkårsett={data.vilkår} />
            <ROAHContent
                vilkårsett={data.roahVilkår ?? []}
                slettedeReiser={data.roahSlettedeReiser ?? []}
            />
            <VedtaksperioderContent perioder={data.vedtaksperioder} />
            <RammevedtakContent rammevedtak={data.rammevedtakPrivatBil} />
            <BeregningsresultatContent beregningsresultat={data.beregningsresultat} />
            <VedtakContent vedtak={data.vedtak} />
        </body>
    </html>
);

const genererInterntVedtakHtml = async (data: InterntVedtak): Promise<string> =>
    renderToStaticMarkup(asyncHtml(data));
export default genererInterntVedtakHtml;
