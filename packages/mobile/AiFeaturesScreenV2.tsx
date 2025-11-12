import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Switch } from 'react-native';

const AiFeaturesScreenV2 = () => {
  const [isModerationEnabled, setModerationEnabled] = useState(true);
  const [isEmotionAnalysisEnabled, setEmotionAnalysisEnabled] = useState(true);
  const [isWritingSuggestionEnabled, setWritingSuggestionEnabled] = useState(false);

  return (
    <View style={{ flex: 1, backgroundColor: '#F7F5F2' }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, backgroundColor: '#F7F5F2' }}>
        <Text style={{ fontSize: 24, color: '#2E3A2F' }}>fingerprint</Text>
        <Text style={{ fontSize: 18, fontWeight: '600', color: '#2E3A2F', flex: 1, textAlign: 'center' }}>Our Gentle AI Helpers</Text>
        <View style={{ width: 40 }} />
      </View>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text style={{ fontSize: 28, fontWeight: '600', color: '#2E3A2F', textAlign: 'center', marginBottom: 12 }}>A Helping Hand for Your Journey</Text>
        <Text style={{ fontSize: 16, color: '#6B6B6B', textAlign: 'center', marginBottom: 32, paddingHorizontal: 16 }}>
          Remna's AI is designed to gently support your journey of self-reflection, not to intrude.
        </Text>

        <View style={{ gap: 24 }}>
          {/* AI Moderation Card */}
          <View style={{ backgroundColor: 'white', padding: 20, borderRadius: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 12 }}>
            <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 16 }}>
              <View style={{ width: 48, height: 48, borderRadius: 8, backgroundColor: '#FFD7C2', alignItems: 'center', justifyContent: 'center' }}>
                <Text>shield_with_heart</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 16, fontWeight: '600', color: '#2E3A2F' }}>A Safe Space to Express</Text>
                <Text style={{ fontSize: 14, color: '#6B6B6B', marginTop: 4 }}>
                  Gently flags potentially harsh language to help you reflect on your words and maintain a positive journaling environment.
                </Text>
              </View>
            </View>
            <View style={{ alignItems: 'flex-end', marginTop: 16 }}>
              <Switch
                trackColor={{ false: "#767577", true: "#a8d0e6" }}
                thumbColor={isModerationEnabled ? "#f4f3f4" : "#f4f3f4"}
                onValueChange={() => setModerationEnabled(previousState => !previousState)}
                value={isModerationEnabled}
              />
            </View>
          </View>
          {/* Other feature cards would follow a similar structure */}
        </View>

        <TouchableOpacity style={{ marginTop: 48, backgroundColor: '#a8d0e6', paddingVertical: 14, borderRadius: 12, alignItems: 'center' }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: '#2E3A2F' }}>Return to Journal</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default AiFeaturesScreenV2;
