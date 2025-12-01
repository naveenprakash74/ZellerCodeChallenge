import { gql } from '@apollo/client';

export const listZellerCustomers = gql`
  query ListZellerCustomers(
    $filter: TableZellerCustomerFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listZellerCustomers(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        id
        name
        email
        role
      }
      nextToken
    }
  }
`;

export const LIST_CUSTOMERS = gql`
  query ListZellerCustomers($limit: Int) {
    listZellerCustomers(limit: $limit) {
      items {
        id
        name
        email
        role
      }
      nextToken
    }
  }
`;

export const GET_CUSTOMER = gql`
  query GetZellerCustomer($id: String!) {
    getZellerCustomer(id: $id) {
      id
      name
      email
      role
    }
  }
`;
