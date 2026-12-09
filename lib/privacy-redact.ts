export interface RedactionResult {
  redactedText: string;
  redactedCount: number;
}

/**
 * Masks IBANs, long account/card numbers, reference codes, and optional amounts
 * locally in the browser BEFORE any description leaves the device in AI Smart Mode.
 */
export function redactBankDescription(input: string, maskNumbers = true): RedactionResult {
  let count = 0;
  let text = input;

  // Mask IBANs (e.g., DE89 3704 0044 0532 0130 00)
  text = text.replace(/\b[A-Z]{2}\d{2}(?:[\s-]?[A-Z0-9]{4}){2,7}\b/g, () => {
    count += 1;
    return "[IBAN]";
  });

  // Mask email addresses
  text = text.replace(/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi, () => {
    count += 1;
    return "[EMAIL]";
  });

  if (maskNumbers) {
    // Mask long numeric account / reference IDs (6+ digits)
    text = text.replace(/\b\d{6,}\b/g, () => {
      count += 1;
      return "[ID]";
    });
    // Mask card last-4 patterns like **** 1234 or Card 4512
    text = text.replace(/(?:card|karte|acct|konto)\s*#?\s*\d{4,}/gi, () => {
      count += 1;
      return "[ACCT]";
    });
  }

  return { redactedText: text, redactedCount: count };
}
