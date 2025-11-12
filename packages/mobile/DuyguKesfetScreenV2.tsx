import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Image } from 'react-native';
import { feelings, discoverSentences, discoverHighlights } from './data/sample-data';

const DuyguKesfetScreenV2 = () => {
  const [activeFeeling, setActiveFeeling] = React.useState(feelings[0]);

  return (
    <ScrollView className="bg-background-light dark:bg-background-dark">
      <View className="flex-row items-center p-4">
        <Text className="text-text-primary dark:text-background-light text-3xl">fingerprint</Text>
        <Text className="text-text-primary dark:text-background-light text-lg font-heading font-semibold flex-1 text-center">Remna</Text>
        <TouchableOpacity>
          <Text className="text-text-primary dark:text-background-light text-2xl">home</Text>
        </TouchableOpacity>
      </View>
      <Text className="text-text-primary dark:text-background-light text-3xl font-heading font-semibold px-4 pt-6 pb-3">Duygu Keşfet</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} className="px-4 py-3">
        {feelings.map((feeling) => (
          <TouchableOpacity
            key={feeling}
            className={`h-10 items-center justify-center rounded-full px-5 shadow-soft mr-3 ${activeFeeling === feeling ? 'bg-primary' : 'bg-background-light border border-gray-200'}`}
            onPress={() => setActiveFeeling(feeling)}
          >
            <Text className={`text-sm font-medium ${activeFeeling === feeling ? 'text-text-primary' : 'text-text-secondary'}`}>{feeling}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <Text className="text-text-primary dark:text-background-light text-2xl font-heading font-semibold px-4 pt-8 pb-3">Most Written Sentences</Text>
      {discoverSentences.slice(1).map((sentence) => (
        <View key={sentence.id} className="px-4 pb-2">
          <View className="bg-white dark:bg-background-dark shadow-soft rounded-xl p-4">
            <Text className="text-text-primary dark:text-background-light text-lg">"{sentence.text}"</Text>
            <Text className="text-text-secondary dark:text-gray-400 text-sm mt-2">{sentence.source}</Text>
          </View>
        </View>
      ))}
      <TouchableOpacity className="mx-4 mt-2 mb-4 h-11 items-center justify-center rounded-full bg-primary/20">
        <Text className="font-medium text-sm">Show More</Text>
      </TouchableOpacity>
      <Text className="text-text-primary dark:text-background-light text-2xl font-heading font-semibold px-4 pt-6 pb-3">Notebook Highlights</Text>
      {discoverHighlights.slice(0, 1).map((highlight) => (
        <View key={highlight.id} className="p-4">
          <View className="bg-white dark:bg-background-dark shadow-soft rounded-xl overflow-hidden">
            <Image
              source={{ uri: highlight.image }}
              className="w-full h-48"
            />
            <View className="p-4">
              <Text className="text-text-primary dark:text-background-light text-lg">"{highlight.text}"</Text>
              <Text className="text-text-secondary dark:text-gray-400 text-sm mt-2">{highlight.source}</Text>
            </View>
          </View>
        </View>
      ))}
    </ScrollView>
  );
};

export default DuyguKesfetScreenV2;
