
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface HeaderProps {
  title: string;
  notifications?: number;
}

interface User {
  id: string;
  name: string;
  avatar: any; 
  isActive?: boolean;
}

const users: User[] = [
  { id: '1', name: 'Mira', avatar: require('../assets/images/Mira.png'), isActive: true },
  { id: '2', name: 'Phill', avatar: require('../assets/images/Phill.png'), isActive: true },
  { id: '3', name: 'Mike', avatar: require('../assets/images/Mike.png') },
  { id: '4', name: 'Kierra', avatar: require('../assets/images/Kierra.png') },
];

const Header: React.FC<HeaderProps> = ({ title, notifications = 0 }) => {
  return (
    <View style={styles.container}>
      {/* Header row */}
      <View style={styles.topHeaderRow}>
        <TouchableOpacity style={styles.iconCircle} activeOpacity={0.8}>
          <Ionicons name="chevron-back" size={22} color="#222" />
        </TouchableOpacity>

        <Text style={styles.title}>{title}</Text>

        <View style={styles.profileWrapper}>
          <View style={styles.profileCircle}>
            <Ionicons name="person-outline" size={22} color="#222" />
          </View>
          {notifications ? (
            <View style={styles.notificationBubble}>
              <Text style={styles.notificationText}>{notifications}</Text>
            </View>
          ) : null}
        </View>
      </View>

      
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.topRow}
        contentContainerStyle={styles.topRowContent}
      >
        {users.map((user) => (
          <View key={user.id} style={styles.userContainer}>
            <View style={styles.userCircle}>
              <Image source={user.avatar} style={styles.userImage} />
              {user.isActive && <View style={styles.activeDot} />}
              <Text style={styles.userNameInside}>{user.name}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#d1d4d3',
    paddingHorizontal: 20,
    paddingTop: 30,
    marginTop: -15,
    paddingBottom: 18,
    marginHorizontal: -13,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  topHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#bfc3c2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    flex: 1,
    textAlign: 'center',
    fontSize: 20,
    fontWeight: '700',
    color: '#222',
  },
  profileWrapper: {
    width: 42,
    height: 42,
    position: 'relative',
  },
  profileCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationBubble: {
    position: 'absolute',
    top: -4,
    right: -4,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#e7ff8c',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
  },
  notificationText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#000',
  },
  topRow: {
    marginTop: 12,
  },
  topRowContent: {
    paddingVertical: 6,
    paddingHorizontal: 4,
  },
  userContainer: {
    marginRight: 4,
  },
  userCircle: {
    width: 87,
    height: 87,
    borderRadius: 19,
    backgroundColor: '#fff',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingTop: 5,
  },
  userImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  userNameInside: {
    marginTop: 6,
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
  activeDot: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#4cd137',
    borderWidth: 2,
    borderColor: '#fff',
  },
});
