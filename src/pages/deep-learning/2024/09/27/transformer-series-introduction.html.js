const target = '/deep-learning/transformer-series-introduction/';

export function GET() {
  return new Response(
    `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta http-equiv="refresh" content="0; url=${target}"><link rel="canonical" href="https://yasserelkaouni.github.io${target}"><meta name="robots" content="noindex"><title>Redirection</title></head><body><p><a href="${target}">Transformer Series</a></p></body></html>`,
    { headers: { 'Content-Type': 'text/html; charset=utf-8' } },
  );
}
