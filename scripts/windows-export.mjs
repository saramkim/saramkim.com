import fs from 'node:fs';
import path from 'node:path';

// Next 16.4.6 only replaces POSIX separators when flattening route segments.
// On Windows the router requests __next.blog.__PAGE__.txt, but the exporter
// writes __next.blog\__PAGE__.txt. Already flat exports need no changes.
if (process.platform === 'win32') {
  for (const file of fs.readdirSync('out', { recursive: true })) {
    if (!file.endsWith('.txt')) continue;
    const parts = file.split(path.sep);
    const start = parts.findIndex((part) => part.startsWith('__next.'));
    if (start < 0 || start === parts.length - 1) continue;

    const target = path.join('out', ...parts.slice(0, start), parts.slice(start).join('.'));
    fs.copyFileSync(path.join('out', file), target, fs.constants.COPYFILE_EXCL);
  }
}
