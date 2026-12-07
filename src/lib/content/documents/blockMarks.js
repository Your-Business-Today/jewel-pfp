/**
 * @typedef {{ lead?: string, text: string, items?: string[] }} NoticeEntry
 * @typedef {{ headings: string[], rows: string[][] }} NoticeTable
 * @typedef {{ lead?: string, text?: string, list?: NoticeEntry[], table?: NoticeTable }} NoticeBlock
 */

export const entryPrefix = '- ';
export const itemPrefix = '  - ';
export const tableEdge = '|';

const leadShape = /^\*\*(.+?)\*\*\s*/;

/** @param {string} line */
export function withLead(line) {
  const match = line.match(leadShape);
  if (!match) return { text: line };
  return { lead: match[1], text: line.slice(match[0].length) };
}

/** @param {{ lead?: string, text?: string }} part */
export function leadText(part) {
  const text = part.text ?? '';
  if (!part.lead) return text;
  const lead = `**${part.lead}**`;
  return text ? `${lead} ${text}` : lead;
}
