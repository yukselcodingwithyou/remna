import React from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { Svg, Defs, Pattern, Path, Rect } from 'react-native-svg';
import { welcomeScreenData } from './data/sample-data';

const WelcomeScreen = () => {
  const [nickname, setNickname] = React.useState(welcomeScreenData.nickname);
  const [selectedMood, setSelectedMood] = React.useState(welcomeScreenData.selectedFeeling);

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="bg-background-light dark:bg-background-dark">
      <View className="relative flex-1 items-center justify-center p-6">
        <View className="absolute top-0 left-0 w-full h-full opacity-5">
          <Svg height="100%" width="100%">
            <Defs>
              <Pattern id="fingerprint" patternTransform="scale(1.5) rotate(30)" patternUnits="userSpaceOnUse" width="120" height="120">
                <Path d="M 50 50 m -45 0 a 45 45 0 1 0 90 0 a 45 45 0 1 0 -90 0 M 50 50 m -35 0 a 35 35 0 1 0 70 0 a 35 35 0 1 0 -70 0 M 50 50 m -25 0 a 25 25 0 1 0 50 0 a 25 25 0 1 0 -50 0 M 50 50 m -15 0 a 15 15 0 1 0 30 0 a 15 15 0 1 0 -30 0" fill="none" stroke="#aec6cf" strokeLinecap="round" strokeWidth="3" />
              </Pattern>
            </Defs>
            <Rect fill="url(#fingerprint)" height="100%" width="100%" />
          </Svg>
        </View>

        <View className="w-full max-w-sm items-center gap-y-8">
          <View className="items-center text-center">
            <View className="flex-row items-center gap-2 pb-3">
              <Svg className="h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24">
                <Path d="M12 2.5C17.2467 2.5 21.5 6.75329 21.5 12C21.5 17.2467 17.2467 21.5 12 21.5C6.75329 21.5 2.5 17.2467 2.5 12C2.5 8.93922 4.01797 6.23893 6.1381 4.5" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" />
                <Path d="M12 7C14.7614 7 17 9.23858 17 12C17 14.7614 14.7614 17 12 17C9.23858 17 7 14.7614 7 12C7 10.3298 7.80901 8.85532 9.1381 7.9" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" />
                <Path d="M12 9.5C13.3807 9.5 14.5 10.6193 14.5 12C14.5 13.3807 13.3807 14.5 12 14.5C10.6193 14.5 9.5 13.3807 9.5 12C9.5 11.2355 9.8711 10.551 10.4682 10.1" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" />
              </Svg>
              <Text className="text-text-light dark:text-text-dark text-3xl font-poppins-semibold">Remna</Text>
            </View>
            <Text className="text-[#687982] dark:text-gray-400 text-sm">Anonymous, but sincerely yours.</Text>
          </View>

          <View className="w-full">
            <Text className="text-text-light dark:text-text-dark text-base font-medium pb-2 font-poppins-semibold">Nickname</Text>
            <TextInput
              className="w-full h-14 rounded-lg text-text-light dark:text-text-dark border border-input-border-light dark:border-input-border-dark bg-input-bg-light dark:bg-input-bg-dark p-4 text-base"
              placeholder="What should we call you?"
              placeholderTextColor="#9ca3af"
              value={nickname}
              onChangeText={setNickname}
            />
          </View>

          <View className="w-full">
            <Text className="text-text-light dark:text-text-dark text-base font-medium font-poppins-semibold">How are you feeling right now?</Text>
            <View className="flex-row justify-between mt-3">
              {welcomeScreenData.feelingOptions.map((mood) => (
                <TouchableOpacity
                  key={mood}
                  onPress={() => setSelectedMood(mood)}
                  className={`h-14 w-1/6 items-center justify-center rounded-lg ${selectedMood === mood ? 'bg-accent/20 border-2 border-accent' : 'bg-input-bg-light dark:bg-input-bg-dark'}`}
                >
                  <Text className="text-3xl">{mood}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View className="w-full items-center gap-4 pt-6">
            <TouchableOpacity className="h-14 w-full items-center justify-center rounded-lg bg-primary">
              <Text className="text-base font-medium text-text-light">Start writing</Text>
            </TouchableOpacity>
            <TouchableOpacity>
              <Text className="text-[#687982] dark:text-gray-400 text-sm">Already have an account? Sign in</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

export default WelcomeScreen;
