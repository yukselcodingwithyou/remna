import React from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Image } from 'react-native';
import { journalEntries, feelings } from './data/sample-data';

const DuyguAkisiScreenV2 = () => {
  const [activeFeeling, setActiveFeeling] = React.useState(feelings[0]);

  return (
    <View className="flex-1 bg-background-light dark:bg-background-dark">
      <View className="flex-row items-center p-4 bg-background-light/80">
        <View className="flex-row items-center gap-2">
          <Text className="text-text-primary text-3xl">fingerprint</Text>
          <Text className="text-text-primary text-xl font-heading font-semibold">Remna</Text>
        </View>
        <View className="ml-auto">
          <Image
            className="size-10 rounded-full"
            source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBiUI7ei9BnpfEpX3aqGsmi8AUvS_3_KV6w2UA-44KNBn7Nh16h1bda0VjNt_XDuj9Y8--m0CSnLLYVQIlFAc74fLz5h8O20KBSeDCj9feDMgDwynTvesREGpW8H35qnle9gqWp6LOcn2VxwWxvDMKoVpw5Pq_C330_oM8nokewhW4YFcuaVUsdnd_08teD0spZSOkJ-CU4l_-gvd1o8HV537jePbr_ilvJfj7Vx95OiweRbeD8aYiIEpQB5qsd5De72Th4vbVlFqM' }}
          />
        </View>
      </View>
      <ScrollView className="flex-1 px-4 py-2">
        <Text className="text-text-primary text-lg font-heading font-semibold pb-3">Most felt today</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="pb-2 -mx-4 px-4">
          {feelings.map((feeling) => (
            <TouchableOpacity
              key={feeling}
              className={`h-10 items-center justify-center rounded-full px-5 mr-3 ${activeFeeling === feeling ? 'bg-primary/70' : 'bg-white'}`}
              onPress={() => setActiveFeeling(feeling)}
            >
              <Text className={`${activeFeeling === feeling ? 'text-white' : 'text-text-secondary'} text-sm font-medium`}>{feeling.toLowerCase()}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        <View className="space-y-6 pb-24 mt-6">
          {journalEntries.map((entry) => (
            <View key={entry.id} className={`rounded-xl p-5 space-y-4 ${entry.id === 1 ? 'bg-peach/30' : entry.id === 2 ? 'bg-sage/30' : 'bg-coral/20'}`}>
              <Text className="text-text-primary text-xl font-heading font-semibold">{entry.title}</Text>
              <Text className="text-text-secondary text-base">{entry.content}</Text>
              <View className="flex-row items-center gap-2 pt-2">
                <TouchableOpacity className="flex-row items-center gap-2 rounded-full bg-white px-4 py-2 self-start">
                  <Text className="text-base">favorite_border</Text>
                  <Text className="text-sm text-text-secondary font-medium">I felt it</Text>
                </TouchableOpacity>
                <TouchableOpacity className="flex-row items-center gap-2 rounded-full bg-white px-4 py-2 self-start">
                  <Text className="text-base">import_contacts</Text>
                  <Text className="text-sm text-text-secondary font-medium">Read quietly</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
      <TouchableOpacity className="absolute bottom-6 right-6 size-16 bg-primary rounded-full items-center justify-center">
        <Text className="text-white text-3xl">edit</Text>
      </TouchableOpacity>
    </View>
  );
};

export default DuyguAkisiScreenV2;
