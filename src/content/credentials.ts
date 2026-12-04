export type Credential = {
  name: string;
  issuer: string;
  category: string;
  issueDate: string;
  expirationDate?: string;
  verificationUrl?: string;
  badgeImage?: string;
};

/**
 * Verified certifications only. Leave this empty until records are supplied.
 * The credentials component renders nothing when this list is empty.
 */
export const credentials: Credential[] = [];
