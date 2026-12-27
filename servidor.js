import express from 'express';
import http from 'http';
import { WebSocketServer } from 'ws';
import { z } from 'zod';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';

const app = express();
app.use(express.json());
const httpServer = http.createServer(app);

// ---------- Ponte com o editor ----------
const wss = new WebSocketServer({ server: httpServer, path: '/editor' });
let editor = null;
const pendentes = new Map();
let contador = 1;

wss.on('connection', (socket) => {
  editor = socket;
  socket.on('message', (data) => {
    try {
      const msg = JSON.parse(data.toString());
      const resolver = pendentes.get(msg.reqId);
      if (resolver) { pendentes.delete(msg.reqId); resolver(msg.resultado); }
    } catch (e) {}
  });
  socket.on('close', () => { if (editor === socket) editor = null; });
});

function enviar(acao, args) {
  return new Promise((resolve) => {
    if (!editor || editor.readyState !== 1) {
      return resolve({ ok: false, erro: 'editor não conectado' });
    }
    const reqId = contador++;
    pendentes.set(reqId, resolve);
    editor.send(JSON.stringify({ reqId, acao, args }));
    setTimeout(() => {
      if (pendentes.has(reqId)) {
        pendentes.delete(reqId);
        resolve({ ok: false, erro: 'tempo esgotado' });
      }
    }, 10000);
  });
}

// ---------- Ferramentas MCP ----------
const vec3 = z.array(z.number()).length(3);
const texto = (r) => ({ content: [{ type: 'text', text: JSON.stringify(r) }] });

function criarServidorMcp() {
  const server = new McpServer({ name: 'editor-3d-roblox', version: '1.0.0' });

  server.tool('criar_peca', 'Cria uma peça 3D. Tipos: cubo, esfera, cilindro. Cor em hexadecimal.',
    { tipo: z.enum(['cubo', 'esfera', 'cilindro']), posicao: vec3.optional(), tamanho: vec3.optional(), rotacao: vec3.optional(), cor: z.string().optional() },
    async (a) => texto(await enviar('criar_peca', a)));

  server.tool('mover', 'Move uma peça pelo id',
    { id: z.number(), posicao: vec3 },
    async (a) => texto(await enviar('mover', a)));

  server.tool('escalar', 'Muda o tamanho de uma peça pelo id',
    { id: z.number(), tamanho: vec3 },
    async (a) => texto(await enviar('escalar', a)));

  server.tool('girar', 'Gira uma peça pelo id, em radianos',
    { id: z.number(), rotacao: vec3 },
    async (a) => texto(await enviar('girar', a)));

  server.tool('pintar', 'Muda a cor de uma peça pelo id, em hexadecimal',
    { id: z.number(), cor: z.string() },
    async (a) => texto(await enviar('pintar', a)));

  server.tool('apagar', 'Apaga uma peça pelo id',
    { id: z.number() },
    async (a) => texto(await enviar('apagar', a)));

  server.tool('listar', 'Lista todas as peças da cena', {},
    async () => texto(await enviar('listar', {})));

  server.tool('limpar', 'Apaga todas as peças', {},
    async () => texto(await enviar('limpar', {})));

  return server;
}

// ---------- Endpoint MCP, sem estado ----------
app.post('/mcp', async (req, res) => {
  const server = criarServidorMcp();
  const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined });
  res.on('close', () => { transport.close(); server.close(); });
  await server.connect(transport);
  await transport.handleRequest(req, res, req.body);
});

app.get('/mcp', (req, res) => res.status(405).json({ erro: 'use POST' }));

app.get('/', (req, res) => res.send('Servidor do editor 3D no ar. Editor conectado: ' + (editor ? 'sim' : 'não')));

const porta = process.env.PORT || 8765;
httpServer.listen(porta, () => console.log('Servidor na porta ' + porta));
