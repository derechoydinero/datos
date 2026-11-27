#!/usr/bin/env node
// Read-only MCP server over the files in this repository (stdio, JSON-RPC 2.0, no dependencies).
//   node mcp/server.mjs
// Every answer carries its official source, the date read and the licence. Legal information, not legal advice.
import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');

function parseCsv(text) {
  const rows = []; let row = []; let cell = ''; let q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; } else if (c === '"') q = false; else cell += c; }
    else if (c === '"') q = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
    else if (c !== '\r') cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  const [head, ...body] = rows;
  return body.filter((r) => r.length === head.length).map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]])));
}

const figures = parseCsv(read('state-legal-figures/figures.csv'));
const deadlines = parseCsv(read('state-legal-figures/deadlines.csv'));
const settlements = JSON.parse(read('open-settlements/settlements.json'));
const manifest = JSON.parse(read('manifest.json'));
const META = { source: 'Derecho y Dinero, https://derechoydinero.com/', snapshot: manifest.snapshot, licence: 'CC BY 4.0',
  note: 'Legal information, not legal advice. Snapshot: check the official source before relying on a figure or filing a claim.' };
const today = () => new Date().toISOString().slice(0, 10);
const brief = (s) => ({ id: s.id, name: s.name, defendant: s.defendant, category: s.category, claimDeadline: s.claimDeadline,
  officialSite: s.officialSite, claimUrl: s.claimUrl, summary: s.summary, dateRead: s.dateRead,
  page: { es: `https://derechoydinero.com/dinero/acuerdos/${s.id}/`, en: `https://derechoydinero.com/en/money/settlements/${s.id}/` } });

const tools = [
  { name: 'get_state_figures', description: 'Sourced legal figures for one US state (two-letter code, or US), optionally one guide topic. Each figure has its citation, official source URL, quoted words and read date.',
    inputSchema: { type: 'object', properties: { state: { type: 'string' }, topic: { type: 'string', enum: ['work-injury', 'car-accident', 'unpaid-wages', 'eviction', 'immigration', 'wrongful-termination', 'debt-lawsuit'] } }, required: ['state'] },
    run: ({ state, topic }) => figures.filter((f) => f.state === String(state).toUpperCase() && (!topic || f.topic === topic)) },
  { name: 'get_deadline', description: 'Statutory deadline for a state and claim type: pi (personal injury), wd (wrongful death), property (property damage) or charge (state employment-discrimination charge), with the statute cited.',
    inputSchema: { type: 'object', properties: { state: { type: 'string' }, claim_type: { type: 'string', enum: ['pi', 'wd', 'property', 'charge'] } }, required: ['state', 'claim_type'] },
    run: ({ state, claim_type }) => deadlines.filter((d) => d.state === String(state).toUpperCase() && d.claim_type === claim_type) },
  { name: 'search_settlements', description: 'Open US class-action settlements in this snapshot whose deadline has not passed today, optionally filtered by words in the name or defendant, or by category. Spanish and English summaries.',
    inputSchema: { type: 'object', properties: { query: { type: 'string' }, category: { type: 'string' }, lang: { type: 'string', enum: ['es', 'en'] } } },
    run: ({ query, category }) => settlements.filter((s) => s.claimDeadline >= today())
      .filter((s) => !category || s.category === category)
      .filter((s) => !query || JSON.stringify([s.name, s.defendant]).toLowerCase().includes(String(query).toLowerCase())).map(brief) },
  { name: 'get_settlement', description: 'One settlement by id, with the exact quotes from its official site (who is included, deadline, payment, proof) and the page each quote came from.',
    inputSchema: { type: 'object', properties: { id: { type: 'string' } }, required: ['id'] },
    run: ({ id }) => settlements.filter((s) => s.id === id) },
];

const send = (o) => process.stdout.write(`${JSON.stringify({ jsonrpc: '2.0', ...o })}\n`);
readline.createInterface({ input: process.stdin }).on('line', (line) => {
  let msg; try { msg = JSON.parse(line); } catch { return; }
  const { id, method, params } = msg;
  if (id === undefined) return; // notifications need no reply
  if (method === 'initialize') return send({ id, result: { protocolVersion: params?.protocolVersion || '2025-06-18', capabilities: { tools: {} }, serverInfo: { name: 'derechoydinero-datos', version: manifest.snapshot } } });
  if (method === 'ping') return send({ id, result: {} });
  if (method === 'tools/list') return send({ id, result: { tools: tools.map(({ run, ...t }) => ({ ...t, annotations: { readOnlyHint: true, openWorldHint: false } })) } });
  if (method === 'tools/call') {
    const t = tools.find((x) => x.name === params?.name);
    if (!t) return send({ id, error: { code: -32602, message: 'Unknown tool' } });
    const rows = t.run(params.arguments || {});
    return send({ id, result: { content: [{ type: 'text', text: JSON.stringify({ ...META, count: rows.length, results: rows }) }] } });
  }
  send({ id, error: { code: -32601, message: 'Method not found' } });
});
