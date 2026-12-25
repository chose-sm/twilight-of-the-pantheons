// hra na http://localhost:5178 (na hranie stačí aj dvojklik na index.html)
import http from 'http'; import fs from 'fs'; http.createServer((q, s) => { s.setHeader('Content-Type', 'text/html; charset=utf-8'); s.setHeader('Cache-Control', 'no-store'); s.end(fs.readFileSync('index.html')); }).listen(5178, '127.0.0.1');
