/**
 * Official contact and bank details. Defined once here and used by the footer,
 * contact page, donate page and JSON-LD. Change them only in this file.
 */

export const officialName = "The Young and Gifted Youth Development Initiative";

/** Corporate Affairs Commission (CAC) registration number. */
export const rcNumber = "7389452";

export const phone = {
  /** Human-readable form shown on the site. */
  display: "+234 906 530 1516",
  /** Use in links: href={phone.href} */
  href: "tel:+2349065301516",
  /** E.164 form for structured data. */
  e164: "+2349065301516",
} as const;

export const bankAccount = {
  accountName: officialName,
  bankName: "UBA (United Bank for Africa)",
  accountNumber: "1028784112",
} as const;
