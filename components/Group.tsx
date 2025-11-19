import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  useWindowDimensions,
  ImageSourcePropType,
  TouchableOpacity,
  Alert,
} from 'react-native';

interface GroupChatProps {
  title: string;
  typingText?: string;
  time: string;
  messageCount?: number;
  avatar: ImageSourcePropType;
}

const Group: React.FC<GroupChatProps> = ({
  title,
  typingText,
  time,
  messageCount = 0,
  avatar,
}) => {
  const { width: screenWidth } = useWindowDimensions();

  const horizontalPadding = 16;
  const containerWidth = Math.max(320, screenWidth - horizontalPadding * 2);
  const avatarSize = Math.round(Math.max(56, Math.min(96, containerWidth * 0.18)));
  const avatarBorderRadius = Math.round(avatarSize * 0.2);
  const metaWidth = Math.round(containerWidth * 0.18);

  const onTextPress = () => {
    Alert.alert('Open chat', `Opening chat: ${title}`);
  };

  return (
    <View
      style={[
        styles.container,
        {
          width: '107%',
          paddingHorizontal: 20,
          paddingVertical: 18,
          marginHorizontal: 20,
        },
      ]}
    >
      {/* LEFT COLUMN (Label + Avatar) */}
      <View style={[styles.avatarColumn, { marginRight: 14 }]}>
        <Text style={[styles.aboveLabel, { fontSize: 13 }]}>Group Chat</Text>

        <Image
          source={avatar}
          style={{
            width: avatarSize,
            height: avatarSize,
            borderRadius: avatarBorderRadius,
            marginTop: 6,
            resizeMode: 'cover',
          }}
        />
      </View>

      {/* MIDDLE: title + typing/message — ONLY THIS AREA IS CLICKABLE */}
      <TouchableOpacity
        activeOpacity={0.75}
        onPress={onTextPress}
        style={{ flex: 1 }}
      >
        <View style={styles.textBlock}>
          <Text style={[styles.title, { fontSize: Math.max(16, Math.round(avatarSize * 0.24)) }]}>
            {title}
          </Text>

          {typingText ? (
            <Text style={[styles.typing, { fontSize: Math.max(13, Math.round(avatarSize * 0.18)) }]}>
              {typingText}
            </Text>
          ) : null}
        </View>
      </TouchableOpacity>

      {/* RIGHT: time + count */}
      <View style={[styles.metaBlock, { width: metaWidth }]}>
        <Text style={[styles.time, { fontSize: Math.max(12, Math.round(avatarSize * 0.16)) }]}>
          {time}
        </Text>

        {messageCount ? (
          <View
            style={[
              styles.badge,
              { paddingHorizontal: Math.max(8, Math.round(avatarSize * 0.12)) },
            ]}
          >
            <Text style={[styles.badgeText, { fontSize: Math.max(12, Math.round(avatarSize * 0.16)) }]}>
              {messageCount}
            </Text>
          </View>
        ) : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    // only top corners rounded
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    alignSelf: 'center',
    marginVertical: -30,
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 3,
  },

  avatarColumn: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },

  aboveLabel: {
    color: '#444',
    fontWeight: '700',
  },

  textBlock: {
    flex: 1,
    justifyContent: 'center',
  },

  title: {
    fontWeight: '700',
    color: '#111',
  },

  typing: {
    marginTop: 4,
    color: '#888',
    fontStyle: 'italic',
  },

  metaBlock: {
    alignItems: 'flex-end',
    justifyContent: 'center',
  },

  time: {
    color: '#888',
    marginBottom: 6,
  },

  badge: {
    backgroundColor: 'yellow',
    borderRadius: 20,
    paddingVertical: 6,
  },

  badgeText: {
    fontWeight: '700',
    color: '#111',
  },
});

export default Group;
