import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { createReadStream } from 'node:fs';
import { extname, join, resolve } from 'node:path';

const port = process.env.PORT ? Number(process.env.PORT) : 4173;
const root = resolve('app');

const mimeTypes = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
};

function contentType(filePath) {
  return mimeTypes[extname(filePath)] || 'application/octet-stream';
}

const server = createServer(async (req, res) => {
  try {
    const urlPath = (req.url || '/').split('?')[0];
    const filePath = urlPath === '/' ? 'index.html' : urlPath.replace(/^\//, '');
    const absolutePath = join(root, filePath);
    const fileStat = await stat(absolutePath);

    if (fileStat.isDirectory()) {
      res.writeHead(302, { Location: '/' });
      res.end();
      return;
    }

    res.writeHead(200, { 'Content-Type': contentType(absolutePath) });
    createReadStream(absolutePath).pipe(res);
  } catch (err) {
    // fallback to SPA entry for unknown routes
    if (err.code === 'ENOENT') {
      const indexPath = join(root, 'index.html');
      const html = await readFile(indexPath);
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(html);
      return;
    }
    res.writeHead(500);
    res.end('Internal Server Error');
  }
});

server.listen(port, () => {
  console.log(`dev server running on http://localhost:${port}`);
});
