import type { ErrorRequestHandler } from 'express';
export const errorHandler: ErrorRequestHandler = (error: unknown, _req, res, _next) => {
  const detail = error as { status?: number; type?: string };
  const status = detail.status === 413 ? 413 : detail.type === 'entity.parse.failed' ? 400 : 502;
  // Ne pas journaliser corps, email, IP, clé ou détail du fournisseur.
  console.error(JSON.stringify({ event: 'request_failed', status }));
  res.status(status).json({
    code: status === 413 ? 'PAYLOAD_TOO_LARGE' : status === 400 ? 'INVALID_JSON' : 'SERVICE_ERROR',
    message:
      status === 400
        ? 'Le corps JSON est invalide.'
        : status === 413
          ? 'La demande est trop volumineuse.'
          : 'Le service est momentanément indisponible. Aucun succès d’envoi n’a été confirmé.',
  });
};
