import React from 'react';
import { View, Text, StatusBar } from 'react-native';
import { Svg, Path } from 'react-native-svg';

const SplashScreen = () => {
  return (
    <View className="relative flex-1 flex-col bg-splash-bg font-display items-center justify-center p-6">
      <StatusBar barStyle="dark-content" />
      <View className="relative flex items-center justify-center">
        {/* The glowing effect with box-shadow and animation is not directly translatable to React Native.
            We will create a simplified version of the background glow. For a more complex animation,
            a library like Reanimated or Lottie would be needed. */}
        <View className="absolute h-48 w-48 rounded-full bg-animation-accent opacity-50" />
        <View className="relative z-10 flex h-28 w-28 items-center justify-center rounded-full bg-white/50">
          <Svg fill="none" height="60" viewBox="0 0 24 24" width="60">
            <Path
              d="M12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2ZM12 4C14.7431 4 17.1554 5.37895 18.6834 7.31658C17.382 7.76566 16.2238 8.65798 15.421 9.8797C14.1952 11.751 14.1952 14.249 15.421 16.1203C16.2238 17.342 17.382 18.2343 18.6834 18.6834C17.1554 20.621 14.7431 22 12 22C7.58172 22 4 18.4183 4 14C4 9.58172 7.58172 6 12 6C12 6.75333 11.8906 7.47816 11.6885 8.16104C10.7416 8.32832 9.90795 8.87813 9.38379 9.68282C8.56041 10.9427 8.56041 12.6391 9.38379 13.899C9.90795 14.7037 10.7416 15.2535 11.6885 15.4208C11.8906 16.1036 12 16.8285 12 17.5818C12 19.3444 13.0645 20.8876 14.5959 21.6033C15.1186 20.2464 15.2661 18.7303 14.9998 17.2721C14.8021 16.123 14.0759 15.1278 13.0454 14.6548C12.4283 14.3725 11.724 14.3725 11.1069 14.6548C10.0763 15.1278 9.35017 16.123 9.15248 17.2721C8.75165 19.5393 9.4975 21.8497 11.1069 23.1678C10.027 23.6841 8.8291 24 7.5 24"
              stroke="#A9A9A9"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
            <Path
              d="M12 12C12 10.3431 10.6569 9 9 9C7.34315 9 6 10.3431 6 12C6 13.6569 7.34315 15 9 15C10.6569 15 12 13.6569 12 12Z"
              stroke="#A9A9A9"
              strokeWidth="2"
            />
            <Path
              d="M15.3166 7.31658C16.618 7.76566 17.7762 8.65798 18.579 9.8797C19.8048 11.751 19.8048 14.249 18.579 16.1203C17.7762 17.342 16.618 18.2343 15.3166 18.6834"
              stroke="#A9A9A9"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
            <Path
              d="M12.3115 8.16104C13.2584 8.32832 14.092 8.87813 14.6162 9.68282C15.4396 10.9427 15.4396 12.6391 14.6162 13.899C14.092 14.7037 13.2584 15.2535 12.3115 15.4208"
              stroke="#A9A9A9"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
          </Svg>
        </View>
      </View>
      <View className="mt-12 text-center">
        <Text className="text-[#121517] text-3xl font-bold font-poppins">Remna</Text>
        <Text className="text-logo-icon/80 font-display mt-2 text-sm">finding meaning</Text>
      </View>
    </View>
  );
};

export default SplashScreen;
