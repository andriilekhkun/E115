const cmsRouter = require("../routes/cmsRouter");

module.exports = (app) => {
    app.use("/", cmsRouter);
};