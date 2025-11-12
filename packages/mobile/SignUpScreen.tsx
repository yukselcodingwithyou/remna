import React from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';

const SignUpScreen = () => {
  const moods = ['😊', '😌', '😢', '🤔'];

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }} className="bg-background-light dark:bg-background-dark p-4">
      <View className="w-full max-w-md mx-auto">
        <View className="w-full bg-white dark:bg-background-dark rounded-xl shadow-soft p-6">
          <View className="text-center mb-6">
            <Text className="font-heading text-text-light dark:text-text-dark text-3xl font-semibold">Remna</Text>
            <Text className="text-subtle-text text-base mt-2">Anonymous, but sincerely yours.</Text>
          </View>
          <View className="items-center mb-6">
            <TouchableOpacity className="h-32 w-32 bg-gray-100 dark:bg-gray-800 rounded-full items-center justify-center">
              <Text className="text-gray-400 dark:text-gray-500 text-5xl">add_reaction</Text>
            </TouchableOpacity>
            <Text className="text-text-light dark:text-text-dark text-lg font-medium mt-4">Choose your symbol</Text>
          </View>
          <View className="mb-6">
            <Text className="text-text-light dark:text-text-dark text-base font-medium mb-2">Nickname</Text>
            <TextInput
              className="h-14 w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-background-light dark:bg-gray-800 p-4 text-base"
              placeholder="Choose a name"
            />
          </View>
          <View className="items-center mb-6">
            <Text className="text-subtle-text text-sm font-bold mb-3">How are you feeling today?</Text>
            <View className="flex-row gap-4">
              {moods.map((mood, index) => (
                <TouchableOpacity key={index} className="h-14 w-14 rounded-full items-center justify-center bg-peach/30 opacity-60">
                  <Text className="text-3xl">{mood}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
          <TouchableOpacity className="h-14 w-full rounded-lg bg-primary items-center justify-center">
            <Text className="font-bold text-lg text-white dark:text-gray-900">Start writing</Text>
          </TouchableOpacity>
        </View>
        <View className="flex-row items-center justify-center gap-4 py-8">
          <Text className="text-subtle-text text-xs font-medium">Terms of Service</Text>
          <Text className="text-subtle-text text-xs">·</Text>
          <Text className="text-subtle-text text-xs font-medium">Privacy Policy</Text>
        </View>
      </View>
    </ScrollView>
  );
};

export default SignUpScreen;
