# ly — 接口自动化测试agent

面向 Trae 的接口测试技能包，共 5 个 skill，按 `.trae/skills/<name>/SKILL.md` 布局存放。**克隆后直接用 Trae 打开仓库根目录即可生效，无需安装步骤。**

## 直接使用（克隆即用）

```bash
git clone https://github.com/liuy44972-coder/ly.git
```

用 Trae 打开 `ly/` 目录，`.trae/skills/` 下的 skill 会被自动加载。触发方式是在对话里描述任务，例如：

- 「这个接口改了，帮我看下要补哪些用例」→ `api-change-test-agent`
- 「把这份接口文档转成 Jest + Supertest 用例」→ `api-case-to-jest-supertest`
- 「统计一下接口自动化覆盖率」→ `api-coverage`
- 「帮我对登录接口做压测」→ `api-perf-k6`
- 「帮我设计这个接口的测试用例」→ `senior-qa-brain`

仅使用 skill 文档不需要安装任何依赖。

## 克隆后直接跑示例用例

```bash
git clone https://github.com/liuy44972-coder/ly.git && cd ly
bash install.sh --self      # 铺骨架 + 安装依赖 + 生成 .env（默认指向内置 mock）
npm run test:demo           # 自动起本地 mock，跑通 TC-NOTICE-001
```

`mock/` 是零依赖的本地服务，示例用例不依赖外网与凭据，克隆后即可全绿。接真实环境时改 `.env` 的 `API_BASE_URL`，然后 `npm run test:smoke`；也可用 `npm run mock` 单独启动本地 mock（默认 127.0.0.1:3100）。另可加 `--no-install` 跳过依赖安装。

## 装到已有项目

```bash
bash install.sh /path/to/your-project
```

脚本做四件事：

1. 复制 5 个 skill 到 `<项目>/.trae/skills/`
2. 用 `template/bootstrap.sh` 铺最小工程骨架（已存在的文件不覆盖）
3. `npm install`
4. `.env` 的 `API_BASE_URL` 已配置时运行 `npm run selfcheck`

选项：`--self` 把骨架铺到本仓库根（克隆后直接跑示例用），`--no-install` 跳过 npm install，`--no-skeleton` 只装 skill 不铺骨架。

## 目录结构

```
.trae/skills/
├── api-change-test-agent/      # 接口改动 → 契约分析 → 补用例 → 执行 → Allure 报告（含 vendor 与工程模板）
├── api-case-to-jest-supertest/ # 用例/接口文档 → Jest + Supertest 代码
├── api-coverage/               # 接口覆盖率统计与缺口分析
├── api-perf-k6/                # k6 性能测试：场景、阈值、结果解读
└── senior-qa-brain/            # 接口测试用例设计与风险分析
install.sh                      # 一条命令装到其他项目
```

`api-change-test-agent` 自带完整依赖：`references/vendor/` 内嵌 `api-coverage`、`api-case-to-jest-supertest`、`senior-qa-brain` 的参考文档；`template/` 含可运行的 config / helper / testcases / perf / scripts / CI 骨架。

## 环境要求

- Node.js 18+ 与 npm（仅在运行测试或铺设骨架时需要）
- 目标接口的 `API_BASE_URL`；需要登录态的接口再配 `API_TOKEN`
- 生成 Allure 报告需要 Java（`allure generate`）

## 配置

复制 `template/.env.example` 为 `.env` 并填写基址。`.env`、密钥、`node_modules` 均不入库。
