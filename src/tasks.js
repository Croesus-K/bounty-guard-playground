// 任务渲染模块（靶场演示：故意包含 3 个安全问题）
export function renderTask(task, container) {
  const item = document.createElement('li');
  item.innerHTML = '<b>' + task.name + '</b> - ' + task.desc; // ① XSS：innerHTML 拼接不可信输入
  container.appendChild(item);
}

export function hashPassword(password) {
  return md5(password); // ② 弱哈希：MD5 不应用于密码
}

export async function loadUser(userId) {
  const res = await fetch('http://api.insecure.example.com/users/' + userId); // ③ 明文 http
  return res.json();
}
