import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { useAuth } from '../context/AuthContext';
import { useChat } from '../hooks/useChat';
import { sendMessage } from '../lib/chat';

export function ChatPanel({
  eventId,
  eventTitle,
}: {
  eventId: number;
  eventTitle: string;
}) {
  const { user } = useAuth();
  const { messages, status } = useChat(eventId, eventTitle);
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);

  async function handleSend() {
    const trimmed = text.trim();
    if (!trimmed || sending) return;
    setSending(true);
    try {
      await sendMessage(eventId, trimmed);
      setText('');
    } finally {
      setSending(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Live chat</Text>

      {status === 'connecting' ? (
        <Text style={styles.muted}>Loading messages...</Text>
      ) : messages.length === 0 ? (
        <Text style={styles.muted}>No messages yet.</Text>
      ) : (
        <View style={styles.list}>
          {messages.map((m) => (
            <View key={m.id} style={styles.messageRow}>
              <Text style={styles.messageText}>
                <Text style={styles.author}>{m.author}: </Text>
                {m.text}
              </Text>
            </View>
          ))}
        </View>
      )}

      {user ? (
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            placeholder="Write a message..."
            value={text}
            onChangeText={setText}
            maxLength={200}
          />
          <Pressable
            style={[styles.sendButton, sending && styles.disabled]}
            disabled={sending}
            onPress={handleSend}
          >
            <Text style={styles.sendButtonText}>Send</Text>
          </Pressable>
        </View>
      ) : (
        <Pressable
          style={styles.signInButton}
          onPress={() => router.push('/login')}
        >
          <Text style={styles.signInButtonText}>Sign in to chat</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#e5e5e5',
    gap: 12,
  },
  heading: {
    fontSize: 18,
    fontWeight: '700',
  },
  muted: {
    color: '#666',
    fontSize: 14,
  },
  list: {
    gap: 8,
  },
  messageRow: {
    backgroundColor: '#f5f5f5',
    padding: 10,
    borderRadius: 8,
  },
  messageText: {
    fontSize: 15,
  },
  author: {
    fontWeight: '700',
  },
  inputRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
  },
  sendButton: {
    backgroundColor: '#0a7ea4',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
  },
  sendButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  disabled: {
    opacity: 0.5,
  },
  signInButton: {
    minHeight: 44,
    backgroundColor: '#111',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  signInButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
});