/**
 * Zeller Code Challenge - User Management App
 *
 * @format
 */

import React from 'react';
import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import 'react-native-gesture-handler';
import UsersScreen from './src/screens/UsersScreen';
import { ApolloProvider } from "@apollo/client";
import { client } from './src/services/AppSyncClient';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <ApolloProvider client={client}>
      <SafeAreaProvider>
        <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
        <UsersScreen />
      </SafeAreaProvider>
    </ApolloProvider>
  );
}

export default App;
