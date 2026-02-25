import React from 'react';
import {StatusBar} from 'react-native';
import AppNavigator from './src/navigation/AppNavigator';
import {COLORS} from './src/constants/config';

const App = () => {
  return (
    <>
      <StatusBar
        barStyle="light-content"
        backgroundColor={COLORS.background}
      />
      <AppNavigator />
    </>
  );
};

export default App;
