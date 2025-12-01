import { LIST_CUSTOMERS, listZellerCustomers } from '../graphql/queries';
import { client } from './AppSyncClient';

export interface ZellerCustomer {
  id: string;
  name: string | null;
  email: string | null;
  role: string | null;
}

export interface ZellerCustomerConnection {
  items: ZellerCustomer[] | null;
  nextToken: string | null;
}

export const fetchUsers = async (): Promise<ZellerCustomer[]> => {
  try {
    const response = await client.query({
      query: listZellerCustomers,
      variables: {
        limit: 1000, // Fetch all users
      },
      fetchPolicy: 'network-only',
    });
    const data = response.data as {
      listZellerCustomers: ZellerCustomerConnection;
    };

    const items = data.listZellerCustomers.items || [];

    // Filter out null values and ensure required fields
    return items
      .filter(
        (item): item is ZellerCustomer => item !== null && item.id !== null,
      )
      .map(item => ({
        id: item.id,
        name: item.name || '',
        email: item.email || undefined,
        role: item.role || 'ADMIN',
      }));
  } catch (error) {
    console.error('@@@Error fetching users from GraphQL:', error);
    throw error;
  }
};
