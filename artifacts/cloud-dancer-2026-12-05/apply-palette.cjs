// One-time migration of the maintained theme to shared Cloud Dancer color roles.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../..');
const file = path.join(root, 'public/dubai.css');
const css = fs.readFileSync(file, 'utf8');
const marker = '/* Shared daylight language:';
const start = css.indexOf(marker);
if (start < 0) throw new Error('Maintained theme boundary not found');
const backup = path.join(__dirname, 'dubai-before.css');
if (!fs.existsSync(backup)) fs.copyFileSync(file, backup);
const colors = {
 '#183246':'var(--dx-text)', '#183f59':'var(--dx-button)',
 '#244b64':'var(--dx-text)', '#245d7e':'var(--dx-button-hover)',
 '#24658b':'var(--dx-link)', '#2b6b91':'var(--dx-accent)',
 '#416579':'var(--dx-link)', '#556b7c':'var(--dx-muted)',
 '#557e96':'var(--dx-control-strong)', '#5c7283':'var(--dx-meta)',
 '#64717a':'var(--dx-muted)', '#758b9a':'var(--dx-meta)',
 '#785b34':'var(--dx-bronze)', '#79572e':'var(--dx-bronze)',
 '#8ba4b4':'var(--dx-control)', '#8ba9bc':'var(--dx-control)',
 '#8fb6cd':'var(--dx-illustration)', '#9b7548':'var(--dx-bronze)',
 '#9cbccc':'var(--dx-control)', '#a7bdcb':'var(--dx-control)',
 '#a8c4d5':'var(--dx-control)', '#ac8654':'var(--dx-bronze)',
 '#b6c9d3':'var(--dx-line)', '#cadde8':'var(--dx-line)',
 '#cddbe4':'var(--dx-line)', '#d3e2ec':'var(--dx-line)',
 '#d5e1e9':'var(--dx-line)', '#dbe5eb':'var(--dx-line)',
 '#dbeaf3':'var(--dx-soft)', '#dce5eb':'var(--dx-line)',
 '#e1edf4':'var(--dx-active)', '#e2edf3':'var(--dx-active)',
 '#e2edf4':'var(--dx-active)', '#e4ebf0':'var(--dx-line)',
 '#e5eff5':'var(--dx-active)', '#e8dcc8':'var(--dx-sand-line)',
 '#e9f2f8':'var(--dx-soft)', '#edf1f4':'var(--dx-line)',
 '#edf4f8':'var(--dx-soft)', '#eff5f9':'var(--dx-soft)',
 '#f1f5f7':'var(--dx-soft)', '#f1f6f8':'var(--dx-soft)',
 '#f1f6f9':'var(--dx-soft)', '#f2f7fa':'var(--dx-soft)',
 '#f4f8fb':'var(--dx-surface)', '#f5f8fa':'var(--dx-cloud)',
 '#f6f9fb':'var(--dx-surface)', '#f7fafc':'var(--dx-surface)',
 '#f8fbfd':'var(--dx-surface)', '#fafcfd':'var(--dx-cloud)',
 '#fbf7ef':'var(--dx-soft)', '#fff':'var(--dx-surface)',
 '#ffffffed':'rgba(240,238,233,.96)', '#ffffffa6':'rgba(240,238,233,.65)',
 '#f2f7faf5':'rgba(240,238,233,.96)', '#f4f8fbf5':'rgba(240,238,233,.96)',
 '#c5dceaaa':'rgba(212,207,197,.67)', '#102d41d9':'rgba(30,51,63,.85)',
 '#183f591c':'rgba(30,51,63,.11)', '#244b6408':'rgba(30,51,63,.03)',
 '#244b6410':'rgba(30,51,63,.06)', '#244b641c':'rgba(30,51,63,.11)',
 '#244b6426':'rgba(30,51,63,.15)'
};
const theme = css.slice(start).replace(/#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3})(?![0-9a-f])/gi,
  value => colors[value.toLowerCase()] || value);
fs.writeFileSync(file, css.slice(0, start) + theme);
console.log('Mapped the maintained site palette to Cloud Dancer color roles.');
