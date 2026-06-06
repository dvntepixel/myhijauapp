import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  SafeAreaView, StatusBar, TextInput, Alert, ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const C = {
  moss:    '#2C3424',
  cypress: '#4C583E',
  olive:   '#768064',
  cedar:   '#959581',
  aloe:    '#DADED8',
  bg:      '#E8EDE4',
  white:   '#ffffff',
};

export default function EditProfileScreen({ navigation, user, setUser }) {
  const [name, setName]   = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');

  const handleSave = () => {
    if (!name.trim() || !email.trim()) {
      Alert.alert('Missing fields', 'Please fill in both name and email.');
      return;
    }
    setUser({ ...user, name: name.trim(), email: email.trim() });
    Alert.alert('Saved!', 'Your profile has been updated.', [
      { text: 'OK', onPress: () => navigation?.goBack() }
    ]);
  };

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />
      <View style={s.header}>
        <TouchableOpacity onPress={() => navigation?.goBack()} style={s.backBtn}>
          <Ionicons name="arrow-back-outline" size={22} color={C.moss} />
        </TouchableOpacity>
        <Text style={s.headerTitle}>Edit profile</Text>
        <View style={{ width: 38 }} />
      </View>

      <ScrollView contentContainerStyle={s.container}>

        {/* Avatar */}
        <View style={s.avatarWrap}>
          <View style={s.avatar}>
            <Text style={s.avatarText}>{name?.[0]?.toUpperCase() || '?'}</Text>
          </View>
        </View>

        {/* Fields */}
        <Text style={s.label}>Full name</Text>
        <View style={s.inputWrap}>
          <Ionicons name="person-outline" size={18} color={C.cedar} />
          <TextInput
            style={s.input}
            value={name}
            onChangeText={setName}
            placeholder="Your name"
            placeholderTextColor={C.cedar}
          />
        </View>

        <Text style={s.label}>Email address</Text>
        <View style={s.inputWrap}>
          <Ionicons name="mail-outline" size={18} color={C.cedar} />
          <TextInput
            style={s.input}
            value={email}
            onChangeText={setEmail}
            placeholder="Your email"
            placeholderTextColor={C.cedar}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        <TouchableOpacity style={s.saveBtn} onPress={handleSave}>
          <Ionicons name="checkmark-outline" size={20} color={C.white} />
          <Text style={s.saveBtnText}>Save changes</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe:        { flex: 1, backgroundColor: C.bg },
  header:      { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12 },
  backBtn:     { width: 38, height: 38, borderRadius: 19, backgroundColor: C.aloe, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 16, fontWeight: '600', color: C.moss },
  container:   { padding: 24, paddingBottom: 40 },
  avatarWrap:  { alignItems: 'center', marginBottom: 32 },
  avatar:      { width: 80, height: 80, borderRadius: 40, backgroundColor: C.cypress, alignItems: 'center', justifyContent: 'center' },
  avatarText:  { fontSize: 32, fontWeight: '700', color: C.white },
  label:       { fontSize: 13, fontWeight: '600', color: C.moss, marginBottom: 8, marginTop: 16 },
  inputWrap:   { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: C.white, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 14, borderWidth: 0.5, borderColor: C.aloe },
  input:       { flex: 1, fontSize: 14, color: C.moss },
  saveBtn:     { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: C.moss, borderRadius: 16, padding: 16, marginTop: 32 },
  saveBtnText: { fontSize: 15, fontWeight: '600', color: C.white },
});