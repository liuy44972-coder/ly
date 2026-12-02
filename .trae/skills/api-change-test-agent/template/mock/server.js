// 本地 mock 服务：零外部依赖，用于克隆后离线跑通示例用例。
// 单独启动：npm run mock（默认 127.0.0.1:3100，可用 MOCK_PORT 覆盖）。
const http = require('http');

// 示例接口数据，业务码统一为 200，与 config/responseCodes.js 的 SUCCESS 对应。
const ROUTES = {
  '/api/notice': {
    code: 200,
    data: [{ id: 'demo-notice', title: '示例公告', content: '本地 mock 数据，用于验证用例链路' }]
  },
  '/api/user': {
    code: 200,
    data: { id: 'demo-user', name: 'demo', platform: 'mock' }
  },
  '/api/ping': { code: 200, data: 'pong' }
};

function createMockServer() {
  return http.createServer((req, res) => {
    const { pathname } = new URL(req.url, 'http://127.0.0.1');
    const payload = ROUTES[pathname];
    res.writeHead(payload ? 200 : 404, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(payload || { code: 404, data: null }));
  });
}

// 启动并返回实际监听端口，端口传 0 时由系统分配，避免并发冲突。
function listen(server, port = 0) {
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, '127.0.0.1', () => resolve(server.address().port));
  });
}

if (require.main === module) {
  const server = createMockServer();
  listen(server, Number(process.env.MOCK_PORT || 3100))
    .then((port) => console.log(`[mock] http://127.0.0.1:${port} 已启动，Ctrl+C 结束`))
    .catch((error) => {
      console.error(`[mock] 启动失败：${error.message}`);
      process.exitCode = 1;
    });
}

module.exports = { createMockServer, listen };
