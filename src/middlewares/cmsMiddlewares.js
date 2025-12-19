const bodyParser = require("./bodyParser");
const staticFiles = require("./static");
const routes = require("./routes");

module.exports = (app) => {
    bodyParser(app);
    staticFiles(app);
    routes(app);
};