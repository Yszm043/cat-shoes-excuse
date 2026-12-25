// Writes the entry line to entry.txt
const fs = require('node:fs');
const path = require('node:path');

const line = "Sorry I'm late \u2014 my cat sat on my shoes and refused to move. I'm calling from the hallway, one shoe on, one very smug cat.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, 'entry.txt'), line, 'utf8');
