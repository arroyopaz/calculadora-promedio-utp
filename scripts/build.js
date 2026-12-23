const fs = require('node:fs');

// GitHub Actions entrega el identificador del commit en GITHUB_SHA
const version = (process.env.GITHUB_SHA || 'local').slice(0, 7);

fs.rmSync('dist', { recursive: true, force: true });
fs.cpSync('src', 'dist', { recursive: true });

const html = fs.readFileSync('dist/index.html', 'utf8');
fs.writeFileSync('dist/index.html', html.replace('__VERSION__', version));

console.log(`Compilacion correcta. Version: ${version}`);
console.log('Archivos en dist:', fs.readdirSync('dist').join(', '));
