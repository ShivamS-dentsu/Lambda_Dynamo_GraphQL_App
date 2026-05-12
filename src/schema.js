const { gql } = require("apollo-server-express");

const typeDefs = gql`
  type Product {
    productId: ID!
    title: String!
    price: Float!
    category: String!
  }

  type Query {
    products: [Product]
  }
`;

module.exports = typeDefs;