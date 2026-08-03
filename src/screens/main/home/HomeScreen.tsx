import React from 'react';
import { Button, Text, View } from 'react-native';
import { useDispatch } from 'react-redux';
import { increment } from '@/redux/slices/counterSlice';

const HomeScreen = () => {
  const dispatch = useDispatch();

  return (
    <View>
      <Text>count:</Text>
      <Button onPress={() => dispatch(increment())} title="Increment" />
           <Text>git cherry-pick command uses!</Text>
    </View>
  );
};

export default HomeScreen;
