import React from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';

const YaziOlusturmaScreen = () => {
  return (
    <View className="flex-1 bg-background-light dark:bg-background-dark">
      <View className="flex-row items-center p-4">
        <TouchableOpacity className="size-12 items-center justify-center rounded-full hover:bg-black/5">
          <Text className="text-text-primary dark:text-background-light">arrow_back</Text>
        </TouchableOpacity>
        <Text className="text-text-primary dark:text-background-light text-lg font-heading font-semibold flex-1 text-center">Yazı Oluşturma</Text>
        <View className="size-12" />
      </View>
      <ScrollView className="p-4">
        <TextInput
          className="bg-white dark:bg-background-dark h-14 rounded-lg p-4 text-base text-text-primary dark:text-background-light mb-6"
          placeholder="What’s on your mind today?"
          placeholderTextColor="#6B6B6B"
        />
        <TextInput
          className="bg-white dark:bg-background-dark min-h-[240px] rounded-lg p-4 text-base text-text-primary dark:text-background-light mb-6"
          placeholder="Let your thoughts flow freely..."
          placeholderTextColor="#6B6B6B"
          multiline
        />
        <View className="mb-6">
          <Text className="text-text-primary dark:text-background-light text-base font-heading font-semibold px-1 mb-3">Notebook</Text>
          {/* Implement a custom picker component here */}
        </View>
        <View className="mb-6">
          <Text className="text-text-primary dark:text-background-light text-base font-heading font-semibold px-1 mb-3">Visibility</Text>
          <View className="flex-row justify-around">
            <TouchableOpacity className="items-center justify-center gap-2 p-4 rounded-lg bg-primary">
              <Text className="text-white">lock</Text>
              <Text className="text-sm font-medium text-white">Only Me</Text>
            </TouchableOpacity>
            {/* Other visibility options */}
          </View>
        </View>
        <View className="mb-6">
          <Text className="text-text-primary dark:text-background-light text-base font-heading font-semibold px-1 mb-3">How are you feeling?</Text>
          <View className="flex-row flex-wrap gap-3">
            <TouchableOpacity className="px-4 py-2 rounded-full bg-accent-peach/30">
              <Text className="text-sm font-medium text-text-primary">Longing</Text>
            </TouchableOpacity>
            {/* Other feeling options */}
          </View>
        </View>
        <TouchableOpacity className="bg-primary h-14 rounded-lg flex-row items-center justify-center gap-2.5">
          <Text className="text-base font-semibold text-white">Publish</Text>
          <Text className="text-white">light_mode</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default YaziOlusturmaScreen;
