const { getProducts } = require("./dynamodb");

const resolvers = {
  Query: {
    products: async () => {
      return await getProducts();
    },
  },
};

module.exports = resolvers;