"use strict";

const http = require("node:http");
const app = require("./app");

const port = Number(process.env.PORT) || 3000;
const server = http.createServer(app);

server.listen(port, () => {
  console.log(`Dara Nexus backend listening on port ${port}`);
});
