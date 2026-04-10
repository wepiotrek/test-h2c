import http2 from 'http2';
import axios from 'axios';
import { autoAdapter } from './http/adapter.js';

const server = http2.createServer();

server.on('stream', (stream: http2.ServerHttp2Stream, headers) => {
  stream.respond({
    'content-type': 'text/plain',
    ':status': 200
  });
  stream.end('Hello from H2C server!');
});

server.listen(2137, () => {
  console.log('H2C server listening on http://localhost:2137');
});

setTimeout(async () => {
  console.log('Testing client connection...');

  const httpClient = axios.create({
    baseURL: 'http://localhost:2137',
    adapter: autoAdapter
  });

  try {
    const res = await httpClient.get('/');
    console.log('Status:', res.status);

    const isH2 = !!(res.request?.res?.stream);
    console.log('Protocol:', isH2 ? 'HTTP/2' : 'HTTP/1.1');

    console.log('Data:', res.data);
  } catch (error) {
    console.error('Client error:', error);
  }
}, 1000);