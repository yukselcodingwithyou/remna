import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { notifications } from './data/sample-data';

const NotificationsScreenV2 = () => {
  const colorMap = {
    coral: 'text-remna-coral bg-remna-coral/20',
    primary: 'text-remna-primary bg-remna-primary/20',
    sage: 'text-remna-sage bg-remna-sage/20',
    peach: 'text-remna-peach bg-remna-peach/20',
  };

  return (
    <View className="flex-1 bg-remna-background">
      <View className="flex-row items-center p-4 bg-remna-background">
        <TouchableOpacity className="p-2">
          <Text className="text-remna-text-heading text-2xl">arrow_back</Text>
        </TouchableOpacity>
        <Text className="text-remna-text-heading text-xl font-heading font-semibold flex-1 text-center">Echoes</Text>
        <TouchableOpacity className="p-2">
          <Text className="text-remna-text-heading text-2xl">settings</Text>
        </TouchableOpacity>
      </View>
      <ScrollView className="px-4 pt-6 pb-8">
        {notifications.map((notification) => (
          <View key={notification.id} className="flex-row items-center gap-4 bg-white p-4 min-h-[80px] rounded-lg shadow-soft mb-4">
            <View className={`size-12 items-center justify-center rounded-full ${colorMap[notification.color].split(' ')[1]}`}>
              <Text className={`${colorMap[notification.color].split(' ')[0]} text-2xl`}>{notification.icon}</Text>
            </View>
            <View className="flex-1">
              <Text className="text-remna-text-heading text-base font-medium">{notification.title}</Text>
              {notification.subtitle && <Text className="text-remna-text-body text-sm mt-1">{notification.subtitle}</Text>}
              <Text className="text-remna-text-body text-sm mt-1">{notification.timestamp}</Text>
            </View>
            {notification.isNew && <View className="size-2 rounded-full bg-remna-primary" />}
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

export default NotificationsScreenV2;
