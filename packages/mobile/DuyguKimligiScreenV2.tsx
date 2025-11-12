import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Svg, Path } from 'react-native-svg';
import { emotionMap } from './data/sample-data';

const DuyguKimligiScreenV2 = () => {
  let cumulativePercentage = 0;

  return (
    <ScrollView className="bg-background-light dark:bg-background-dark">
      <View className="flex-row items-center p-4">
        <TouchableOpacity>
          <Text className="text-text-primary dark:text-white text-2xl">arrow_back</Text>
        </TouchableOpacity>
        <Text className="text-text-primary dark:text-white text-lg font-heading font-semibold flex-1 text-center">Duygu Kimliği</Text>
        <View className="w-10" />
      </View>
      <View className="p-4">
        <View className="items-center bg-white dark:bg-background-dark/50 p-6 rounded-xl shadow-soft">
          <View className="items-center justify-center h-32 w-32 bg-pastel-sage rounded-full">
            <Text className="text-text-primary text-6xl">psychology</Text>
          </View>
          <Text className="text-text-primary dark:text-white text-2xl font-heading font-semibold mt-4">Melancholic Wind</Text>
          <Text className="text-text-secondary dark:text-gray-400 text-base mt-1">I only feel better when I write.</Text>
          <TouchableOpacity className="flex-row items-center mt-4 rounded-full h-10 px-4 border border-gray-200 dark:border-gray-700">
            <Text className="text-text-primary dark:text-white text-lg mr-2">edit</Text>
            <Text className="text-text-primary dark:text-white text-sm font-semibold">Edit Profile</Text>
          </TouchableOpacity>
        </View>
      </View>
      <Text className="text-text-primary dark:text-white text-lg font-heading font-semibold px-4 pb-2 pt-6">Emotional Map</Text>
      <View className="px-4">
        <View className="p-6 bg-white dark:bg-background-dark/50 rounded-xl shadow-soft flex-row items-center gap-6">
          <View className="w-40 h-40">
            <Svg height="100%" width="100%" viewBox="0 0 36 36">
              {emotionMap.distribution.map((emotion, index) => {
                const offset = cumulativePercentage;
                cumulativePercentage += emotion.percentage;
                return (
                  <Path
                    key={index}
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke={`var(--color-${emotion.color.replace('bg-', '')})`}
                    strokeDasharray={`${emotion.percentage}, 100`}
                    strokeDashoffset={-offset}
                    strokeWidth="4"
                  />
                );
              })}
            </Svg>
          </View>
          <View className="flex-1">
            {emotionMap.distribution.map((emotion, index) => (
              <View key={index} className="flex-row items-center justify-between mb-3">
                <View className="flex-row items-center gap-2">
                  <View className={`w-3 h-3 rounded-full ${emotion.color}`} />
                  <Text className="text-text-secondary dark:text-gray-300">{emotion.name}</Text>
                </View>
                <Text className="font-semibold text-text-primary dark:text-white">{emotion.percentage}%</Text>
              </View>
            ))}
          </View>
        </View>
      </View>
      <Text className="text-text-primary dark:text-white text-lg font-heading font-semibold px-4 pb-2 pt-8">Most Written Notebook</Text>
      <View className="px-4 pb-8">
        <View className="flex-row items-center gap-4 p-4 bg-white dark:bg-background-dark/50 rounded-xl shadow-soft">
          <View className="items-center justify-center w-14 h-14 bg-primary/20 rounded-lg">
            <Text className="text-primary text-3xl">auto_stories</Text>
          </View>
          <View className="flex-1">
            <Text className="font-semibold text-text-primary dark:text-white">Daily Reflections</Text>
            <Text className="text-sm text-text-secondary dark:text-gray-400">Your most active journal</Text>
          </View>
          <TouchableOpacity className="h-10 px-4 bg-primary rounded-lg items-center justify-center">
            <Text className="text-text-primary font-semibold text-sm">View</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

export default DuyguKimligiScreenV2;
