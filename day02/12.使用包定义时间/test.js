// 导入的名称就是装包的名称
const moment = require("moment");

const date = new Date();

const formatDate = moment(date).format("YYYY-MM-DD HH:mm:ss");
console.log(formatDate);
