import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { notifications } from './data/sample-data';

const NotificationsScreen = () => {
  const colorMap = {
    coral: 'bg-coral/20 text-[#D95B5B]',
    primary: 'bg-primary/20 text-[#3C89B0]',
    sage: 'bg-sage/40 text-[#4A8C4D]',
    peach: 'bg-peach/40 text-[#E58C62]',
  };

  return (
    <View className="flex-1 bg-background-light">
      <View className="flex-row items-center justify-between px-4 pt-4 pb-2 bg-background-light">
        <TouchableOpacity>
          <Text className="text-text-heading text-2xl">arrow_back</Text>
        </TouchableOpacity>
        <Text className="font-heading text-text-heading text-lg font-semibold">Echoes</Text>
        <TouchableOpacity>
          <Text className="text-sm font-medium text-text-body/80">Clear all</Text>
        </TouchableOpacity>
      </View>
      <ScrollView className="px-4 py-4">
        {notifications.map((notification) => (
          <View key={notification.id} className="flex-row items-center gap-4 bg-white p-4 rounded-lg shadow-soft mb-3">
            <View className={`size-12 items-center justify-center rounded-full ${colorMap[notification.color].split(' ')[0]}`}>
              <Text className={`${colorMap[notification.color].split(' ')[1]} text-2xl`}>{notification.icon}</Text>
            </View>
            <View className="flex-1">
              <Text className="text-text-heading text-base font-medium">{notification.title}</Text>
              {notification.subtitle && <Text className="text-text-body text-sm mt-1">{notification.subtitle}</Text>}
              <Text className="text-text-body text-sm mt-1">{notification.timestamp}</Text>
            </View>
            <Text className="text-text-body/50 text-2xl">chevron_right</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

export default NotificationsScreen;
