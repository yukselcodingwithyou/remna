import React from 'react';
import { View, Text } from 'react-native';
import { Svg, Path } from 'react-native-svg';

const ASpaceForFeelingScreen = () => {
  // The animation `gentle-pulse` would require an animation library like Reanimated.
  // This implementation will be static.
  return (
    <View className="flex-1 items-center justify-center bg-brand-background">
      <View className="items-center justify-center text-center">
        <View className="mb-6">
          <Svg className="h-28 w-28 text-brand-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
            <Path d="M12 12a1 1 0 0 1-1 1H9a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1Z" />
            <Path d="M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10" />
            <Path d="M2 12a10 10 0 0 0 6 9.35V15a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v4.22a9.967 9.967 0 0 0 1.65-1.57" />
            <Path d="M12 12a4 4 0 0 1 4 4v7.16a6 6 0 0 0-8 0V16a4 4 0 0 1 4-4Z" />
            <Path d="M12 12a7 7 0 0 1 7 7v3.58a3 3 0 0 0-1.01-1.92" />
          </Svg>
        </View>
        <Text className="font-heading text-4xl font-semibold text-gray-700">Remna</Text>
        <Text className="mt-4 text-base font-normal text-gray-500">A space for feeling.</Text>
      </View>
    </View>
  );
};

export default ASpaceForFeelingScreen;
