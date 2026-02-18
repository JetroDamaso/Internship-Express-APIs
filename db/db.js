const mariadb = require("mariadb");

var pool = mariadb.createPool({
    host: "127.0.0.1",
    user: "root",
    password: "Pmu83283.",
    port: 3300,
    database: "mymariadatabase",
});

module.exports = Object.freeze({
    pool: pool,
});
