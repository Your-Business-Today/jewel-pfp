import { entryPrefix, itemPrefix, tableEdge, withLead } from './blockMarks.js';

/**
 * @typedef {import('./blockMarks.js').NoticeEntry} NoticeEntry
 * @typedef {import('./blockMarks.js').NoticeBlock} NoticeBlock
 */

const blankLines = /\n\s*\n/;
const tableEdges = /^\||\|$/g;

/** @param {string} line */
function cellsOf(line) {
  return line.replace(tableEdges, '').split(tableEdge).map((cell) => cell.trim());
}

/** @param {string[]} lines */
function tableFrom(lines) {
  const [headings, ...rows] = lines.map(cellsOf);
  return { table: { headings, rows } };
}

/** @param {string} line */
function entryFrom(line) {
  const text = line.replace(entryPrefix, '').trim();
  return withLead(text);
}

/**
 * @param {NoticeEntry[]} entries
 * @param {string} line
 */
function addListLine(entries, line) {
  const entry = entries.at(-1);
  if (entry && line.startsWith(itemPrefix)) {
    entry.items = [...(entry.items ?? []), line.slice(itemPrefix.length).trim()];
    return entries;
  }
  const isNewEntry = line.startsWith(entryPrefix) || !entry;
  if (isNewEntry) return [...entries, entryFrom(line)];
  entry.text = `${entry.text} ${line.trim()}`.trim();
  return entries;
}

/** @param {string[]} lines */
function blockFrom(lines) {
  const [firstLine] = lines;
  if (firstLine.startsWith(tableEdge)) return tableFrom(lines);
  if (firstLine.startsWith(entryPrefix)) return { list: lines.reduce(addListLine, /** @type {NoticeEntry[]} */ ([])) };
  return withLead(lines.map((line) => line.trim()).join(' '));
}

/** @param {string} text @returns {NoticeBlock[]} */
export function blocksFromText(text) {
  const chunks = text.split(blankLines).filter((chunk) => chunk.trim());
  return chunks.map((chunk) => blockFrom(chunk.split('\n').map((line) => line.trimEnd())));
}
