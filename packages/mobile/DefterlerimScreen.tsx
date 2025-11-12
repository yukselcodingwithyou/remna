import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { notebooks } from './data/sample-data';

const DefterlerimScreen = () => {
  return (
    <View className="flex-1 bg-background">
      <View className="flex-row items-center justify-between h-16 px-4 bg-background/80">
        <View className="flex-row items-center gap-2">
          {/* SVG Icon */}
          <Text className="font-heading text-lg font-semibold">Remna</Text>
        </View>
        <Text className="font-heading text-xl font-semibold absolute left-1/2" style={{ transform: [{ translateX: -50 }] }}>Defterlerim</Text>
        <TouchableOpacity className="p-2">
          <Text>search</Text>
        </TouchableOpacity>
      </View>
      <ScrollView className="flex-1 p-4">
        {notebooks.slice(0, 3).map((notebook) => (
          <View key={notebook.id} className={`h-full flex-col justify-between gap-4 rounded-lg p-5 shadow-soft mb-5 ${notebook.color}`}>
            <View className="flex-col gap-3">
              <Text className="font-heading text-lg text-dark-green">{notebook.title}</Text>
              <Text className="text-sm italic leading-normal text-gray">{notebook.quote}</Text>
            </View>
            <View className="flex-row items-center gap-5 border-t border-dark-green/10 pt-3 text-sm text-gray">
              <View className="flex-row items-center gap-1.5">
                <Text>edit_note</Text>
                <Text>{notebook.entries} entries</Text>
              </View>
              <View className="flex-row items-center gap-1.5">
                <Text>favorite_border</Text>
                <Text>{notebook.feltBy} people felt it</Text>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
      <TouchableOpacity className="absolute bottom-6 right-6 h-16 w-16 items-center justify-center rounded-full bg-primary-blue shadow-lg">
        <Text className="text-3xl text-dark-green">+</Text>
      </TouchableOpacity>
    </View>
  );
};

export default DefterlerimScreen;
