const serverless = require("serverless-http");

const createApp = require("./app");

let server;

async function getServer() {
  if (!server) {
    const app = await createApp();

    server = serverless(app);
  }

  return server;
}

module.exports.handler = async (event, context) => {
  const server = await getServer();

  return server(event, context);
};