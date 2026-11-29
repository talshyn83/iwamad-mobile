import React, { useEffect, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useChat } from '../hooks/useChat';
import { sendMessage } from '../lib/chat';
import { askNotificationPermission } from '../lib/notifications';

type ChatPanelProps = {
  eventId: number;
  eventTitle: string;
};

export function ChatPanel({ eventId, eventTitle }: ChatPanelProps) {
  const { messages, status } = useChat(eventId, eventTitle);
  const [text, setText] = useState('');

  useEffect(() => {
    askNotificationPermission();
  }, []);

  const trimmed = text.trim();
  const isDisabled = trimmed.length === 0;

  const handleSend = async () => {
    if (isDisabled) return;
    setText('');
    await sendMessage(eventId, trimmed);
  };

  // Новые сообщения сверху
  const reversedMessages = [...messages].reverse();

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Live chat</Text>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={text}
          onChangeText={setText}
          placeholder="Write a message"
          maxLength={200}
        />
        <Pressable
          style={[styles.button, isDisabled && styles.buttonDisabled]}
          onPress={handleSend}
          disabled={isDisabled}
        >
          <Text style={styles.buttonText}>Send</Text>
        </Pressable>
      </View>

      {status === 'connecting' && (
        <Text style={styles.statusText}>Connecting</Text>
      )}
      {status === 'error' && (
        <Text style={styles.statusText}>Chat unavailable</Text>
      )}
      {status === 'live' && reversedMessages.length === 0 && (
        <Text style={styles.statusText}>No messages yet</Text>
      )}

      {reversedMessages.map((msg) => (
        <View key={msg.id} style={styles.messageRow}>
          <Text style={styles.messageText}>
            {msg.author}: {msg.text}
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 24,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    gap: 12,
  },
  heading: {
    fontSize: 18,
    fontWeight: '700',
  },
  inputRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  input: {
    flex: 1,
    minHeight: 44,
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 8,
    paddingHorizontal: 12,
  },
  button: {
    minHeight: 44,
    paddingHorizontal: 16,
    backgroundColor: '#2563eb',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#94a3b8',
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '600',
  },
  statusText: {
    color: '#64748b',
    fontSize: 14,
  },
  messageRow: {
    paddingVertical: 6,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e2e8f0',
  },
  messageText: {
    fontSize: 15,
  },
});