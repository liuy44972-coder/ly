// 离线示例入口：先起本地 mock，再把 API_BASE_URL 指过去跑冒烟用例，跑完自动停服。
// 用法：npm run test:demo
const path = require('path');
const { createMockServer, listen } = require('./server');
const { run } = require('jest');

const rootDir = path.resolve(__dirname, '..');

(async () => {
  const server = createMockServer();
  const port = await listen(server);
  process.chdir(rootDir);
  process.env.API_BASE_URL = `http://127.0.0.1:${port}`;
  process.env.TEST_ENV = 'dev';
  console.log(`[demo] mock 已启动：${process.env.API_BASE_URL}`);

  let exitCode = 1;
  try {
    exitCode = await run(['testcases/dev- smoke', '--runInBand', '--config', path.join(rootDir, 'jest.config.js')]);
  } finally {
    server.close();
  }
  process.exit(Number(exitCode) || 0);
})().catch((error) => {
  console.error(`[demo] 运行失败：${error.message}`);
  process.exit(1);
});
