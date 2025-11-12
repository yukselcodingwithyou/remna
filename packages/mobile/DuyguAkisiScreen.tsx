import React from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { journalEntries, feelings } from './data/sample-data';

const DuyguAkisiScreen = () => {
  return (
    <ScrollView className="bg-app-background">
      <View className="flex-row items-center justify-between p-4 bg-app-background">
        <TouchableOpacity>
          <Text className="text-app-dark-green text-2xl">menu</Text>
        </TouchableOpacity>
        <View className="flex-row items-center gap-2">
          <Text className="text-primary text-3xl">fingerprint</Text>
          <Text className="text-app-dark-green text-2xl font-heading font-semibold">Remna</Text>
        </View>
        <TouchableOpacity>
          <Text className="text-app-dark-green text-2xl">account_circle</Text>
        </TouchableOpacity>
      </View>

      <View className="px-4 py-3 bg-app-background">
        <View className="flex-row items-center bg-white rounded-lg h-12 px-4">
          <Text className="text-app-gray">search</Text>
          <TextInput className="flex-1 ml-2 text-base" placeholder="Search a feeling…" />
        </View>
      </View>

      <View className="px-4 pt-4 pb-2">
        <Text className="text-2xl font-heading font-semibold text-app-dark-green">Duygu Akışı</Text>
      </View>

      <View className="p-4">
        {journalEntries.map((entry) => (
          <View key={entry.id} className="bg-white rounded-lg shadow-soft mb-6">
            <View className="p-4">
              <Text className="font-heading text-app-dark-green text-lg font-semibold">{entry.title}</Text>
              <Text className="text-app-gray text-base mt-2">{entry.content}</Text>
            </View>
            <View className="border-t border-gray-100 p-2 flex-row justify-around">
              <TouchableOpacity className="items-center gap-2 p-2.5">
                <View className="rounded-full bg-app-coral/20 p-2.5">
                  <Text className="text-app-coral">favorite</Text>
                </View>
                <Text className="text-app-gray text-sm">I felt it</Text>
              </TouchableOpacity>
              <TouchableOpacity className="items-center gap-2 p-2.5">
                <View className="rounded-full bg-app-peach/40 p-2.5">
                  <Text className="text-app-peach">menu_book</Text>
                </View>
                <Text className="text-app-gray text-sm">Read quietly</Text>
              </TouchableOpacity>
              <TouchableOpacity className="items-center gap-2 p-2.5">
                <View className="rounded-full bg-app-sage/40 p-2.5">
                  <Text className="text-app-sage">psychology_alt</Text>
                </View>
                <Text className="text-app-gray text-sm">Came from deep</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

export default DuyguAkisiScreen;
