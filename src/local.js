const createApp = require("./app");

async function start() {
  const app = await createApp();

  app.listen(4000, () => {
    console.log("Local server running on port 4000");
  });
}

start();
