import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const pluginRoot = path.resolve(__dirname, '..');

function arg(name, fallback = '') {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : fallback;
}

async function importFirst(candidates) {
  let lastError;
  for (const candidate of candidates) {
    try {
      return await import(candidate);
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError;
}

const sourceArg = arg('--source');
const outArg = arg('--out');
const titleArg = arg('--title');

if (!sourceArg || !outArg) {
  console.error('Usage: node scripts/openops-deck-export.mjs --source adapted.md --out exports/deck-name [--title "Deck title"]');
  process.exit(1);
}

const sourcePath = path.resolve(process.cwd(), sourceArg);
const outDir = path.resolve(process.cwd(), outArg);
const renderDir = path.join(outDir, 'renders');
const assetDir = path.join(outDir, 'assets');

function readField(text, field) {
  const match = text.match(new RegExp(`\\*\\*${field}\\*\\*\\s*:\\s*(.+)|\\*\\*${field}:\\*\\*\\s*(.+)`));
  return match ? (match[1] || match[2]).trim().replace(/^\*\*(.*)\*\*$/, '$1') : '';
}

function readBlockField(text, key) {
  const match = text.match(new RegExp(`\\n\\s*${key}:\\s*"([^"]+)"`));
  return match ? match[1].trim() : '';
}

function readFrontmatterValue(markdown, key) {
  const frontmatter = markdown.match(/^---\n([\s\S]*?)\n---/);
  if (!frontmatter) return '';
  const match = frontmatter[1].match(new RegExp(`^${key}:\\s*(.+)$`, 'm'));
  return match ? match[1].trim().replace(/^["']|["']$/g, '') : '';
}

function readBody(text) {
  const match = text.match(/\*\*Body\*\*\s*:|\*\*Body:\*\*/);
  if (!match) return [];
  const bodyText = text.slice(match.index + match[0].length);
  const end = bodyText.search(/\n\n(?:\*\*|### |---|<!--)/);
  return bodyText
    .slice(0, end >= 0 ? end : undefined)
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => line.startsWith('- ') ? line.slice(2).trim() : line)
    .filter((line) => !line.startsWith('>'));
}

function readSubtitle(text) {
  return readField(text, 'Subtitle').replace(/^\*\*(.*)\*\*$/, '$1');
}

function readHighlight(text) {
  return readField(text, 'Highlight');
}

function readNumberedList(text) {
  const match = text.match(/\*\*Numbered list\*\*\s*:|\*\*Numbered list:\*\*/);
  if (!match) return [];
  const listText = text.slice(match.index + match[0].length);
  const end = listText.search(/\n\n(?:\*\*|---|<!--)/);
  return listText
    .slice(0, end >= 0 ? end : undefined)
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => /^\d+\.\s+/.test(line))
    .map((line) => line.replace(/^\d+\.\s+/, '').replace(/\*\*/g, ''));
}

function readQuote(text) {
  const lines = text
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.startsWith('>'))
    .map((line) => line.replace(/^>\s?/, '').replace(/\*\*/g, ''));
  return lines.join(' ');
}

function readTables(text) {
  const lines = text.split('\n');
  const tables = [];
  for (let i = 0; i < lines.length; i += 1) {
    if (!lines[i].trim().startsWith('|')) continue;
    const block = [];
    while (i < lines.length && lines[i].trim().startsWith('|')) {
      block.push(lines[i]);
      i += 1;
    }
    if (block.length < 2) continue;
    const clean = (row) => row.trim().replace(/^\||\|$/g, '').split('|').map((cell) => cell.trim().replace(/\*\*/g, ''));
    const headers = clean(block[0]);
    const rows = block.slice(2).map(clean).filter((row) => row.length === headers.length);
    tables.push({ headers, rows });
  }
  return tables;
}

function readCards(text) {
  const match = text.match(/\*\*Cards\*\*\s*:|\*\*Cards:\*\*/);
  if (!match) return [];
  const cardsText = text.slice(match.index + match[0].length);
  const end = cardsText.search(/\n\n(?:\*\*Footer\*\*\s*:|\*\*Footer:\*\*|---|<!--)/);
  const section = cardsText.slice(0, end >= 0 ? end : undefined);
  const chunks = section.split(/\n(?=### )/).filter((chunk) => chunk.trim().startsWith('### '));
  return chunks.map((chunk) => {
    const title = (chunk.match(/^###\s+(.+)$/m) || [])[1] || 'Track';
    const bullets = chunk
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.startsWith('- '))
      .map((line) => line.slice(2).replace(/\*\*/g, ''));
    return { title, bullets };
  });
}

function readRows(text) {
  const rows = [];
  const re = /- step:\s*"([^"]+)"\s*\n\s*without:\s*"([^"]+)"\s*\n\s*with:\s*"([^"]+)"/g;
  let match;
  while ((match = re.exec(text))) rows.push([match[1], match[2], match[3]]);
  return rows;
}

function classifySlide(num, pattern, title, chunk) {
  if (num === 1 || pattern === 'COVER') return 'cover';
  if (readTables(chunk).length) return 'table';
  if (readCards(chunk).length >= 2) return 'two';
  if (readQuote(chunk)) return 'quote';
  if (title.includes('How to use')) return 'check';
  if (title.includes('Shared objective')) return 'stat';
  if (title.includes('Risks')) return 'table';
  if (pattern.includes('PANEL_TWO_COL')) return 'two';
  if (pattern.includes('PANEL_PROCESS')) return 'process';
  if (pattern.includes('PANEL_TIMELINE') || title.includes('Proof of Value') || title.includes('Investment')) return 'timeline';
  if (pattern.includes('PANEL_COMPARISON') || title.includes('Workflow')) return 'compare';
  if (pattern.includes('PANEL_CHECKLIST')) return 'check';
  if (pattern.includes('PANEL_NEXT_STEPS')) return 'cta';
  return 'stat';
}

function parseSlides(markdown) {
  const chunks = markdown.split(/\n(?=## Slide \d+\s)/).filter((chunk) => chunk.startsWith('## Slide '));
  return chunks.map((chunk, index) => {
    const heading = chunk.match(/^## Slide (\d+)\s+.\s+(.+)$/m);
    const num = heading ? Number(heading[1]) : index + 1;
    const title = readField(chunk, 'Title') || (heading ? heading[2] : `Slide ${num}`);
    const headline = readField(chunk, 'Headline') || title;
    const body = readBody(chunk);
    const numbered = readNumberedList(chunk);
    const highlight = readHighlight(chunk);
    const subtitle = readSubtitle(chunk);
    const quote = readQuote(chunk);
    const tables = readTables(chunk);
    const cards = readCards(chunk);
    const pattern = readBlockField(chunk, 'pattern');
    const stat = readBlockField(chunk, 'stat') || String(num).padStart(2, '0');
    const statLabel = readBlockField(chunk, 'eyebrow') || (title.includes('Workflow') ? 'WORKFLOW' : 'SIGNAL');
    const sub = readBlockField(chunk, 'sub') || body[0] || '';
    const note = readBlockField(chunk, 'note') || body.slice(1, 3).join(' · ');
    const source = readBlockField(chunk, 'source_note') || '';
    const rows = readRows(chunk);
    const kind = classifySlide(num, pattern, title, chunk);
    return { num, title, headline, body, numbered, highlight, subtitle, quote, tables, cards, pattern, kind, stat, statLabel, sub, note, source, rows };
  });
}

function normalizeDeck(slides) {
  return slides.map((slide) => {
    if (slide.kind === 'cover') {
      return {
        ...slide,
        eyebrow: slide.statLabel || 'OPENOPS PRESENTATION',
        tag: slide.body.join(' '),
      };
    }
    if (slide.kind === 'two') {
      if (slide.cards.length >= 2) {
        return {
          ...slide,
          left: [slide.cards[0].title.toUpperCase(), slide.cards[0].title, slide.cards[0].bullets],
          right: [slide.cards[1].title.toUpperCase(), slide.cards[1].title, slide.cards[1].bullets],
          bottom: slide.subtitle || slide.highlight || 'Two-track plan with an honest fallback.',
        };
      }
      return {
        ...slide,
        left: ['CAPGEMINI', 'FinOps expertise', slide.body.slice(0, 3)],
        right: ['OPENOPS', 'Automation execution', slide.body.slice(3).length ? slide.body.slice(3) : slide.body.slice(0, 3)],
        bottom: 'Capgemini lands the change. OpenOps runs the execution path.',
      };
    }
    if (slide.kind === 'process') {
      return {
        ...slide,
        steps: [
          ['01', 'Trigger', slide.body[0] || 'A trigger fires from existing tools'],
          ['02', 'Enrich', slide.body[1] || 'Business context is added automatically'],
          ['03', 'Approve', slide.body[3] || 'Human approval sits in the messaging tool'],
          ['04', 'Execute', slide.body[4] || 'The action executes through change control'],
        ],
      };
    }
    if (slide.kind === 'timeline') {
      return {
        ...slide,
        phases: slide.title.includes('Investment')
          ? [['01', 'Scope locked', 'Workflows and success KPIs agreed before week one'], ['02', 'KPIs agreed', 'Measurement criteria defined and shared'], ['03', 'Workflows live', 'Automation in production by week three'], ['04', 'Results reported', 'Measured outcomes at week six, ready for decision']]
          : [['WEEK 1', 'Deploy', 'Deploy tooling and integrate stack'], ['WEEK 2', 'Plan', 'Agree priorities and success KPIs'], ['WEEKS 3-5', 'Execute', 'Execute scoped automation workflows'], ['WEEK 6', 'Validate', 'Validate, measure, plan next phase']],
      };
    }
    if (slide.kind === 'compare') {
      return {
        ...slide,
        rows: slide.rows.length ? slide.rows : slide.body.slice(0, 5).map((item, i) => [`Step ${i + 1}`, 'Manual or delayed', item]),
        variant: slide.note || 'Workflow evidence',
        chips: ['owner', 'approval', 'action', 'audit'],
      };
    }
    if (slide.kind === 'check' || slide.kind === 'cta') {
      const items = slide.numbered.length ? slide.numbered : slide.body;
      return {
        ...slide,
        cols: items.slice(0, slide.kind === 'cta' ? 3 : 5).map((item, i) => {
          const labels = slide.kind === 'cta' ? ['Scope', 'Sign', 'Start'] : ['Workflows', 'Measurement', 'Case', 'Audit', 'Roadmap'];
          const match = String(item).match(/^([^:.!?]{3,42})[.:]\s+(.+)$/);
          const label = slide.kind === 'cta'
            ? labels[i] || `Item ${i + 1}`
            : (match ? match[1] : labels[i] || `Item ${i + 1}`);
          const text = slide.kind === 'cta' ? item : (match ? match[2] : item);
          return [String(i + 1).padStart(2, '0'), label, text];
        }),
      };
    }
    if (slide.kind === 'table') {
      return {
        ...slide,
        table: slide.tables[0] || { headers: [], rows: [] },
        sub: slide.subtitle || slide.highlight || slide.body[0] || '',
        note: slide.highlight || '',
      };
    }
    if (slide.kind === 'quote' || slide.quote) {
      return {
        ...slide,
        kind: 'quote',
        body: [slide.quote],
        sub: slide.subtitle || slide.body[0] || '',
        note: slide.highlight || '',
      };
    }
  return slide;
  });
}

function contentSignal(slide) {
  if (slide.kind === 'cover') return slide.headline || slide.tag;
  if (slide.kind === 'two') return slide.left?.[2]?.length && slide.right?.[2]?.length;
  if (slide.kind === 'process') return slide.steps?.length;
  if (slide.kind === 'timeline') return slide.phases?.length;
  if (slide.kind === 'compare') return slide.rows?.length;
  if (slide.kind === 'table') return slide.table?.headers?.length && slide.table?.rows?.length;
  if (slide.kind === 'check' || slide.kind === 'cta') return slide.cols?.length;
  if (slide.kind === 'quote') return slide.body?.[0]?.length;
  return slide.body?.length || slide.sub || slide.note;
}

function validateDeckContent(slides) {
  const missing = slides.filter((slide) => !contentSignal(slide)).map((slide) => `${slide.num}: ${slide.title}`);
  if (missing.length) {
    throw new Error(`Deck content validation failed. Empty rendered content for slide(s): ${missing.join('; ')}`);
  }
}

function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
}

function deckHtml(deckTitle, slides, meta = {}) {
  const client = meta.client || 'client';
  const clientUpper = client.toUpperCase();
  const railLabel = `openops · ${client.toLowerCase()}`;
  const data = JSON.stringify(slides).replace(/</g, '\\u003c');
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(deckTitle)}</title>
<style>
@font-face{font-family:Satoshi;src:url("assets/fonts/satoshi/Satoshi-Bold.otf") format("opentype");font-weight:700 900;font-style:normal;font-display:block}
@font-face{font-family:Satoshi;src:url("assets/fonts/satoshi/Satoshi-Medium.otf") format("opentype");font-weight:500 600;font-style:normal;font-display:block}
@font-face{font-family:Inter;src:url("assets/fonts/inter/Inter-Regular.ttf") format("truetype");font-weight:400;font-style:normal;font-display:block}
@font-face{font-family:Inter;src:url("assets/fonts/inter/Inter-Medium.ttf") format("truetype");font-weight:500;font-style:normal;font-display:block}
@font-face{font-family:Inter;src:url("assets/fonts/inter/Inter-SemiBold.ttf") format("truetype");font-weight:600;font-style:normal;font-display:block}
@font-face{font-family:Inter;src:url("assets/fonts/inter/Inter-Bold.ttf") format("truetype");font-weight:700 800;font-style:normal;font-display:block}
@font-face{font-family:Inter;src:url("assets/fonts/inter/Inter-Black.ttf") format("truetype");font-weight:900;font-style:normal;font-display:block}
:root{--green:#aaff00;--cyan:#58c8b2;--amber:#e9a333;--bg:#0f0f14;--cell:rgba(15,17,22,.72);--line:rgba(255,255,255,.12);--text:#fff;--muted:#a8a8aa;--meta:#8892a4;--head:"Satoshi","Inter",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;--body:"Inter",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
*{box-sizing:border-box}html,body{margin:0;background:#050507;color:var(--text);font-family:var(--body)}.deck{display:grid;gap:24px;padding:24px}.slide{position:relative;width:1920px;height:1080px;overflow:hidden;background:#0f0f14;isolation:isolate}.slide:before{content:"";position:absolute;inset:0;background-image:linear-gradient(90deg,rgba(15,15,20,.94),rgba(15,15,20,.7) 48%,rgba(15,15,20,.28)),url("assets/backgrounds/bg-05.jpg");background-size:cover;z-index:-3}.slide.cover:before{background-image:linear-gradient(90deg,rgba(15,15,20,.88),rgba(15,15,20,.58) 50%,rgba(15,15,20,.18)),url("assets/backgrounds/bg-01.jpg")}.mark{position:absolute;left:80px;top:64px;height:42px;width:auto}.topmeta{position:absolute;right:206px;top:72px;font:600 18px/1 var(--body);color:var(--meta)}.cap{position:absolute;right:24px;top:128px;width:106px;text-align:right;font:800 15px/1 var(--body);letter-spacing:2px;color:#fff}.rail{position:absolute;right:0;top:0;width:154px;height:1080px;border-left:1px solid rgba(255,255,255,.1);background:rgba(0,0,0,.16)}.rail img{position:absolute;top:60px;right:56px;height:42px;width:auto}.rail .vert{position:absolute;right:56px;top:255px;writing-mode:vertical-rl;transform:rotate(180deg);font:500 22px/1.2 var(--head);color:#fff}.rail .page{position:absolute;right:24px;bottom:116px;text-align:right}.rail .page strong{display:block;font:600 44px/1 var(--body);letter-spacing:1.8px;color:var(--green)}.rail .page span{font:500 14px/1 var(--body);color:var(--meta)}.head{position:absolute;left:80px;top:148px;width:1460px}.eyebrow{font:800 15px/1 var(--body);letter-spacing:3px;text-transform:uppercase;color:var(--cyan);margin-bottom:22px}h1{margin:0;font:800 72px/1.04 var(--head);letter-spacing:-1.5px;color:#fff;max-width:1420px}.cover h1{font-size:90px;line-height:.98;max-width:1180px}.lime{color:var(--green)}.tagline{font:400 24px/1.55 var(--body);color:rgba(255,255,255,.75);max-width:710px;margin-top:34px}.foot{position:absolute;left:80px;right:234px;bottom:64px;display:flex;justify-content:space-between;border-top:1px solid var(--line);padding-top:28px;font:700 13px/1 var(--body);letter-spacing:2px;text-transform:uppercase;color:var(--meta)}.panel{position:absolute;left:0;right:154px;bottom:83px;height:576px;display:grid;grid-template-columns:720px 1fr;background:rgba(255,255,255,.1);border-top:1px solid var(--line);border-bottom:1px solid var(--line);gap:1px}.cell{background:var(--cell);padding:40px 48px}.statcell{padding:40px 44px 36px 72px;display:flex;flex-direction:column;justify-content:space-between}.statlabel{font:800 15px/1 var(--body);letter-spacing:2.5px;text-transform:uppercase;color:var(--cyan);text-align:left}.stat{font:900 156px/.9 var(--body);letter-spacing:-5px;color:var(--green);margin-top:16px}.stat.one{font-size:188px}.statsub{font:800 31px/1.15 var(--head);color:#fff;max-width:560px}.note{font:500 18px/1.45 var(--body);color:var(--muted);margin-top:18px}.source{font:400 12px/1.35 var(--body);color:var(--meta);margin-top:14px}.bullets{display:grid;gap:18px;margin-top:8px}.bullet{display:grid;grid-template-columns:24px 1fr;gap:12px;font:400 21px/1.34 var(--body);color:#d8d8da}.bullet:before{content:"-";color:var(--green);font-weight:800}.card .bullets{gap:9px}.card .bullet{font-size:15px;line-height:1.24}.accent{margin-top:auto;font:800 32px/1.15 var(--head);border-top:1px solid var(--line);padding-top:24px}.quote{display:flex;flex-direction:column;justify-content:center;height:100%;padding-right:54px;overflow:hidden}.quote-text{font:650 17px/1.26 var(--body);color:#d8d8da}.quote-text:before{content:"-";color:var(--green);font-weight:900;margin-right:28px}.quote-note{font:800 18px/1.2 var(--head);color:#fff;border-top:1px solid var(--line);margin-top:34px;padding-top:24px}.two{display:grid;grid-template-columns:1fr 64px 1fr;gap:18px}.card,.item,.step,.phase{border:1px solid var(--line);background:rgba(255,255,255,.045);padding:24px}.open,.hot{border-color:rgba(170,255,0,.28);background:rgba(170,255,0,.05)}.card h2,.item h2,.phase h2{font:800 25px/1.08 var(--head);margin:16px 0 14px}.label{font:800 13px/1 var(--body);letter-spacing:2.5px;text-transform:uppercase;color:var(--meta)}.open .label{color:var(--green)}.plus{display:grid;place-items:center;font:900 72px/1 var(--head)}.process,.timeline,.checklist,.cta{display:grid;gap:24px}.process,.timeline{grid-template-columns:repeat(4,1fr)}.step{min-height:325px}.stepnum,.week{font:800 13px/1 var(--body);letter-spacing:2px;color:var(--meta)}.steptitle{font:800 28px/1.1 var(--head);margin:18px 0 14px}.step p,.phase p,.item p{font:400 15px/1.38 var(--body);color:var(--muted);margin:0}.compare{display:grid;grid-template-rows:auto 1fr auto;height:100%;gap:14px}.thead,.row{display:grid;grid-template-columns:160px 1fr 1fr;gap:1px}.thead div{font:800 12px/1 var(--body);letter-spacing:1.5px;text-transform:uppercase;padding:14px 18px;background:rgba(255,255,255,.06)}.thead .bad{color:var(--amber)}.thead .good{color:var(--green)}.row div{padding:15px 18px;background:rgba(255,255,255,.035);font:500 16px/1.28 var(--body);color:var(--muted)}.row .stepname{color:#fff;font-weight:800}.row .good{color:#e6e6e8}.variant{border:1px solid var(--line);background:rgba(255,255,255,.035);padding:16px 18px;font:800 15px/1 var(--body);letter-spacing:1.3px;text-transform:uppercase;color:var(--cyan);display:flex;gap:14px;align-items:center}.chip{border:1px solid rgba(255,255,255,.16);padding:8px 12px;color:#fff;font:700 13px/1 var(--body);letter-spacing:1px}.bar{height:10px;background:rgba(255,255,255,.12);flex:1;position:relative}.bar:after{content:"";position:absolute;left:0;top:0;height:10px;width:34%;background:var(--green)}.checklist{grid-template-columns:repeat(5,1fr)}.cta{grid-template-columns:repeat(3,1fr)}.item{min-height:330px;overflow:hidden}.item .num{font:900 52px/.9 var(--body);color:var(--green);letter-spacing:-2px}.datebox{position:absolute;left:528px;bottom:130px;border:1px solid rgba(88,200,178,.35);padding:16px 28px;font:800 18px/1 var(--body);letter-spacing:2px;text-transform:uppercase;color:var(--cyan)}.tablewrap{height:100%;display:flex;flex-direction:column;gap:14px}.table-title{font:800 20px/1.12 var(--head);color:#fff}.datatable{width:100%;border-collapse:collapse;table-layout:fixed}.datatable th{font:800 8.5px/1.1 var(--body);letter-spacing:.8px;text-transform:uppercase;color:var(--cyan);background:rgba(255,255,255,.06);padding:6px 6px;text-align:left;border:1px solid rgba(255,255,255,.08)}.datatable td{font:500 9px/1.12 var(--body);color:#d7d7d9;background:rgba(255,255,255,.03);padding:6px 6px;border:1px solid rgba(255,255,255,.07);vertical-align:top}.datatable tr:nth-child(even) td{background:rgba(255,255,255,.045)}.table-note{font:500 12px/1.25 var(--body);color:var(--muted);margin-top:auto}
</style>
<style>
.panel.free{background:transparent;border-top:0;border-bottom:0;gap:0}
.panel.free .two{height:100%;grid-template-columns:1fr 72px 1fr;gap:30px;padding:0 82px}
.panel.free .plus{align-self:center}
.panel.free .card{min-height:100%;padding:28px 32px;background:rgba(15,17,22,.64);border-color:rgba(255,255,255,.16);overflow:hidden}
.panel.free .card h2{font-size:29px;line-height:1.06;margin:14px 0 18px}
.panel.free .card .bullet{font-size:14.5px;line-height:1.23}
.panel.free .card .bullets{gap:10px}
.checklist{grid-template-columns:repeat(3,1fr);height:100%;align-items:stretch;gap:28px}
.checklist .item{min-height:0;height:100%;padding:38px 38px;display:grid;grid-template-rows:auto auto 1fr}
.checklist .item .num{font-size:76px;margin-bottom:28px}
.checklist .item h2{font-size:34px;line-height:1.05;margin:0 0 22px}
.checklist .item p{font-size:20px;line-height:1.32}
.quote{justify-content:flex-start;padding:14px 30px 0 0}
.quote-text{font-size:15px;line-height:1.25;columns:2;column-gap:42px;orphans:3;widows:3}
.quote-text:before{display:inline-block;margin-right:18px}
.quote-note{font-size:17px;line-height:1.2;margin-top:20px;padding-top:18px}
.tablepanel{grid-template-columns:1fr;height:576px;bottom:83px;background:transparent;border:0}
.tableboard{display:grid;grid-template-columns:390px 1fr;gap:26px;height:100%;padding:0 72px;background:transparent}
.tablebrief{display:flex;flex-direction:column;justify-content:space-between;background:rgba(15,17,22,.72);border:1px solid rgba(255,255,255,.12);padding:28px 30px}
.tablebrief .kicker{font:800 13px/1 var(--body);letter-spacing:2.5px;text-transform:uppercase;color:var(--cyan)}
.tablebrief .big{font:900 104px/.86 var(--body);letter-spacing:-4px;color:var(--green)}
.tablebrief .brieftext{font:800 25px/1.14 var(--head);color:#fff}
.tablebrief .briefnote{font:500 13px/1.34 var(--body);color:var(--muted)}
.milestones{display:grid;grid-auto-rows:minmax(0,1fr);gap:8px;min-width:0}
.mrow{display:grid;grid-template-columns:42px minmax(0,1.35fr) 174px 90px 50px minmax(0,.82fr);gap:10px;align-items:center;background:rgba(15,17,22,.70);border:1px solid rgba(255,255,255,.10);padding:8px 12px;min-height:0}
.mrow .idx{font:900 22px/.9 var(--body);color:var(--green)}
.mrow .mname{font:800 13.5px/1.18 var(--body);color:#fff}
.mrow .mowner,.mrow .mnote{font:600 11px/1.18 var(--body);color:#bfc0c4}
.mrow .mdate{font:800 13px/1 var(--body);color:var(--cyan)}
.mrow .mstatus{font:800 18px/1 var(--body);color:#fff;text-align:center}
.mrow.headrow{grid-auto-rows:auto;background:rgba(255,255,255,.055)}
.mrow.headrow div{font:800 10px/1 var(--body);letter-spacing:1.6px;text-transform:uppercase;color:var(--cyan)}
</style></head><body><main class="deck" id="deck"></main><script>
const slides=${data};
const client=${JSON.stringify(clientUpper)};
const railLabel=${JSON.stringify(railLabel)};
function chrome(n,total=slides.length){return '<img class="mark" src="assets/logos/openOps_logo_inline_white.svg"><div class="topmeta">V.1 · 2026</div><div class="cap">'+client+'</div><aside class="rail"><img src="assets/logos/openOps_logo_icon_white.svg"><div class="vert">'+railLabel+'</div><div class="page"><strong>'+String(n).padStart(2,'0')+'</strong><span>/'+String(total).padStart(2,'0')+'</span></div></aside>'}
function bullets(items){return '<div class="bullets">'+(items||[]).map(x=>'<div class="bullet">'+x+'</div>').join('')+'</div>'}
function statLeft(s){return '<div class="cell statcell"><div><div class="statlabel">'+(s.statLabel||'SIGNAL')+'</div><div class="stat '+(String(s.stat).length===1?'one':'')+'">'+s.stat+'</div></div><div><div class="statsub">'+(s.sub||'')+'</div><div class="note">'+(s.note||'')+'</div>'+(s.source?'<div class="source">'+s.source+'</div>':'')+'</div></div>'}
function wrap(s,n,body,cls=''){return '<section class="slide '+cls+'" data-slide="'+String(n).padStart(2,'0')+'">'+chrome(n)+body+'</section>'}
function tableBoard(s,n){
  const headers=s.table.headers||[];
  const findCol=(patterns,fallback)=>{const idx=headers.findIndex(h=>patterns.some(p=>String(h).toLowerCase().includes(p)));return idx>=0?idx:fallback;};
  const milestoneCol=findCol(['milestone','decision criterion','risk'],1);
  const ownerCol=findCol(['openops owner','openops signer','mitigation owner'],2);
  const dateCol=findCol(['target date','date signed','date'],4);
  const statusCol=findCol(['status'],5);
  const noteCol=findCol(['notes','informa owner','informa signer'],6);
  const rows=s.table.rows||[];
  const maxRows=n===5?6:(n===6?5:5);
  const shown=rows.slice(0,maxRows);
  const hidden=Math.max(0,rows.length-shown.length);
  const hiddenNote=hidden?(' Showing '+shown.length+' of '+rows.length+' source rows; full table remains in Markdown.'):('');
  const rowHtml=shown.map((r,i)=>'<div class="mrow"><div class="idx">'+(r[0]||String(i+1))+'</div><div class="mname">'+(r[milestoneCol]||'')+'</div><div class="mowner">'+(r[ownerCol]||'')+'</div><div class="mdate">'+(r[dateCol]||'')+'</div><div class="mstatus">'+(r[statusCol]||'')+'</div><div class="mnote">'+(r[noteCol]||'')+'</div></div>').join('');
  return '<div class="tableboard"><div class="tablebrief"><div><div class="kicker">PLAN</div><div class="big">'+String(n).padStart(2,"0")+'</div></div><div><div class="brieftext">'+(s.sub||s.title)+'</div><div class="briefnote">'+(s.note||'Full source remains in Markdown and speaker notes.')+hiddenNote+'</div></div></div><div class="milestones"><div class="mrow headrow"><div>#</div><div>Milestone / gate</div><div>OpenOps owner</div><div>Date</div><div>Status</div><div>Notes</div></div>'+rowHtml+'</div></div>';
}
function render(s,i){
  const n=i+1;
  if(s.kind==='cover')return wrap(s,n,'<div class="head"><div class="eyebrow">'+(s.eyebrow||'OPENOPS PRESENTATION')+'</div><h1>'+s.headline.replace('OpenOps','<span class="lime">OpenOps</span>')+'</h1><p class="tagline">'+(s.tag||'')+'</p></div><div class="foot"><span>'+s.title+' - powered by OpenOps</span><span>Customer-shareable · 2026</span></div>','cover');
  if(s.kind==='two')return wrap(s,n,'<div class="head"><div class="eyebrow">'+s.title.toUpperCase()+'</div><h1>'+s.headline+'</h1></div><div class="panel free" style="grid-template-columns:1fr"><div class="two"><div class="card"><div class="label">'+s.left[0]+'</div><h2>'+s.left[1]+'</h2>'+bullets(s.left[2])+'</div><div class="plus">+</div><div class="card open"><div class="label">'+s.right[0]+'</div><h2>'+s.right[1]+'</h2>'+bullets(s.right[2])+'</div></div></div>');
  if(s.kind==='process')return wrap(s,n,'<div class="head"><div class="eyebrow">THE WORKFLOW PATTERN</div><h1>'+s.headline+'</h1></div><div class="panel" style="grid-template-columns:1fr"><div class="cell"><div class="process">'+s.steps.map((x,j)=>'<div class="step '+(j===2?'hot':'')+'"><div class="stepnum">'+x[0]+'</div><div class="steptitle">'+x[1]+'</div><p>'+x[2]+'</p></div>').join('')+'</div><div class="accent">Every action is logged, owned, and auditable.</div></div></div>');
  if(s.kind==='timeline')return wrap(s,n,'<div class="head"><div class="eyebrow">'+s.title.toUpperCase()+'</div><h1>'+s.headline+'</h1></div><div class="panel">'+statLeft(s)+'<div class="cell"><div class="timeline">'+s.phases.map((x,j)=>'<div class="phase '+(j>1?'hot':'')+'"><div class="week">'+x[0]+'</div><h2>'+x[1]+'</h2><p>'+x[2]+'</p></div>').join('')+'</div></div></div>');
  if(s.kind==='compare')return wrap(s,n,'<div class="head"><div class="eyebrow">'+s.title.toUpperCase()+'</div><h1>'+s.headline+'</h1></div><div class="panel">'+statLeft({stat:s.stat,statLabel:"WORKFLOW",sub:s.sub,note:s.note,source:s.source})+'<div class="cell compare"><div class="thead"><div>Step</div><div class="bad">Without OpenOps</div><div class="good">With OpenOps</div></div><div>'+s.rows.map(r=>'<div class="row"><div class="stepname">'+r[0]+'</div><div>'+r[1]+'</div><div class="good">'+r[2]+'</div></div>').join('')+'</div><div class="variant">'+s.variant+'<div class="bar"></div>'+s.chips.map(c=>'<span class="chip">'+c+'</span>').join('')+'</div></div></div>');
  if(s.kind==='table')return wrap(s,n,'<div class="head"><div class="eyebrow">'+s.title.toUpperCase()+'</div><h1>'+s.headline+'</h1></div><div class="panel tablepanel">'+tableBoard(s,n)+'</div>');
  if(s.kind==='check')return wrap(s,n,'<div class="head"><div class="eyebrow">'+s.title.toUpperCase()+'</div><h1>'+s.headline+'</h1></div><div class="panel" style="grid-template-columns:1fr"><div class="cell"><div class="checklist">'+s.cols.map(c=>'<div class="item"><div class="num">'+c[0]+'</div><h2>'+c[1]+'</h2><p>'+c[2]+'</p></div>').join('')+'</div></div></div>');
  if(s.kind==='quote')return wrap(s,n,'<div class="head"><div class="eyebrow">'+s.title.toUpperCase()+'</div><h1>'+s.headline+'</h1></div><div class="panel">'+statLeft(s)+'<div class="cell"><div class="quote"><div class="quote-text">'+(s.body?.[0]||'')+'</div><div class="quote-note">'+(s.sub||s.note||'')+'</div></div></div></div>');
  if(s.kind==='cta')return wrap(s,n,'<div class="head"><div class="eyebrow">NEXT STEPS</div><h1>'+s.headline+'</h1></div><div class="panel" style="grid-template-columns:1fr"><div class="cell"><div class="cta">'+s.cols.map((c,j)=>'<div class="item '+(j===2?'open':'')+'"><div class="num">'+c[0]+'</div><h2>'+c[1]+'</h2><p>'+c[2]+'</p></div>').join('')+'</div></div></div><div class="datebox">[DATE TBD - LETS PUT A DATE ON THE CALENDAR]</div>');
  return wrap(s,n,'<div class="head"><div class="eyebrow">'+s.title.toUpperCase()+'</div><h1>'+s.headline+'</h1></div><div class="panel">'+statLeft(s)+'<div class="cell" style="display:flex;flex-direction:column">'+bullets(s.body)+'<div class="accent">'+(s.body?.[s.body.length-1]||s.note||'')+'</div></div></div>');
}
document.getElementById('deck').innerHTML=slides.map(render).join('');
</script></body></html>`;
}

async function copyAsset(rel) {
  const src = path.join(pluginRoot, 'skills/openops-design/assets', rel);
  const dst = path.join(assetDir, rel);
  await fs.mkdir(path.dirname(dst), { recursive: true });
  await fs.copyFile(src, dst);
}

async function main() {
  const markdown = await fs.readFile(sourcePath, 'utf8');
  const parsed = normalizeDeck(parseSlides(markdown));
  validateDeckContent(parsed);
  const deckTitle = titleArg || readFrontmatterName(markdown) || 'OpenOps Deck';
  const client = readFrontmatterValue(markdown, 'customer') || readFrontmatterValue(markdown, 'partner') || 'client';

  await fs.mkdir(outDir, { recursive: true });
  await fs.mkdir(renderDir, { recursive: true });
  await copyAsset('logos/openOps_logo_inline_white.svg');
  await copyAsset('logos/openOps_logo_icon_white.svg');
  await copyAsset('backgrounds/bg-01.jpg');
  await copyAsset('backgrounds/bg-05.jpg');
  await copyAsset('fonts/satoshi/Satoshi-Bold.otf');
  await copyAsset('fonts/satoshi/Satoshi-Medium.otf');
  await copyAsset('fonts/inter/Inter-Regular.ttf');
  await copyAsset('fonts/inter/Inter-Medium.ttf');
  await copyAsset('fonts/inter/Inter-SemiBold.ttf');
  await copyAsset('fonts/inter/Inter-Bold.ttf');
  await copyAsset('fonts/inter/Inter-Black.ttf');

  const htmlPath = path.join(outDir, 'deck.html');
  await fs.writeFile(path.join(outDir, 'deck-data.json'), JSON.stringify({ title: deckTitle, source: sourcePath, slides: parsed }, null, 2));
  await fs.writeFile(htmlPath, deckHtml(deckTitle, parsed, { client }));

  const playwright = await importFirst(['playwright', pathToFileURL(path.resolve(pluginRoot, '../../_archive/misc/node_modules/playwright/index.js')).href]);
  const pptxModule = await importFirst(['pptxgenjs', pathToFileURL(path.resolve(pluginRoot, '../../capgemini-deck/node_modules/pptxgenjs/dist/pptxgen.cjs.js')).href]);
  const { chromium } = playwright.default || playwright;
  const PptxGenJS = pptxModule.default || pptxModule;

  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 2 });
  const page = await context.newPage();
  await page.goto(pathToFileURL(htmlPath).href);
  await page.waitForLoadState('networkidle');
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  const layoutIssues = await page.evaluate(() => {
    const issues = [];
    for (const slide of document.querySelectorAll('.slide')) {
      const slideId = slide.dataset.slide;
      const panel = slide.querySelector('.panel');
      if (panel && !panel.textContent.trim()) issues.push(`Slide ${slideId}: empty panel text`);
      if (panel && !panel.classList.contains('tablepanel') && panel.scrollHeight > panel.clientHeight + 3) issues.push(`Slide ${slideId}: panel text overflows vertically`);
      const stat = slide.querySelector('.stat');
      const statLabel = slide.querySelector('.statlabel');
      if (stat && statLabel) {
        const statBox = stat.getBoundingClientRect();
        const labelBox = statLabel.getBoundingClientRect();
        if (Math.abs(labelBox.left - statBox.left) > 3) issues.push(`Slide ${slideId}: stat label not left-aligned`);
      }
      for (const el of slide.querySelectorAll('.cell > *')) {
        if (el.parentElement.classList.contains('statcell')) continue;
        const box = el.getBoundingClientRect();
        const parent = el.parentElement.getBoundingClientRect();
        if (box.bottom > parent.bottom + 3 || box.right > parent.right + 3) {
          issues.push(`Slide ${slideId}: ${el.className || el.tagName} overflows its cell`);
        }
        if (el.scrollHeight > el.clientHeight + 3 || el.scrollWidth > el.clientWidth + 3) {
          issues.push(`Slide ${slideId}: ${el.className || el.tagName} has clipped text`);
        }
      }
    }
    return issues;
  });
  if (layoutIssues.length) {
    throw new Error(`Deck layout validation failed:\n${layoutIssues.join('\n')}`);
  }
  const slideEls = await page.$$('.slide');
  const renderFiles = [];
  for (let i = 0; i < slideEls.length; i += 1) {
    const file = path.join(renderDir, `${String(i + 1).padStart(2, '0')}.png`);
    await slideEls[i].screenshot({ path: file, omitBackground: false });
    renderFiles.push(file);
    console.log(`rendered ${path.relative(outDir, file)}`);
  }
  await browser.close();

  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_WIDE';
  pptx.author = 'OpenOps';
  pptx.company = 'OpenOps';
  pptx.title = deckTitle;
  pptx.subject = 'OpenOps deck export';
  pptx.defineSlideMaster({ title: 'OpenOps', background: { fill: '0F0F14' }, objects: [] });
  for (let i = 0; i < renderFiles.length; i += 1) {
    const slide = pptx.addSlide({ masterName: 'OpenOps' });
    slide.addImage({ path: renderFiles[i], x: 0, y: 0, w: 13.333, h: 7.5 });
    slide.addNotes(`Source Markdown: ${sourcePath}\nHTML: ${htmlPath}\nSlide ${String(i + 1).padStart(2, '0')} / ${String(renderFiles.length).padStart(2, '0')}`);
  }
  const pptxPath = path.join(outDir, 'deck.pptx');
  await pptx.writeFile({ fileName: pptxPath });

  const sourceRequired = (markdown.match(/source required|sources required|source package/gi) || []).length;
  const report = [
    '# OpenOps Deck Export Report',
    '',
    `Source: ${sourcePath}`,
    `Output: ${outDir}`,
    `Slides: ${parsed.length}`,
    `Rendered PNGs: ${renderFiles.length}`,
    `PPTX: ${pptxPath}`,
    `Source-required callouts found: ${sourceRequired}`,
    '',
    'Validation:',
    `- Slide count match: ${parsed.length === renderFiles.length ? 'pass' : 'fail'}`,
    '- Parsed content present on every slide: pass',
    '- Browser layout checks: pass',
    '- Stat label alignment: pass',
    '- PNG target size: 3840 x 2160 via Playwright 2x DPR',
    '- HTML is canonical visual source',
    '- PPTX is image-based for fidelity',
    '',
  ].join('\n');
  await fs.writeFile(path.join(outDir, 'export-report.md'), report);
  console.log(`wrote ${pptxPath}`);
}

function readFrontmatterName(markdown) {
  const match = markdown.match(/^---[\s\S]*?\nname:\s*(.+)\n[\s\S]*?---/);
  return match ? match[1].trim() : '';
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
