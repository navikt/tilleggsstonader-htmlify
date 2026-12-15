import express from 'express';
import type { Request, Response } from 'express';

import { logError, logSecureInfo } from './felles/logger';
import { Stønadstype } from './felles/stønadstype';
import genererInterntVedtakHtml from './internt-vedtak/genererInterntVedtakHtml';
import { InterntVedtak } from './internt-vedtak/typer/interntVedtak';
import { genererKjørelisteHtml } from './kjøreliste/genererKjørelisteHtml';
import { Kjøreliste } from './kjøreliste/typer';
import { genererKjørelisteBehandlingBrev } from './kjøreliste-behandling-brev/genererKjørelisteBehandlingBrev';
import { KjørelisteBehandlingBrevData } from './kjøreliste-behandling-brev/typer';
import { FritekstbrevMedSignatur } from './klage/fritekst/dokumentApiBrev';
import { lagFritekstBrevKlage } from './klage/fritekst/lagFritekstBrevKlage';
import { genererInterntVedtakKlage } from './klage/internt-vedtak/genererInterntVedtakKlage';
import { KlageDokumentData } from './klage/internt-vedtak/klageInterntVedtakTyper';
import genererSøknadHtml from './søknad/genererSøknadHtml';
import { Søknad } from './søknad/typer';

const router = express.Router();
const interntVedtakLogRequest = {
    method: 'POST',
    originalUrl: '/api/internt-vedtak',
    header: () => undefined,
} as unknown as Request;

router.get('/status', (_, res) => {
    res.status(200).end();
});

router.post('/soknad', async (req: Request, res: Response) => {
    const data: Søknad = req.body as Søknad;
    try {
        const html = await genererSøknadHtml(data);
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.end(html);
    } catch (feil) {
        const error = feil as Error;
        logError(`Generering av dokument (pdf) feilet: Sjekk secure-logs`, req);
        logSecureInfo(`Feilet håndtering av ${JSON.stringify(data)}`, req, feil);

        res.status(500).send(`Generering av søknad feilet: ${error.message}`);
        return;
    }
});

router.post('/kjoreliste', async (req: Request, res: Response) => {
    const data: Kjøreliste = req.body as Kjøreliste;
    try {
        const html = genererKjørelisteHtml(data);
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.end(html);
    } catch (feil) {
        const error = feil as Error;
        logError(`Generering av dokument (pdf) feilet: Sjekk secure-logs`, req);
        logSecureInfo(`Feilet håndtering av ${JSON.stringify(data)}`, req, feil);

        res.status(500).send(`Generering av kjøreliste feilet: ${error.message}`);
        return;
    }
});

router.post('/kjoreliste-behandling-brev', async (req: Request, res: Response) => {
    const data = req.body as KjørelisteBehandlingBrevData;
    try {
        const html = genererKjørelisteBehandlingBrev(data);
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.end(html);
    } catch (feil) {
        const error = feil as Error;
        logError(`Generering av dokument (pdf) feilet: Sjekk secure-logs`, req);
        logSecureInfo(`Feilet håndtering av ${JSON.stringify(data)}`, req, feil);

        res.status(500).send(`Generering av kjøreliste feilet: ${error.message}`);
        return;
    }
});

router.post('/internt-vedtak', async (req: Request, res: Response) => {
    const data: InterntVedtak = req.body as InterntVedtak;
    try {
        const html = await genererInterntVedtakHtml(data);
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.end(html);
    } catch (feil) {
        const behandlingId = data?.behandling?.behandlingId;
        const stønadstype = data?.behandling?.stønadstype;
        const loggdetaljer = [
            'INTERNT_VEDTAK_GENERERING_FEILET',
            ...(typeof behandlingId === 'string' &&
            /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
                behandlingId
            )
                ? [`behandlingId=${behandlingId}`]
                : []),
            ...(typeof stønadstype === 'string' &&
            Object.values(Stønadstype).includes(stønadstype as Stønadstype)
                ? [`stønadstype=${stønadstype}`]
                : []),
        ].join(' ');
        logError(loggdetaljer, interntVedtakLogRequest);
        logSecureInfo(loggdetaljer, interntVedtakLogRequest);

        res.status(500).send('Generering av internt vedtak feilet.');
        return;
    }
});

router.post('/klage/fritekst-brev', async (req: Request, res: Response) => {
    const brev = req.body as FritekstbrevMedSignatur;
    try {
        const html = lagFritekstBrevKlage(brev);
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.end(html);
    } catch (feil) {
        const error = feil as Error;
        logError(`Generering av fritekstbrev (pdf) feilet: ${error.message}`, req);
        logSecureInfo(`Generering av fritekstbrev (pdf) feilet: ${error}`, req, feil);
        res.status(500).send(`Generering av avansert dokument (pdf) feilet: ${error.message}`);
    }
});

router.post('/klage/internt-vedtak', async (req: Request, res: Response) => {
    const dokument: KlageDokumentData = req.body as KlageDokumentData;
    try {
        const html = await genererInterntVedtakKlage(dokument);
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.send(html);
    } catch (feil) {
        const error = feil as Error;
        logError(`Generering av internt-vedtak klage feilet: Sjekk secure-logs`, req);
        logSecureInfo('Generering av internt-vedtak klage feilet', req, error);

        res.status(500).send(`Generering av dokument (pdf) feilet: ${error.message}`);
    }
});

export default router;
