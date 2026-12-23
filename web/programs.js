'use strict';
/* ================= One program, whatever its version or system =================
   "Adobe Premiere Pro 2027" on Windows (adobe premiere pro.exe) and "Adobe Premiere Pro 2026.app" on
   a Mac are the same program: one row, one total. family() gives the common name and the key
   ("app:adobepremierepro") every device agrees on. The name does most of the work: years, version
   numbers, "Beta" and "(64-bit)" are dropped; the table covers programs that are called differently on
   the two systems, by name or by .exe. Used by the page and by the Mac host (macos/build.sh). */
const productAliases = new Map(Object.entries({
  'Adobe After Effects': 'afterfx aftereffects',
  'Adobe Premiere Pro': 'premierepro premiere adobepremiere',
  'Adobe Photoshop': 'photoshop', 'Adobe Illustrator': 'illustrator', 'Adobe InDesign': 'indesign',
  'Adobe Media Encoder': 'mediaencoder', 'Adobe Audition': 'audition', 'Adobe Animate': 'animate',
  'Adobe Lightroom Classic': 'lightroomclassic', 'Adobe Lightroom': 'lightroom',
  'Adobe Acrobat': 'acrobat acrobatpro acrobatdc acrobatreader acrord32', 'Adobe XD': 'xd',
  'Microsoft Word': 'winword word', 'Microsoft Excel': 'excel', 'Microsoft PowerPoint': 'powerpnt powerpoint',
  'Microsoft Outlook': 'outlook', 'Microsoft OneNote': 'onenote', 'Microsoft Teams': 'teams msteams microsoftteams',
  'Microsoft Edge': 'msedge', 'Google Chrome': 'chrome', 'Brave Browser': 'brave', 'Firefox': 'firefox mozillafirefox',
  'Opera': 'opera operainternetbrowser', 'Yandex': 'yandex yandexbrowser yandexwithvoiceassistantalice',
  'Visual Studio Code': 'code vscode', 'DaVinci Resolve': 'resolve davinciresolvestudio',
  'Telegram': 'telegramdesktop', 'WhatsApp': 'whatsappdesktop', 'Zoom': 'zoomus zoommeetings zoomworkplace',
  'VLC': 'vlcmediaplayer', 'OBS Studio': 'obs obs64 obsstudio', 'Unity': 'unityeditor', 'Steam': 'steamclientbootstrapper',
  'Cinema 4D': 'maxoncinema4d', 'Blender': 'blender', 'Figma': 'figmadesktop', 'Notion': 'notiondesktop',
}).flatMap(([name, keys]) => keys.split(' ').map(k => [k, name])));
function cleanProduct(s) {
  let name = String(s || '').normalize('NFC').replace(/[®™©]/g, '').replace(/\.(exe|app)$/i, '').trim();
  for (let was = ''; was !== name;) {
    was = name;
    name = name.replace(/\s*\((?:x64|x86|arm64|64[ -]?bit|32[ -]?bit|beta|preview)\)$/i, '')
      .replace(/[\s_-]+(?:beta|x64|x86|64[ -]?bit|32[ -]?bit)$/i, '')
      .replace(/[\s_-]+(?:CC\s*)?\(?(?:v(?:ersion)?\.?\s*)?(?:20\d\d|\d+\.\d+(?:\.\d+)*|\d{1,3})(?:\.\d+)*(?:\s*\(\d+\))?\)?$/i, '')
      .replace(/\s+\d{1,3}(?:\.\d+)*(?=\s+(?:suite|standard|intro|lite|studio|pro|professional|enterprise|community)$)/i, '') // "Live 12 Suite"
      .replace(/\s+CC$/i, '').replace(/\s+/g, ' ').trim() || was;
  }
  return name;
}
const productKey = s => s.toLowerCase().replace(/[\s_.-]/g, '');
function family(exe, name) {
  const win = /\.exe$/i.test(exe || '');
  const label = cleanProduct(name || exe);
  let common = productAliases.get(productKey(label.replace(/^adobe\s+/i, '')))
    || productAliases.get(productKey(label)) || (win && productAliases.get(productKey(cleanProduct(exe)))) || label;
  if (/^com\.adobe\.aftereffects(?:\.application)?(?:\.\d+)*$/i.test(exe || '')) common = 'Adobe After Effects';
  return { name: common, exe: 'app:' + productKey(common) };
}
/* When a program was open, from how many seconds of every 10 minutes (older days: of every hour) it was:
   full pieces join into one range, a part of a piece leans towards its neighbour. */
function openRanges(slots, hours) {
  const fine = (slots || []).some(v => v > 0), v = (fine ? slots : hours) || [], step = fine ? 600 : 3600, open = [];
  for (let i = 0; i < v.length; i++) {
    const n = v[i] >= step * .98 ? step : Math.round(v[i] || 0), at = i * step;
    if (!(n > 0)) continue;
    const a = n < step && !(v[i - 1] > 0) && v[i + 1] > 0 ? at + step - n : at, last = open[open.length - 1];
    if (last && last[1] === a) last[1] = a + n; else open.push([a, a + n]);
  }
  return { open, openRough: !fine && open.length > 0 };
}
