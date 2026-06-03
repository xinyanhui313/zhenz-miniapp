// 开发时改为本机 IP，真机调试不能用 localhost
// 微信开发者工具可勾选「不校验合法域名」
export const API_BASE = 'http://localhost:3000/api';

export const STATUS_MAP = {
  0: '待付款',
  1: '待发货',
  2: '已发货',
  3: '已完成',
  4: '已取消',
};
