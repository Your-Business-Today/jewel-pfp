import { entryPrefix, itemPrefix, leadText, tableEdge } from './blockMarks.js';

/**
 * @typedef {import('./blockMarks.js').NoticeEntry} NoticeEntry
 * @typedef {import('./blockMarks.js').NoticeBlock} NoticeBlock
 */

const blockSeparator = '\n\n';

/** @param {NoticeEntry} entry */
function entryText(entry) {
  const items = (entry.items ?? []).map((item) => `${itemPrefix}${item}`);
  return [`${entryPrefix}${leadText(entry)}`, ...items].join('\n');
}

/** @param {string[]} cells */
function rowText(cells) {
  return `${tableEdge} ${cells.join(` ${tableEdge} `)} ${tableEdge}`;
}

/** @param {NoticeEntry[]} list */
function listText(list) {
  return list.map(entryText).join('\n');
}

/** @param {NonNullable<NoticeBlock['table']>} table */
function tableText({ headings, rows }) {
  return [headings, ...rows].map(rowText).join('\n');
}

/** @param {NoticeBlock} block */
function blockText(block) {
  const { list, table } = block;
  if (list) return listText(list);
  if (table) return tableText(table);
  return leadText(block);
}

/** @param {NoticeBlock[]} blocks */
export function textFromBlocks(blocks) {
  return (blocks ?? []).map(blockText).join(blockSeparator);
}
