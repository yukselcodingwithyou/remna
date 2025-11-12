import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Svg, Circle } from 'react-native-svg';
import { emotionMap } from './data/sample-data';

const DuyguKimligiScreen = () => {
  let cumulativePercentage = 0;

  return (
    <ScrollView className="bg-background-light">
      <View className="flex-row items-center justify-between p-4 bg-background-light">
        <TouchableOpacity>
          <Text className="text-dark-green">arrow_back</Text>
        </TouchableOpacity>
        <Text className="text-dark-green text-lg font-poppins-semibold">Duygu Kimliği</Text>
        <TouchableOpacity>
          <Text className="text-dark-green">settings</Text>
        </TouchableOpacity>
      </View>

      <View className="p-4 mt-4 items-center">
        <View className="relative">
          <View className="bg-primary rounded-full h-32 w-32 items-center justify-center">
            <Text className="text-white text-6xl">fingerprint</Text>
          </View>
          <TouchableOpacity className="absolute bottom-0 right-0 bg-white rounded-full p-1.5 border-2 border-background-light">
            <Text className="text-dark-green text-xl">edit</Text>
          </TouchableOpacity>
        </View>
        <Text className="text-dark-green text-2xl mt-4 font-poppins-semibold">Melancholic Wind</Text>
        <Text className="text-gray text-base mt-1">I only feel better when I write</Text>
      </View>

      <View className="p-4 space-y-6">
        <View className="bg-white rounded-xl shadow-soft p-5">
          <Text className="text-dark-green text-lg font-poppins-semibold mb-4">Duygu Haritan</Text>
          <View className="flex-row items-center gap-6">
            <View className="w-40 h-40">
              <Svg height="100%" width="100%" viewBox="0 0 36 36" style={{ transform: [{ rotate: '-90deg' }] }}>
                {emotionMap.distribution.map((emotion, index) => {
                  const offset = cumulativePercentage;
                  cumulativePercentage += emotion.percentage;
                  return (
                    <Circle
                      key={index}
                      cx="18"
                      cy="18"
                      r="15.915"
                      stroke={`var(--color-${emotion.color.replace('bg-', '')})`}
                      strokeWidth="3.8"
                      fill="none"
                      strokeDasharray={`${emotion.percentage}, 100`}
                      strokeDashoffset={-offset}
                    />
                  );
                })}
              </Svg>
            </View>
            <View className="flex-1">
              {emotionMap.distribution.map((emotion, index) => (
                <View key={index} className="flex-row items-center justify-between mb-3">
                  <View className="flex-row items-center gap-3">
                    <View className={`w-3 h-3 rounded-full ${emotion.color}`} />
                    <Text className="text-gray">{emotion.name}</Text>
                  </View>
                  <Text className="font-medium text-dark-green">{emotion.percentage}%</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        <View className="bg-white rounded-xl shadow-soft p-5">
          <Text className="text-dark-green text-lg font-poppins-semibold mb-3">En Çok Yazdığın Defter</Text>
          <View className="bg-background-light p-4 rounded-lg flex-row items-center justify-between">
            <View className="flex-row items-center gap-3">
              <Text className="text-primary">auto_stories</Text>
              <Text className="text-gray text-base">Sabah Düşüncelerim</Text>
            </View>
            <Text className="text-gray">chevron_right</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

export default DuyguKimligiScreen;
