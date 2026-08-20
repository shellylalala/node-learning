// 包的入口文件

/** 格式化时间 */
const dateFormat = (dateStr) => {
  const dt = new Date(dateStr);

  const y = dt.getFullYear();
  const m = padZero(dt.getMonth() + 1);
  const d = padZero(dt.getDate());

  const hh = padZero(dt.getHours());
  const mm = padZero(dt.getMinutes());
  const ss = padZero(dt.getSeconds());

  return `${y}-${m}-${d} ${hh}:${mm}:${ss}`;
};

/** 格式化补0 */
const padZero = (n) => {
  return n > 9 ? n : "0" + n;
};

/** 转义html */
const htmlEscape = (htmlStr) => {
  return htmlStr.replace(/<|>|"|&/g, (match) => {
    switch (match) {
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case '"':
        return "&quot;";
      case "&":
        return "&amp;";
    }
  });
};

/** 还原html */
const htmlUnEscape = (htmlStr) => {
  return htmlStr.replace(/&lt;|&gt;|&quot;|&amp;/g, (match) => {
    switch (match) {
      case "&lt;":
        return "<";
      case "&gt;":
        return ">";
      case "&quot;":
        return '"';
      case "&amp;":
        return "&";
    }
  });
};

module.exports = {
  dateFormat,
  htmlEscape,
  htmlUnEscape,
};
