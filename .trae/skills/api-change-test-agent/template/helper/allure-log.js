// Allure 采集日志的统一读写入口：请求记录与断言记录共用同一个文件，避免多模块各自覆盖。
const fs = require('fs');
const path = require('path');

const logPath = path.resolve(__dirname, '../.allure-request-log.json');

function readAll() {
  try {
    const data = JSON.parse(fs.readFileSync(logPath, 'utf8'));
    return Array.isArray(data) ? data : [];
  } catch (_) {
    return [];
  }
}

function append(entries) {
  if (!entries || entries.length === 0) return;
  fs.writeFileSync(logPath, JSON.stringify([...readAll(), ...entries], null, 2));
}

module.exports = { logPath, readAll, append };
