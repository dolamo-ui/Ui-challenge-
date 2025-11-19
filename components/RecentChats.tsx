import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  ImageSourcePropType,
  TouchableOpacity,
  Alert,
} from 'react-native';

interface Chat {
  id: string;
  name: string;
  avatar: ImageSourcePropType; 
  message: string;
  time: string;
  count?: number;
  typing?: boolean;
  active?: boolean;
}

const chats: Chat[] = [
  {
    id: '1',
    name: 'Phillip Geidt',
    avatar: require('../assets/images/Phillip.png'),
    message: 'Phillip is typing...',
    time: '11:34',
    count: 6,
    typing: true,
    active: true,
  },
  {
    id: '2',
    name: 'Kierra from Match',
    avatar: require('../assets/images/KierraF.png'),
    message: '🔘 Voice message',
    time: '11:05',
    count: 2,
  },
  {
    id: '3',
    name: 'Mike Smith',
    avatar: require('../assets/images/mile.png'),
    message: 'Yes, put my name down in that list of the donations.',
    time: '10:31',
  },
  {
    id: '4',
    name: 'Stacey Neighbor',
    avatar: require('../assets/images/Stacey.png'),
    message: 'Hi! Her mom already used it',
    time: '08:12',
  },
];

const RecentChats: React.FC = () => {
  return (
    <View style={styles.outerWrapper}>
      <View style={styles.container}>
        <Text style={styles.sectionTitle}>Recent Chat</Text>

        <ScrollView
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        >
          {chats.map(chat => (
            <TouchableOpacity
              key={chat.id}
              style={styles.chatRow}
              activeOpacity={0.75}
              onPress={() => Alert.alert(`Opening chat with ${chat.name}`)}
            >
              <View style={styles.avatarWrapper}>
                <Image source={chat.avatar} style={styles.avatar} />

                {chat.active && <View style={styles.activeDot} />}
              </View>

              <View style={styles.chatText}>
                <Text style={styles.chatName}>{chat.name}</Text>

                <Text
                  style={[
                    styles.chatMessage,
                    chat.typing ? { color: '#555', fontStyle: 'italic' } : {},
                  ]}
                  numberOfLines={1}
                  ellipsizeMode="tail"
                >
                  {chat.message}
                </Text>
              </View>

              <View style={styles.chatMeta}>
                <Text style={styles.time}>{chat.time}</Text>

                {chat.count ? (
                  <View style={styles.countContainer}>
                    <Text style={styles.countText}>{chat.count}</Text>
                  </View>
                ) : null}
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </View>
  );
};

export default RecentChats;

const styles = StyleSheet.create({
  outerWrapper: {
    width: '100%',
  },
  container: {
    backgroundColor: '#fff',
    borderRadius: 22,
    marginTop: 5,
    marginBottom: 35,
    marginHorizontal: -13,
    paddingVertical: 45,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontWeight: '600',
    marginBottom: 15,
    fontSize: 14,
    color: '#777',
    marginLeft: 4,
  },
  listContainer: {
    paddingBottom: 8,
  },
  chatRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
    paddingHorizontal: 4,
  },
  avatarWrapper: {
    width: 55,
    height: 65,
    marginRight: 15,
    position: 'relative',
  },
  avatar: {
    width: 67,
    height: 67,
    borderRadius: 30,
    resizeMode: 'cover',
  },
  activeDot: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#2ecc71',
    borderWidth: 2,
    borderColor: '#fff',
  },
  chatText: {
    flex: 1,
  },
  chatName: {
    fontSize: 22,
    fontWeight: '500',
  },
  chatMessage: {
    marginTop: 3,
    color: '#555',
    fontSize: 14,
  },
  chatMeta: {
    alignItems: 'flex-end',
    marginLeft: 8,
  },
  time: {
    color: '#888',
    fontSize: 13,
  },
  countContainer: {
    marginTop: 6,
    backgroundColor: 'yellow',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 50,
  },
  countText: {
    fontSize: 13,
    color: '#000',
    fontWeight: '600',
  },
});
