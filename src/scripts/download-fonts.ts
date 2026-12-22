import fs from 'node:fs';
import path from 'node:path';

const CSS_FILE = path.join(process.cwd(), 'src/styles/fonts.css');
const EXPECTED_CSS = "/* Flora: Spectral na nagłówki, Hanken Grotesk na treść, z pakietów, bez zapytań do sieci. */\n@import \"@fontsource/spectral/latin-400.css\";\n@import \"@fontsource/spectral/latin-ext-400.css\";\n@import \"@fontsource/spectral/latin-500.css\";\n@import \"@fontsource/spectral/latin-ext-500.css\";\n@import \"@fontsource/spectral/latin-400-italic.css\";\n@import \"@fontsource/spectral/latin-ext-400-italic.css\";\n@import \"@fontsource-variable/hanken-grotesk\";\n";

// Fonts are installed with the project so production builds stay deterministic
// and do not depend on a network request or a mutable external stylesheet.
if (!fs.existsSync(CSS_FILE) || fs.readFileSync(CSS_FILE, 'utf8') !== EXPECTED_CSS) {
  fs.writeFileSync(CSS_FILE, EXPECTED_CSS);
}

console.log('Font setup verified: @fontsource/spectral, @fontsource-variable/hanken-grotesk.');
