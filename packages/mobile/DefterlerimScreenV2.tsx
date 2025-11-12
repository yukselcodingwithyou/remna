import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { notebooks } from './data/sample-data';

const DefterlerimScreenV2 = () => {
  return (
    <View className="flex-1 bg-soft-background">
      <View className="flex-row items-center justify-between p-4 bg-soft-background/80">
        <View className="w-12" />
        <Text className="flex-1 text-center font-heading text-lg font-semibold text-dark-green-text">Defterlerim</Text>
        <TouchableOpacity className="w-12 items-end">
          <Text className="text-3xl text-dark-green-text">account_circle</Text>
        </TouchableOpacity>
      </View>
      <ScrollView className="p-4">
        <View className="flex-row flex-wrap justify-between">
          {notebooks.map((notebook) => (
            <View key={notebook.id} className={`w-[48%] h-[200px] justify-between rounded-lg p-5 shadow-soft mb-5 ${notebook.color}`}>
              <View className="gap-2">
                <Text className="font-heading text-xl font-semibold text-dark-green-text">{notebook.title}</Text>
                <Text className="font-display text-sm italic text-soft-gray-text">{notebook.quote}</Text>
              </View>
              <View className="flex-row gap-4 font-display text-xs text-soft-gray-text">
                <Text>{notebook.entries} entries</Text>
                <Text>•</Text>
                <Text>{notebook.feltBy} people felt it</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
      <TouchableOpacity className="absolute bottom-5 right-5 h-14 flex-row items-center justify-center gap-3 rounded-full bg-calm-blue px-5 shadow-lg">
        <Text>add</Text>
        <Text className="font-heading text-base font-semibold text-dark-green-text">Add new page</Text>
      </TouchableOpacity>
    </View>
  );
};

export default DefterlerimScreenV2;
