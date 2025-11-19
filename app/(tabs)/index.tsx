// /screens/ChatsScreen.tsx
import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import Header from '../../components/Header';
import RecentChats from '../../components/RecentChats';
import Group from '../../components/Group';

export default function ChatsScreen() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* TOP HEADER */}
      <Header title="Chats" notifications={6} />

      {/* Recent chats list */}
      <RecentChats />

      {/* Example: a single group card (optional - remove if RecentChats already renders groups) */}
      <Group
        title="Kevin’s BP"
        typingText="Kate and Ann are typing..."
        time="12:32"
        messageCount={6}
        avatar={require('../../assets/images/bigpic.png')}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'black',
    flex: 1,
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 32,
  },
});
