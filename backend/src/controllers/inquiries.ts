import type { Request, Response } from 'express';
import { inquirySchema } from '../config/validation.js';
import { sendInquiry } from '../services/email.js';
export const inquiryController =
  (kind: 'contact' | 'join') => async (req: Request, res: Response) => {
    const parsed = inquirySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        code: 'VALIDATION_ERROR',
        message: 'Vérifiez les champs du formulaire.',
        fields: parsed.error.issues.map((x) => ({
          field: x.path[0],
          message: 'Valeur invalide.',
        })),
      });
      return;
    }
    const elapsed = Date.now() - parsed.data.startedAt;
    if (elapsed < 1500 || elapsed > 86400000) {
      res.status(400).json({
        code: 'ANTISPAM_REJECTED',
        message: 'Veuillez recharger le formulaire et prendre le temps de le compléter.',
      });
      return;
    }
    const result = await sendInquiry(kind, parsed.data);
    if (!result.configured) {
      res.status(503).json({
        code: 'SERVICE_NOT_CONFIGURED',
        message:
          'L’envoi est indisponible : le service de contact n’est pas encore configuré. Votre message n’a pas été envoyé.',
      });
      return;
    }
    res
      .status(200)
      .json({ code: 'SENT', message: 'Votre message a été transmis à l’association.' });
  };
