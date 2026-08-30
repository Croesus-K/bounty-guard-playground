# bounty-guard-playground

bounty-guard 的靶场仓库：验证 Action 在真实 PR 上的粘性评论与 `--fail-on` 门禁行为。

- `src/app.js`：干净的基线代码
- `src/tasks.js`：演示分支上故意引入 3 个安全问题（innerHTML 拼接 XSS、MD5 存密码、明文 http）
