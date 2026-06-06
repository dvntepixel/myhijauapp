import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  SafeAreaView, StatusBar, ScrollView, TextInput, Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const C = {
  moss: '#2C3424', cypress: '#4C583E', olive: '#768064',
  cedar: '#959581', aloe: '#DADED8', bg: '#E8EDE4', white: '#ffffff',
};

const FAQS = [
  { q: 'How do I earn points?',             a: 'You earn points by logging eco-friendly activities — recycling, public transport, cycling, and shopping at local stores.' },
  { q: 'How is recycling weight verified?',  a: 'You submit a GPS-tagged photo of your recyclables. Our team reviews and approves within 24 hours.' },
  { q: 'Can I use the app as a tourist?',    a: 'Yes! International visitors can sign up with email. Malaysian residents can use My Digital ID for faster access.' },
  { q: 'When do I get my reward?',           a: 'Rewards are sent to your registered email within 1–2 working days after redemption.' },
  { q: 'What is My Digital ID?',             a: 'My Digital ID is Malaysia\'s national digital identity system. It allows secure and fast login for Malaysian citizens.' },
];

export default function HelpdeskScreen({ navigation }) {
  const [openFaq, setOpenFaq] = useState(null);
  const [message, setMessage] = useState('');

  const sendMessage = () => {
    if (!message.trim()) return;
    Alert.alert('Message sent!', 'Our team will get back to you within 24 hours.', [
      { text: 'OK', onPress: () => setMessage('') }
    ]);
  };

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />
      <View style={s.header}>
        <TouchableOpacity onPress={() => navigation?.goBack()} style={s.backBtn}>
          <Ionicons name="arrow-back-outline" size={22} color={C.moss} />
        </TouchableOpacity>
        <Text style={s.headerTitle}>Helpdesk</Text>
        <View style={{ width: 38 }} />
      </View>

      <ScrollView contentContainerStyle={s.container} showsVerticalScrollIndicator={false}>

        {/* Contact options */}
        <View style={s.contactRow}>
          {[
            { icon: 'mail-outline',      label: 'Email us',   color: C.cypress },
            { icon: 'call-outline',      label: 'Call us',    color: C.olive   },
            { icon: 'logo-whatsapp',     label: 'WhatsApp',   color: '#25D366' },
          ].map((c) => (
            <TouchableOpacity key={c.label} style={s.contactBtn}>
              <Ionicons name={c.icon} size={24} color={c.color} />
              <Text style={s.contactLabel}>{c.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* FAQs */}
        <Text style={s.sectionTitle}>Frequently asked questions</Text>
        {FAQS.map((faq, i) => (
          <TouchableOpacity key={i} style={s.faqCard} onPress={() => setOpenFaq(openFaq === i ? null : i)}>
            <View style={s.faqTop}>
              <Text style={s.faqQ}>{faq.q}</Text>
              <Ionicons name={openFaq === i ? 'chevron-up-outline' : 'chevron-down-outline'} size={18} color={C.cedar} />
            </View>
            {openFaq === i && <Text style={s.faqA}>{faq.a}</Text>}
          </TouchableOpacity>
        ))}

        {/* Send message */}
        <Text style={s.sectionTitle}>Send us a message</Text>
        <View style={s.messageBox}>
          <TextInput
            style={s.messageInput}
            placeholder="Describe your issue or question..."
            placeholderTextColor={C.cedar}
            multiline
            numberOfLines={4}
            value={message}
            onChangeText={setMessage}
          />
          <TouchableOpacity style={[s.sendBtn, !message.trim() && s.sendBtnDisabled]} onPress={sendMessage} disabled={!message.trim()}>
            <Ionicons name="send-outline" size={16} color={C.white} />
            <Text style={s.sendText}>Send message</Text>
          </TouchableOpacity>
        </View>

        <Text style={s.footer}>Strategic collaboration: MOTEC | DBKL | JKR</Text>

      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12 },
  backBtn: { width: 38, height: 38, borderRadius: 19, backgroundColor: C.aloe, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 16, fontWeight: '600', color: C.moss },
  container: { padding: 16, paddingBottom: 40, gap: 0 },
  contactRow: { flexDirection: 'row', gap: 10, marginBottom: 24 },
  contactBtn: { flex: 1, backgroundColor: C.white, borderRadius: 16, padding: 14, alignItems: 'center', gap: 8 },
  contactLabel: { fontSize: 12, fontWeight: '500', color: C.moss },
  sectionTitle: { fontSize: 14, fontWeight: '600', color: C.moss, marginBottom: 10, marginTop: 8 },
  faqCard: { backgroundColor: C.white, borderRadius: 14, padding: 14, marginBottom: 8, gap: 8 },
  faqTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  faqQ: { fontSize: 13, fontWeight: '500', color: C.moss, flex: 1, paddingRight: 8 },
  faqA: { fontSize: 13, color: C.olive, lineHeight: 20 },
  messageBox: { backgroundColor: C.white, borderRadius: 16, padding: 14, gap: 12, marginBottom: 20 },
  messageInput: { fontSize: 14, color: C.moss, minHeight: 100, textAlignVertical: 'top' },
  sendBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: C.moss, borderRadius: 12, paddingVertical: 12 },
  sendBtnDisabled: { backgroundColor: C.cedar },
  sendText: { fontSize: 13, fontWeight: '600', color: C.white },
  footer: { fontSize: 11, color: C.cedar, textAlign: 'center', marginTop: 8 },
});