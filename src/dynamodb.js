const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");

const {
  DynamoDBDocumentClient,
  ScanCommand,
} = require("@aws-sdk/lib-dynamodb");

const client = new DynamoDBClient({
  region: process.env.AWS_REGION,

  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY,
    secretAccessKey: process.env.AWS_SECRET_KEY,
  },
});
console.log(process.env.AWS_REGION);
const docClient = DynamoDBDocumentClient.from(client);

async function getProducts() {
  const command = new ScanCommand({
    TableName: "Products",
  });

  const response = await docClient.send(command);

  return response.Items;
}

module.exports = {
  getProducts,
};