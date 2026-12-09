import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const publicDirectory = fileURLToPath(new URL('../public', import.meta.url));
const port = Number(process.env.PORT ?? 3000);
const host = '127.0.0.1';
const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ics': 'text/calendar; charset=utf-8',
  '.png': 'image/png',
  '.txt': 'text/plain; charset=utf-8',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
};

function sendError(response, statusCode, message, headers = {}) {
  response.writeHead(statusCode, { 'Content-Type': 'text/plain; charset=utf-8', ...headers });
  response.end(message);
}

const server = createServer(async (request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return sendError(response, 405, 'Method not allowed.', { Allow: 'GET, HEAD' });
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    if (pathname.includes('\0')) throw new URIError();
  } catch {
    return sendError(response, 400, 'Invalid URL.');
  }

  const file = resolve(publicDirectory, pathname === '/' ? 'index.html' : `.${pathname}`);
  if (!file.startsWith(publicDirectory + sep)) {
    return sendError(response, 404, 'File not found.');
  }

  try {
    const body = await readFile(file);
    response.writeHead(200, {
      'Content-Type': contentTypes[extname(file)] ?? 'application/octet-stream',
      'Content-Length': body.length,
      'Cache-Control': 'no-cache',
    });
    response.end(request.method === 'HEAD' ? undefined : body);
  } catch (error) {
    if (['ENOENT', 'EISDIR', 'ENOTDIR'].includes(error.code)) {
      return sendError(response, 404, 'File not found.');
    }
    console.error(error.message);
    return sendError(response, 500, 'Unable to read this file.');
  }
});

server.on('error', (error) => {
  console.error(error.code === 'EADDRINUSE'
    ? `Port ${port} is in use. Try PORT=3001 npm run dev.`
    : error.message);
  process.exitCode = 1;
});

server.listen(port, host, () => {
  console.log(`Corporate Edge 2027 is running at http://localhost:${server.address().port}/`);
});
