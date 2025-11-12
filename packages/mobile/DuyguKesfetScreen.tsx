import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Image } from 'react-native';
import { feelings, discoverSentences, discoverHighlights } from './data/sample-data';

const DuyguKesfetScreen = () => {
  const [activeFeeling, setActiveFeeling] = React.useState(feelings[0]);

  return (
    <View className="flex-1 bg-background-light dark:bg-background-dark">
      <View className="flex-row items-center p-4 bg-background-light dark:bg-background-dark">
        <Text className="text-heading-text dark:text-background-light text-3xl">fingerprint</Text>
        <Text className="font-heading text-heading-text dark:text-background-light text-lg font-semibold flex-1 text-center pr-10">Duygu Keşfet</Text>
      </View>
      <ScrollView>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="px-4 pt-4 pb-2">
          {feelings.map((feeling) => (
            <TouchableOpacity
              key={feeling}
              className={`h-10 items-center justify-center rounded-full px-5 mr-3 ${activeFeeling === feeling ? 'bg-primary' : 'border border-peach/50 bg-peach/20'}`}
              onPress={() => setActiveFeeling(feeling)}
            >
              <Text className="text-heading-text text-sm font-medium">{feeling}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        <Text className="font-heading text-heading-text dark:text-background-light text-2xl font-semibold px-4 pb-3 pt-8">En Çok Yazılan Cümleler</Text>
        <View className="px-4">
          <View className="bg-white dark:bg-heading-text/10 rounded-xl p-6">
            <Text className="text-heading-text dark:text-background-light text-lg font-medium">{discoverSentences[0].text}</Text>
            <Text className="text-body-text dark:text-background-light/70 text-base mt-2">{discoverSentences[0].source}</Text>
          </View>
        </View>
        <Text className="font-heading text-heading-text dark:text-background-light text-2xl font-semibold px-4 pb-3 pt-8">Defter Vurguları</Text>
        {discoverHighlights.map((item) => (
          <View key={item.id} className="px-4 pb-4">
            <View className="bg-white dark:bg-heading-text/10 rounded-xl">
              {item.image && <Image source={{ uri: item.image }} className="w-full h-48 rounded-t-xl" />}
              <View className="p-5">
                <Text className="text-heading-text dark:text-background-light text-base font-medium">{item.text}</Text>
                <Text className="text-body-text dark:text-background-light/70 text-sm mt-2">{item.source}</Text>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
      {/* Bottom Navigation would be a separate component */}
    </View>
  );
};

export default DuyguKesfetScreen;
