// OpenOps Bridge — Figma Plugin (sandbox worker)
// Purpose: extract OpenOps design tokens + text styles; bridge MCP via WebSocket.

var PLUGIN_VERSION = '1.0.0';

figma.showUI(__html__, { width: 320, height: 180, visible: true, themeColors: false });

// ─── helpers ────────────────────────────────────────────────────────────────

function toHex2(v) {
  return Math.round(Math.max(0, Math.min(1, v)) * 255).toString(16).padStart(2, '0');
}
function rgbToHex(r, g, b) {
  return '#' + toHex2(r) + toHex2(g) + toHex2(b);
}
function rgbaToHex8(r, g, b, a) {
  return '#' + toHex2(r) + toHex2(g) + toHex2(b) + toHex2(a);
}
function fontWeightNum(style) {
  if (!style) return 400;
  var s = style.toLowerCase();
  if (s.includes('thin'))                            return 100;
  if (s.includes('extralight') || s.includes('extra light')) return 200;
  if (s.includes('light'))                           return 300;
  if (s.includes('medium'))                          return 500;
  if (s.includes('semibold') || s.includes('demi')) return 600;
  if (s.includes('extrabold') || s.includes('ultra bold')) return 800;
  if (s.includes('black') || s.includes('heavy'))   return 900;
  if (s.includes('bold'))                            return 700;
  return 400;
}
function toCssName(figmaName) {
  return '--' + figmaName.toLowerCase()
    .replace(/\//g, '-')
    .replace(/[^a-z0-9-]/g, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^-|-$/g, '');
}
function reply(requestId, type, payload) {
  var msg = Object.assign({ type: type, requestId: requestId }, payload);
  figma.ui.postMessage(msg);
}

// ─── message router ─────────────────────────────────────────────────────────

figma.ui.on('message', async function(msg) {
  if (!msg || !msg.type) return;
  var rid = msg.requestId;

  switch (msg.type) {

    // ── file identity ────────────────────────────────────────────────────────
    case 'GET_FILE_INFO': {
      reply(rid, 'GET_FILE_INFO_RESULT', {
        success: true,
        fileInfo: {
          name: figma.root.name,
          id: figma.fileKey || 'local',
          currentPage: figma.currentPage.name,
          pageCount: figma.root.children.length,
          pluginVersion: PLUGIN_VERSION
        }
      });
      break;
    }

    // ── arbitrary code execution (used by figma_execute) ────────────────────
    case 'EXECUTE_CODE': {
      try {
        var fn = new Function('figma', 'return (async function() {\n' + msg.code + '\n})()');
        var result = await fn(figma);
        reply(rid, 'EXECUTE_CODE_RESULT', { success: true, result: result });
      } catch (e) {
        reply(rid, 'EXECUTE_CODE_RESULT', { success: false, error: e.message });
      }
      break;
    }

    // ── OpenOps: color + spacing tokens ────────────────────────────────────
    case 'GET_OPENOPS_TOKENS': {
      try {
        var collections = await figma.variables.getLocalVariableCollectionsAsync();
        var allVars     = await figma.variables.getLocalVariablesAsync();

        var colors  = [];
        var spacing = [];

        for (var i = 0; i < allVars.length; i++) {
          var v    = allVars[i];
          var coll = collections.find(function(c) { return c.id === v.variableCollectionId; });
          if (!coll) continue;
          var modeId = coll.modes[0].modeId;
          var val    = v.valuesByMode[modeId];
          var cssVar = toCssName(v.name);

          if (v.resolvedType === 'COLOR' && val && val.r !== undefined) {
            var a   = (val.a !== undefined) ? val.a : 1;
            var hex = a < 1 ? rgbaToHex8(val.r, val.g, val.b, a) : rgbToHex(val.r, val.g, val.b);
            colors.push({ name: v.name, cssVar: cssVar, hex: hex, alpha: a, collection: coll.name });
          } else if (v.resolvedType === 'FLOAT' && typeof val === 'number') {
            spacing.push({ name: v.name, cssVar: cssVar, value: val, collection: coll.name });
          }
        }

        // Build CSS block
        var cssLines = [':root {'];
        colors.forEach(function(c)  { cssLines.push('  ' + c.cssVar + ': ' + c.hex + ';'); });
        spacing.forEach(function(s) { cssLines.push('  ' + s.cssVar + ': ' + s.value + 'px;'); });
        cssLines.push('}');

        reply(rid, 'GET_OPENOPS_TOKENS_RESULT', {
          success: true,
          data: { colors: colors, spacing: spacing, css: cssLines.join('\n') }
        });
      } catch (e) {
        reply(rid, 'GET_OPENOPS_TOKENS_RESULT', { success: false, error: e.message });
      }
      break;
    }

    // ── OpenOps: text styles as type scale ──────────────────────────────────
    case 'GET_OPENOPS_TEXT_STYLES': {
      try {
        var styles = await figma.getLocalTextStylesAsync();
        var data   = styles.map(function(s) {
          var lh  = s.lineHeight;
          var ls  = s.letterSpacing;
          var lhV = lh  && lh.unit  === 'PERCENT' ? (lh.value  / 100).toFixed(2)
                  : lh  && lh.value  !== undefined ? lh.value  + 'px' : 'auto';
          var lsV = ls  && ls.value !== 0
                  ? (ls.unit === 'PERCENT' ? (ls.value / 100).toFixed(3) + 'em' : ls.value + 'px')
                  : '0';
          return {
            name:         s.name,
            id:           s.id,
            fontFamily:   s.fontName && s.fontName.family,
            fontStyle:    s.fontName && s.fontName.style,
            fontWeight:   fontWeightNum(s.fontName && s.fontName.style),
            fontSize:     s.fontSize,
            lineHeight:   lhV,
            letterSpacing: lsV
          };
        });
        reply(rid, 'GET_OPENOPS_TEXT_STYLES_RESULT', { success: true, data: data });
      } catch (e) {
        reply(rid, 'GET_OPENOPS_TEXT_STYLES_RESULT', { success: false, error: e.message });
      }
      break;
    }

    // ── variables refresh (used by MCP figma_get_variables) ─────────────────
    case 'REFRESH_VARIABLES': {
      try {
        var colls = await figma.variables.getLocalVariableCollectionsAsync();
        var vars  = await figma.variables.getLocalVariablesAsync();
        var data  = {
          collections: colls.map(function(c) {
            return { id: c.id, name: c.name, modes: c.modes, variableIds: c.variableIds };
          }),
          variables: vars.map(function(v) {
            return { id: v.id, name: v.name, resolvedType: v.resolvedType,
              variableCollectionId: v.variableCollectionId,
              valuesByMode: v.valuesByMode, scopes: v.scopes };
          })
        };
        figma.ui.postMessage({ type: 'VARIABLES_DATA', data: data });
        reply(rid, 'REFRESH_VARIABLES_RESULT', { success: true });
      } catch (e) {
        reply(rid, 'REFRESH_VARIABLES_RESULT', { success: false, error: e.message });
      }
      break;
    }

    // ── Enforce design-system tokens on nodes ───────────────────────────────
    case 'ENFORCE_TOKENS': {
      try {
        var colls   = await figma.variables.getLocalVariableCollectionsAsync();
        var allVars = await figma.variables.getLocalVariablesAsync();

        // Index variables by id for alias resolution
        var varById = {};
        for (var i = 0; i < allVars.length; i++) varById[allVars[i].id] = allVars[i];

        // Resolve alias chains to a concrete value (max 8 hops)
        function resolveVal(v, depth) {
          if (!v || depth > 8) return null;
          var coll = colls.find(function(c) { return c.id === v.variableCollectionId; });
          if (!coll) return null;
          var val = v.valuesByMode[coll.modes[0].modeId];
          if (val && val.type === 'VARIABLE_ALIAS') {
            return resolveVal(varById[val.id], (depth || 0) + 1);
          }
          return val;
        }

        var colorLookup   = []; // {r,g,b,a, variable}
        var spacingLookup = {}; // exact float → variable

        for (var i = 0; i < allVars.length; i++) {
          var v   = allVars[i];
          var val = resolveVal(v, 0);
          if (!val) continue;

          if (v.resolvedType === 'COLOR' && val.r !== undefined) {
            colorLookup.push({
              r: val.r, g: val.g, b: val.b,
              a: val.a !== undefined ? val.a : 1,
              variable: v
            });
          } else if (v.resolvedType === 'FLOAT' && typeof val === 'number') {
            if (spacingLookup[val] === undefined) spacingLookup[val] = v;
          }
        }

        // Colour match with tolerance — includes alpha channel
        function findColorVar(r, g, b, a) {
          var alpha = (a !== undefined) ? a : 1;
          for (var k = 0; k < colorLookup.length; k++) {
            var t = colorLookup[k];
            if (Math.abs(t.r - r) < 0.004 &&
                Math.abs(t.g - g) < 0.004 &&
                Math.abs(t.b - b) < 0.004 &&
                Math.abs(t.a - alpha) < 0.004) {
              return t.variable;
            }
          }
          return null;
        }

        function hexOf(r, g, b) {
          function h(v) { return Math.round(v*255).toString(16).padStart(2,'0'); }
          return '#' + h(r) + h(g) + h(b);
        }

        var SPACING_FIELDS = ['paddingTop','paddingRight','paddingBottom','paddingLeft',
                              'itemSpacing','counterAxisSpacing','cornerRadius',
                              'topLeftRadius','topRightRadius','bottomRightRadius','bottomLeftRadius'];

        var stats = { fills: 0, strokes: 0, spacing: 0, skipped: 0, errors: 0 };
        var unmatchedColors = {}; // hex → count, for diagnostics

        function enforcePaints(paints, statKey) {
          if (!paints || !Array.isArray(paints) || paints === figma.mixed) return null;
          var next = paints.slice();
          var changed = false;
          for (var fi = 0; fi < next.length; fi++) {
            var p = next[fi];
            if (p.type !== 'SOLID') continue;
            if (p.boundVariables && p.boundVariables.color) continue;
            var a = p.color.a !== undefined ? p.color.a : 1;
            var mv = findColorVar(p.color.r, p.color.g, p.color.b, a);
            if (mv) {
              next[fi] = figma.variables.setBoundVariableForPaint(p, 'color', mv);
              stats[statKey]++;
              changed = true;
            } else {
              var hex = hexOf(p.color.r, p.color.g, p.color.b);
              unmatchedColors[hex] = (unmatchedColors[hex] || 0) + 1;
              stats.skipped++;
            }
          }
          return changed ? next : null;
        }

        function enforceNode(node) {
          // fills
          try {
            var nf = enforcePaints(node.fills, 'fills');
            if (nf) node.fills = nf;
          } catch (e) { stats.errors++; }

          // strokes
          try {
            var ns = enforcePaints(node.strokes, 'strokes');
            if (ns) node.strokes = ns;
          } catch (e) { stats.errors++; }

          // spacing / radius
          for (var sf = 0; sf < SPACING_FIELDS.length; sf++) {
            var field = SPACING_FIELDS[sf];
            try {
              var fv = node[field];
              if (typeof fv === 'number' && fv > 0) {
                if (!(node.boundVariables && node.boundVariables[field])) {
                  var mf = spacingLookup[fv];
                  if (mf) { node.setBoundVariable(field, mf); stats.spacing++; }
                }
              }
            } catch (e) { /* unsupported field for this node type */ }
          }
        }

        var roots = msg.scope === 'selection'
          ? Array.from(figma.currentPage.selection)
          : [figma.currentPage];

        function traverse(node) {
          enforceNode(node);
          if (node.children) {
            for (var ci = 0; ci < node.children.length; ci++) traverse(node.children[ci]);
          }
        }

        for (var ri = 0; ri < roots.length; ri++) traverse(roots[ri]);

        // Return top unmatched colors for diagnostics (max 8)
        var unmatchedList = Object.keys(unmatchedColors)
          .sort(function(a,b){ return unmatchedColors[b] - unmatchedColors[a]; })
          .slice(0, 8)
          .map(function(hex){ return { hex: hex, count: unmatchedColors[hex] }; });

        reply(rid, 'ENFORCE_TOKENS_RESULT', { success: true, stats: stats, unmatched: unmatchedList });
      } catch (e) {
        reply(rid, 'ENFORCE_TOKENS_RESULT', { success: false, error: e.message });
      }
      break;
    }

    // ── UI resize ───────────────────────────────────────────────────────────
    case 'RESIZE_UI': {
      figma.ui.resize(msg.width || 320, msg.height || 180);
      break;
    }

    // ── Get selection metadata ───────────────────────────────────────────────
    case 'GET_SELECTION_METADATA': {
      try {
        var sel = figma.currentPage.selection;
        if (!sel || sel.length === 0) {
          reply(rid, 'GET_SELECTION_METADATA_RESULT', { success: false, error: 'Nothing selected' });
          break;
        }
        var node = sel[0];
        var meta = {
          id: node.id, name: node.name, type: node.type,
          width: node.width, height: node.height,
          page: figma.currentPage.name,
          fileKey: figma.fileKey || 'local',
          childCount: node.children ? node.children.length : 0
        };
        if (node.layoutMode)                         meta.layoutMode  = node.layoutMode;
        if (typeof node.paddingTop === 'number')     meta.padding     = { top: node.paddingTop, right: node.paddingRight, bottom: node.paddingBottom, left: node.paddingLeft };
        if (typeof node.itemSpacing === 'number')    meta.itemSpacing = node.itemSpacing;
        if (typeof node.cornerRadius === 'number')   meta.cornerRadius = node.cornerRadius;
        if (node.componentProperties) {
          try { meta.componentProps = Object.keys(node.componentProperties); } catch(e2) {}
        }
        reply(rid, 'GET_SELECTION_METADATA_RESULT', { success: true, meta: meta });
      } catch (e) {
        reply(rid, 'GET_SELECTION_METADATA_RESULT', { success: false, error: e.message });
      }
      break;
    }

    // ── Export selected node as PNG (base64) ─────────────────────────────────
    case 'EXPORT_NODE_PNG': {
      try {
        var sel = figma.currentPage.selection;
        if (!sel || sel.length === 0) {
          reply(rid, 'EXPORT_NODE_PNG_RESULT', { success: false, error: 'Nothing selected' });
          break;
        }
        var node    = sel[0];
        var maxDim  = Math.max(node.width || 1, node.height || 1);
        var scale   = Math.min(2, 600 / maxDim);
        var bytes   = await node.exportAsync({ format: 'PNG', constraint: { type: 'SCALE', value: scale } });
        var binary  = '';
        for (var i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
        var base64  = btoa(binary);
        reply(rid, 'EXPORT_NODE_PNG_RESULT', {
          success: true, base64: base64,
          width: node.width, height: node.height, scale: scale, name: node.name
        });
      } catch (e) {
        reply(rid, 'EXPORT_NODE_PNG_RESULT', { success: false, error: e.message });
      }
      break;
    }
  }
});

// ── selection change → broadcast to UI ──────────────────────────────────────
figma.on('selectionchange', function() {
  var sel = figma.currentPage.selection;
  if (sel && sel.length > 0) {
    var node = sel[0];
    figma.ui.postMessage({
      type: 'SELECTION_CHANGED',
      selection: { id: node.id, name: node.name, type: node.type, width: node.width, height: node.height }
    });
  } else {
    figma.ui.postMessage({ type: 'SELECTION_CHANGED', selection: null });
  }
});

// ── auto-load variables on startup ──────────────────────────────────────────
(async function init() {
  try {
    var colls = await figma.variables.getLocalVariableCollectionsAsync();
    var vars  = await figma.variables.getLocalVariablesAsync();
    figma.ui.postMessage({
      type: 'VARIABLES_DATA',
      data: {
        collections: colls.map(function(c) {
          return { id: c.id, name: c.name, modes: c.modes, variableIds: c.variableIds };
        }),
        variables: vars.map(function(v) {
          return { id: v.id, name: v.name, resolvedType: v.resolvedType,
            variableCollectionId: v.variableCollectionId,
            valuesByMode: v.valuesByMode, scopes: v.scopes };
        })
      }
    });
  } catch (e) {
    // Variables API unavailable — non-fatal
  }
})();
