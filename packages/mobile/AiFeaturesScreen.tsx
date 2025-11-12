import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';

const AiFeaturesScreen = () => {
  const features = [
    {
      title: 'Gentle Moderation',
      description: 'The AI helps keep this a safe space by softly flagging potentially harsh language...',
      icon: 'health_and_safety',
      color: 'bg-peach',
      example: { text: 'I had a horrible day today.', suggestion: 'This word may sound harsh...' }
    },
    {
      title: 'Understand Your Feelings',
      description: 'After you publish, the AI helps you reflect by identifying the core emotions in your entry.',
      icon: 'psychology',
      color: 'bg-sage',
      example: { tag: 'Your entry mostly expresses longing.' }
    },
    {
      title: 'Inspired Writing',
      description: 'When you feel stuck, the AI can offer thoughtful prompts based on your recent emotional state...',
      icon: 'lightbulb',
      color: 'bg-blue',
      example: { button: 'Ask AI' }
    }
  ];

  return (
    <View className="flex-1 bg-background-light dark:bg-background-dark">
      <View className="flex-row items-center p-4 bg-background-light dark:bg-background-dark">
        <TouchableOpacity>
          <Text className="text-text-heading dark:text-white text-3xl">arrow_back</Text>
        </TouchableOpacity>
        <Text className="text-text-heading dark:text-white text-lg font-heading font-semibold flex-1 text-center">AI Features</Text>
        <View className="w-10" />
      </View>
      <ScrollView className="flex-1" contentContainerStyle={{ padding: 16 }}>
        <Text className="text-text-heading dark:text-white text-3xl font-bold font-heading text-center">How Remna Assists You</Text>
        <Text className="text-text-body dark:text-gray-300 text-base text-center my-3">Our AI is designed to support your journaling journey with gentle, insightful assistance.</Text>
        {features.map((feature, index) => (
          <View key={index} className={`rounded-lg p-5 shadow-soft my-2 ${feature.color}/50`}>
            <View className="flex-row items-center gap-3 mb-3">
              <View className={`items-center justify-center size-10 rounded-full ${feature.color}`}>
                <Text className="text-white">{feature.icon}</Text>
              </View>
              <Text className="text-text-heading dark:text-white text-lg font-bold font-heading">{feature.title}</Text>
            </View>
            <Text className="text-text-body dark:text-gray-300 text-base mb-4">{feature.description}</Text>
            {/* Example sections would need more complex components */}
          </View>
        ))}
      </ScrollView>
      <View className="p-4 mt-auto">
        <TouchableOpacity className="w-full rounded-lg bg-blue px-6 py-4 items-center">
          <Text className="text-base font-semibold text-white">Start Journaling</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default AiFeaturesScreen;
