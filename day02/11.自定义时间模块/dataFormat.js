const dataFormat = (dateStr) => {
  const dt = new Date(dateStr);

  const y = dt.getFullYear();
  const m = dt.getMonth() + 1;
  const d = dt.getDate();

  const hh = dt.getHours();
  const mm = dt.getMinutes();
  const ss = dt.getSeconds();

  return `${y}-${padZero(m)}-${padZero(d)} ${padZero(hh)}:${padZero(mm)}:${padZero(ss)}`;
};

const padZero = (n) => {
  return n < 10 ? "0" + n : n;
};

module.exports = dataFormat;
