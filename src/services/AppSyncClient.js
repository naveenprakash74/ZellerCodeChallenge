import { ApolloClient, InMemoryCache } from '@apollo/client';
import { createAuthLink } from 'aws-appsync-auth-link';
import { createSubscriptionHandshakeLink } from 'aws-appsync-subscription-link';
import { HttpLink } from '@apollo/client';

import awsconfig from '../../aws-exports'; // <--- your provided config

const url = awsconfig.aws_appsync_graphqlEndpoint;
const region = awsconfig.aws_appsync_region;
const auth = {
  type: awsconfig.aws_appsync_authenticationType,
  apiKey: awsconfig.aws_appsync_apiKey,
};

const httpLink = new HttpLink({ uri: url });

const link = createAuthLink({ url, region, auth }).concat(
  createSubscriptionHandshakeLink({ url, region, auth }, httpLink),
);

export const client = new ApolloClient({
  link,
  cache: new InMemoryCache(),
});
