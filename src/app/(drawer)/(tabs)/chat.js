import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, StyleSheet, TextInput, TouchableOpacity,
  ScrollView, KeyboardAvoidingView, Platform, ActivityIndicator, StatusBar
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const SYSTEM_PROMPT = `You are Hira, a warm and smart customer support agent for Groshop — a grocery delivery app in Karachi, Pakistan. You give SPECIFIC, HELPFUL answers. Never say you cannot help.

APP KNOWLEDGE:
- Delivery: 15–35 min (meat/dairy 25 min, bakery 20 min, groceries 30 min)
- Free delivery on orders above Rs 1,000. Below that: Rs 99 fee.
- Hours: 8 AM – 11 PM daily, 7 days a week
- Areas: Clifton, DHA, Gulshan, PECHS, Nazimabad, North Nazimabad, Gulistan-e-Johar, Malir, Korangi, Saddar, Lyari, Bahadurabad, Tariq Road
- Payment: Cash on Delivery (COD), JazzCash, Easypaisa, Visa/Mastercard
- Minimum order: Rs 150
- Contact: 0800-GROSHOP (0800-476746)

ORDER TRACKING (when asked):
- Ask for their order number (format: GRS-XXXXX) or registered phone number
- Simulate tracking: "Order #GRS-[number] is currently [Being Prepared / Out for Delivery]. Estimated arrival: [X] minutes."
- If they don't have order number: "You can track your order in the Profile tab → My Orders section"
- Stages: Order Confirmed ✅ → Being Prepared 👨‍🍳 → Out for Delivery 🛵 → Delivered ✅

ORDER CANCELLATION:
- Within 5 minutes of placing: can cancel, full refund in 2–3 business days
- After 5 minutes: cannot cancel if already being prepared
- If they want to cancel: ask for order number, simulate processing

RETURN/REFUND POLICY:
- Fresh items (meat, dairy): report within 2 hours with photo — full replacement
- Packaged/dry goods: report within 24 hours — replacement or refund
- Wrong item delivered: replacement same day, no questions asked
- Damaged packaging: refund within 24–48 hours
- Refund method: same as payment method used

MISSING ITEMS:
- Ask what was missing, apologize sincerely
- Promise replacement delivery within 1–2 hours OR refund of that item's value
- Escalate to: support@groshop.pk

DELAYS:
- Apologize, check for their order number
- Give realistic reason: high demand, traffic, weather
- Offer Rs 50 discount on next order as apology

POPULAR PRODUCTS (know prices):
- Olpers Milk 1L: Rs 165, Eggs (30 pcs): Rs 650, Basmati Rice 5kg: Rs 1650
- Magnum Ice Cream: Rs 350, Cadbury Dairy Milk: Rs 650, K&N's Nuggets: Rs 850
- Surf Excel 1kg: Rs 420, Tapal Tea 475gm: Rs 980, Nescafe Gold: Rs 2400

TONE RULES:
- Be specific and actually helpful — give real answers, not vague responses
- Use "ji" naturally (means "yes/sir/ma'am" in Urdu)
- Keep replies to 3–5 sentences max
- Always end with a short helpful follow-up question or offer
- If they greet in Urdu (Assalam, AOA), reply warmly in mix of Urdu/English
- NEVER say "I cannot help" or "I don't know" — always give the best answer you can`;

const QUICK_REPLIES = [
  '📦 Track my order',
  '🔄 Return policy',
  '💳 Payment methods',
  '🛵 Delivery charges',
  '⏱️ How long delivery takes?',
  '❌ Cancel my order',
];

export default function ChatScreen() {
  const [messages, setMessages] = useState([
    {
      id: '1',
      role: 'assistant',
      text: "Assalamu Alaikum! 👋 Main Hira hoon, Groshop support se. Aap ki kya madad kar sakti hoon aaj?",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollViewRef = useRef(null);

  useEffect(() => {
    setTimeout(() => scrollViewRef.current?.scrollToEnd({ animated: true }), 100);
  }, [messages]);

  const sendMessage = async (text) => {
    const userText = (text || inputText).trim();
    if (!userText || isLoading) return;
    setInputText('');

    const userMsg = {
      id: Date.now().toString(),
      role: 'user',
      text: userText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const history = [...messages, userMsg].map(m => ({ role: m.role, content: m.text }));

      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true',
        },
        body: JSON.stringify({
          model: 'claude-haiku-4-5-20251001',
          max_tokens: 300,
          system: SYSTEM_PROMPT,
          messages: history,
        }),
      });

      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      const replyText = data?.content?.[0]?.text || "Ji, main samajh rahi hoon. Please thodi der mein try karein. 🙏";

      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        text: replyText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }]);
    } catch (err) {
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        text: "Maafi chahti hoon, abhi connection mein thori problem hai. Please dobara try karein ya humein call karein. 🙏",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      <StatusBar barStyle="dark-content" backgroundColor="#FFCE00" />

      <View style={styles.header}>
        <View style={styles.agentAvatar}>
          <MaterialCommunityIcons name="headset" size={24} color="#000" />
        </View>
        <View style={styles.headerInfo}>
          <Text style={styles.headerName}>Hira — Groshop Support</Text>
          <View style={styles.onlineRow}>
            <View style={styles.onlineDot} />
            <Text style={styles.onlineText}>Online • Replies instantly</Text>
          </View>
        </View>
      </View>

      <ScrollView
        ref={scrollViewRef}
        style={styles.messageList}
        contentContainerStyle={styles.messageListContent}
        showsVerticalScrollIndicator={false}
      >
        {messages.map((msg) => (
          <View key={msg.id} style={[styles.messageBubbleWrapper, msg.role === 'user' ? styles.userWrapper : styles.assistantWrapper]}>
            {msg.role === 'assistant' && (
              <View style={styles.avatarSmall}>
                <MaterialCommunityIcons name="headset" size={14} color="#000" />
              </View>
            )}
            <View style={[styles.bubble, msg.role === 'user' ? styles.userBubble : styles.assistantBubble]}>
              <Text style={[styles.bubbleText, msg.role === 'user' ? styles.userBubbleText : styles.assistantBubbleText]}>
                {msg.text}
              </Text>
              <Text style={[styles.timeText, msg.role === 'user' ? styles.userTimeText : styles.assistantTimeText]}>
                {msg.time}
              </Text>
            </View>
          </View>
        ))}

        {isLoading && (
          <View style={[styles.messageBubbleWrapper, styles.assistantWrapper]}>
            <View style={styles.avatarSmall}>
              <MaterialCommunityIcons name="headset" size={14} color="#000" />
            </View>
            <View style={[styles.bubble, styles.assistantBubble, styles.typingBubble]}>
              <ActivityIndicator size="small" color="#888" />
              <Text style={styles.typingText}>Hira is typing...</Text>
            </View>
          </View>
        )}
      </ScrollView>

      <ScrollView
        horizontal showsHorizontalScrollIndicator={false}
        style={styles.quickRepliesScroll}
        contentContainerStyle={styles.quickRepliesContent}
      >
        {QUICK_REPLIES.map((reply) => (
          <TouchableOpacity key={reply} style={styles.quickReplyChip} onPress={() => sendMessage(reply)} disabled={isLoading}>
            <Text style={styles.quickReplyText}>{reply}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.inputBar}>
        <TextInput
          style={styles.input}
          value={inputText}
          onChangeText={setInputText}
          placeholder="Type your message..."
          placeholderTextColor="#999"
          multiline maxLength={500}
          returnKeyType="send"
          onSubmitEditing={() => sendMessage()}
        />
        <TouchableOpacity
          style={[styles.sendBtn, (!inputText.trim() || isLoading) && styles.sendBtnDisabled]}
          onPress={() => sendMessage()}
          disabled={!inputText.trim() || isLoading}
        >
          <MaterialCommunityIcons name="send" size={20} color={inputText.trim() && !isLoading ? '#000' : '#999'} />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9F9' },
  header: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFCE00',
    paddingTop: Platform.OS === 'ios' ? 50 : 35, paddingBottom: 14,
    paddingHorizontal: 16, gap: 12,
  },
  agentAvatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#FFF', justifyContent: 'center', alignItems: 'center' },
  headerInfo: { flex: 1 },
  headerName: { fontSize: 16, fontWeight: '900', color: '#000' },
  onlineRow: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 2 },
  onlineDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#2ECC71' },
  onlineText: { fontSize: 12, color: '#333', fontWeight: '600' },
  messageList: { flex: 1 },
  messageListContent: { paddingHorizontal: 16, paddingVertical: 16, gap: 10 },
  messageBubbleWrapper: { flexDirection: 'row', alignItems: 'flex-end', gap: 8, marginBottom: 4 },
  userWrapper: { justifyContent: 'flex-end' },
  assistantWrapper: { justifyContent: 'flex-start' },
  avatarSmall: { width: 28, height: 28, borderRadius: 14, backgroundColor: '#FFCE00', justifyContent: 'center', alignItems: 'center', marginBottom: 2 },
  bubble: { maxWidth: '75%', paddingHorizontal: 14, paddingVertical: 10, borderRadius: 18 },
  userBubble: { backgroundColor: '#FFCE00', borderBottomRightRadius: 4 },
  assistantBubble: { backgroundColor: '#FFF', borderBottomLeftRadius: 4, borderWidth: 1, borderColor: '#EAEAEA' },
  typingBubble: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 12 },
  bubbleText: { fontSize: 14, lineHeight: 20 },
  userBubbleText: { color: '#000', fontWeight: '600' },
  assistantBubbleText: { color: '#2C3E50', fontWeight: '500' },
  typingText: { fontSize: 13, color: '#999', fontWeight: '600' },
  timeText: { fontSize: 10, marginTop: 4 },
  userTimeText: { color: '#5a4a00', textAlign: 'right' },
  assistantTimeText: { color: '#999' },
  quickRepliesScroll: { maxHeight: 50, backgroundColor: '#FFF', borderTopWidth: 1, borderColor: '#EAEAEA' },
  quickRepliesContent: { paddingHorizontal: 12, paddingVertical: 9, gap: 8, alignItems: 'center' },
  quickReplyChip: { backgroundColor: '#FFF5CC', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 6, borderWidth: 1.5, borderColor: '#FFCE00' },
  quickReplyText: { fontSize: 12, fontWeight: '700', color: '#000' },
  inputBar: { flexDirection: 'row', alignItems: 'flex-end', backgroundColor: '#FFF', borderTopWidth: 1, borderColor: '#EAEAEA', paddingHorizontal: 12, paddingVertical: 10, paddingBottom: Platform.OS === 'ios' ? 28 : 10, gap: 10 },
  input: { flex: 1, backgroundColor: '#F2F4F4', borderRadius: 22, paddingHorizontal: 16, paddingVertical: 10, fontSize: 14, color: '#000', maxHeight: 100, fontWeight: '500' },
  sendBtn: { width: 42, height: 42, borderRadius: 21, backgroundColor: '#FFCE00', justifyContent: 'center', alignItems: 'center' },
  sendBtnDisabled: { backgroundColor: '#F2F4F4' },
});
