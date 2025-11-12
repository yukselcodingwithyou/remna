import React from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';
// Mock Picker component, you might use a library like @react-native-picker/picker
const Picker = ({ children }) => <View>{children}</View>;
const PickerItem = ({ label }) => <Text>{label}</Text>;

const CreateEntryScreen = () => {
  const feelings = ['Longing', 'Hope', 'Silence', 'Gratitude', 'Joy'];
  const visibilities = [
    { icon: 'lock', label: 'Only Me' },
    { icon: 'visibility_off', label: 'Anonymous' },
    { icon: 'groups', label: 'Followers' },
  ];

  return (
    <View className="flex-1 bg-background-light dark:bg-background-dark">
      <View className="flex-row items-center justify-between p-4 bg-background-light dark:bg-background-dark shadow-soft">
        <TouchableOpacity>
          <Text className="text-text-heading dark:text-white">arrow_back</Text>
        </TouchableOpacity>
        <Text className="font-heading text-lg font-semibold text-text-heading dark:text-white">Create Entry</Text>
        <Text className="text-text-heading dark:text-white">fingerprint</Text>
      </View>
      <ScrollView className="flex-1" contentContainerStyle={{ padding: 16 }}>
        <TextInput
          className="h-14 w-full rounded-lg bg-white dark:bg-gray-800 p-4 text-base text-text-body dark:text-gray-300 shadow-soft mb-6"
          placeholder="What’s on your mind today?"
        />
        <TextInput
          className="min-h-[192px] w-full rounded-lg bg-white dark:bg-gray-800 p-4 text-base text-text-body dark:text-gray-300 shadow-soft mb-8"
          placeholder="Write your thoughts and feelings here..."
          multiline
        />
        <Picker>
          <PickerItem label="Dream Diary" />
          <PickerItem label="Broken Hearts" />
          <PickerItem label="Loneliness Notes" />
        </Picker>

        <View className="my-8">
          <Text className="font-heading px-1 text-base font-semibold text-text-heading dark:text-white mb-3">Visibility</Text>
          <View className="flex-row justify-between">
            {visibilities.map((item, index) => (
              <TouchableOpacity key={index} className={`flex-1 items-center justify-center gap-2 rounded-lg p-3 mx-1 ${index === 0 ? 'bg-primary' : 'bg-white dark:bg-gray-800'}`}>
                <Text className={`${index === 0 ? 'text-text-heading' : 'text-text-body dark:text-gray-300'}`}>{item.icon}</Text>
                <Text className={`text-sm font-medium ${index === 0 ? 'text-text-heading' : 'text-text-body dark:text-gray-300'}`}>{item.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View className="mb-8">
          <Text className="font-heading px-1 text-base font-semibold text-text-heading dark:text-white mb-3">How are you feeling? (Optional)</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="-mx-4 px-4">
            {feelings.map((feeling, index) => (
              <TouchableOpacity key={index} className={`rounded-full border px-4 py-2 mr-2 ${index === 1 ? 'bg-peach border-peach' : 'bg-white dark:bg-gray-800 border-coral/50'}`}>
                <Text className={`text-sm font-medium ${index === 1 ? 'text-text-heading' : 'text-text-body dark:text-gray-300'}`}>{feeling}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </ScrollView>
      <View className="p-4 bg-background-light dark:bg-background-dark">
        <TouchableOpacity className="h-14 w-full flex-row items-center justify-center gap-3 rounded-lg bg-primary">
          <Text className="font-heading text-base font-semibold text-text-heading">local_fire_department</Text>
          <Text className="font-heading text-base font-semibold text-text-heading">Publish</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default CreateEntryScreen;
