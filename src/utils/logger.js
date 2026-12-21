/**
 * 模块职责：单行结构化日志输出工具（基础设施层）。
 * 约定：每条日志一行，中文消息 + 英文 key=value 字段，便于检索与调试。
 */

/**
 * 格式化并输出单行日志。
 * @param {'info'|'warn'|'error'} level 日志级别
 * @param {string} message 中文描述消息
 * @param {Record<string, unknown>} [fields] 附加英文键值对字段
 */
function emit(level, message, fields = {}) {
  const parts = [`[纸艺景观] ${message}`];
  for (const [key, value] of Object.entries(fields)) {
    if (value === undefined) continue;
    if (typeof value === 'number' && !Number.isInteger(value)) {
      parts.push(`${key}=${value.toFixed(2)}`);
    } else {
      parts.push(`${key}=${String(value)}`);
    }
  }
  const line = parts.join(' ');
  if (level === 'error') {
    console.error(line);
  } else if (level === 'warn') {
    console.warn(line);
  } else {
    console.log(line);
  }
}

export const logger = {
  /** 输出常规运行日志 */
  info: (message, fields) => emit('info', message, fields),
  /** 输出非致命异常或降级提示 */
  warn: (message, fields) => emit('warn', message, fields),
  /** 输出错误日志 */
  error: (message, fields) => emit('error', message, fields),
};
