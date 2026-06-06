import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  SafeAreaView, StatusBar, ScrollView, Switch, Alert, Image,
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

export default function SettingsScreen({ navigation, user, setUser }) {
  const [notifications, setNotifications] = useState(true);
  const [locationAccess, setLocationAccess] = useState(true);
  const [language, setLanguage] = useState('English');

  const handleLogout = () => {
    Alert.alert('Log out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log out', style: 'destructive', onPress: () => navigation?.navigate('Login') },
    ]);
  };

  const handleLanguage = () => {
    Alert.alert('Language', 'Select language', [
      { text: 'English', onPress: () => setLanguage('English') },
      { text: 'Bahasa Malaysia', onPress: () => setLanguage('Bahasa Malaysia') },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />
      <View style={s.header}>
        <TouchableOpacity onPress={() => navigation?.goBack()} style={s.backBtn}>
          <Ionicons name="arrow-back-outline" size={22} color={C.moss} />
        </TouchableOpacity>
        <Text style={s.headerTitle}>Settings</Text>
        <View style={{ width: 38 }} />
      </View>

      <ScrollView contentContainerStyle={s.container} showsVerticalScrollIndicator={false}>

        {/* Profile card */}
        <View style={s.profileCard}>
          <Image
            source={require('./myhijaulogo.jpeg')}
            style={s.profileLogo}
            resizeMode="contain"
          />
          <View style={s.profileInfo}>
            <Text style={s.profileName}>{user?.name || 'Alex'}</Text>
            <Text style={s.profileEmail}>{user?.email || 'alex@email.com'}</Text>
            <View style={s.levelPill}>
              <Ionicons name="shield-outline" size={12} color={C.white} />
              <Text style={s.levelPillText}>Guardian</Text>
            </View>
          </View>
        </View>

        {/* Preferences */}
        <Text style={s.sectionTitle}>Preferences</Text>
        <View style={s.group}>
          <View style={s.row}>
            <View style={s.rowLeft}>
              <Ionicons name="notifications-outline" size={20} color={C.cypress} />
              <Text style={s.rowLabel}>Push notifications</Text>
            </View>
            <Switch value={notifications} onValueChange={setNotifications} trackColor={{ false: C.aloe, true: C.cypress }} thumbColor={C.white} />
          </View>
          <View style={s.divider} />
          <View style={s.row}>
            <View style={s.rowLeft}>
              <Ionicons name="location-outline" size={20} color={C.cypress} />
              <Text style={s.rowLabel}>Location access</Text>
            </View>
            <Switch value={locationAccess} onValueChange={setLocationAccess} trackColor={{ false: C.aloe, true: C.cypress }} thumbColor={C.white} />
          </View>
          <View style={s.divider} />
          <TouchableOpacity style={s.row} onPress={handleLanguage}>
            <View style={s.rowLeft}>
              <Ionicons name="language-outline" size={20} color={C.cypress} />
              <Text style={s.rowLabel}>Language</Text>
            </View>
            <View style={s.rowRight}>
              <Text style={s.rowValue}>{language}</Text>
              <Ionicons name="chevron-forward-outline" size={16} color={C.cedar} />
            </View>
          </TouchableOpacity>
        </View>

        {/* Account */}
        <Text style={s.sectionTitle}>Account</Text>
        <View style={s.group}>
          <TouchableOpacity style={s.row} onPress={() => navigation?.navigate('EditProfile')}>
            <View style={s.rowLeft}>
              <Ionicons name="person-outline" size={20} color={C.cypress} />
              <Text style={s.rowLabel}>Edit profile</Text>
            </View>
            <Ionicons name="chevron-forward-outline" size={16} color={C.cedar} />
          </TouchableOpacity>
          <View style={s.divider} />
          <TouchableOpacity style={s.row} onPress={() => Alert.alert('Change password', 'A reset link will be sent to your email.')}>
            <View style={s.rowLeft}>
              <Ionicons name="lock-closed-outline" size={20} color={C.cypress} />
              <Text style={s.rowLabel}>Change password</Text>
            </View>
            <Ionicons name="chevron-forward-outline" size={16} color={C.cedar} />
          </TouchableOpacity>
          <View style={s.divider} />
          <TouchableOpacity style={s.row} onPress={() => navigation?.navigate('Helpdesk')}>
            <View style={s.rowLeft}>
              <Ionicons name="help-circle-outline" size={20} color={C.cypress} />
              <Text style={s.rowLabel}>Help & support</Text>
            </View>
            <Ionicons name="chevron-forward-outline" size={16} color={C.cedar} />
          </TouchableOpacity>
        </View>

        {/* About */}
        <Text style={s.sectionTitle}>About</Text>
        <View style={s.group}>
          <View style={s.row}>
            <View style={s.rowLeft}>
              <Ionicons name="information-circle-outline" size={20} color={C.cypress} />
              <Text style={s.rowLabel}>App version</Text>
            </View>
            <Text style={s.rowValue}>1.0.0</Text>
          </View>
          <View style={s.divider} />
          <View style={s.row}>
            <View style={s.rowLeft}>
              <Ionicons name="business-outline" size={20} color={C.cypress} />
              <Text style={s.rowLabel}>Partnership</Text>
            </View>
            <Text style={s.rowValue}>MOTEC | DBKL | JKR</Text>
          </View>
        </View>

        {/* Logout */}
        <TouchableOpacity style={s.logoutBtn} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={20} color="#c0392b" />
          <Text style={s.logoutText}>Log out</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe:          { flex: 1, backgroundColor: C.bg },
  header:        { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12 },
  backBtn:       { width: 38, height: 38, borderRadius: 19, backgroundColor: C.aloe, alignItems: 'center', justifyContent: 'center' },
  headerTitle:   { fontSize: 16, fontWeight: '600', color: C.moss },
  container:     { padding: 16, paddingBottom: 40 },
  profileCard:   { backgroundColor: C.white, borderRadius: 20, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 24 },
  profileLogo:   { width: 56, height: 56 },
  profileInfo:   { flex: 1, gap: 4 },
  profileName:   { fontSize: 16, fontWeight: '700', color: C.moss },
  profileEmail:  { fontSize: 12, color: C.olive },
  levelPill:     { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: C.cypress, borderRadius: 20, paddingHorizontal: 10, paddingVertical: 3, alignSelf: 'flex-start' },
  levelPillText: { fontSize: 11, color: C.white, fontWeight: '600' },
  sectionTitle:  { fontSize: 13, fontWeight: '600', color: C.olive, marginBottom: 8, marginTop: 4, paddingLeft: 4 },
  group:         { backgroundColor: C.white, borderRadius: 16, marginBottom: 20, overflow: 'hidden' },
  row:           { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 14 },
  rowLeft:       { flexDirection: 'row', alignItems: 'center', gap: 12 },
  rowLabel:      { fontSize: 14, color: C.moss },
  rowRight:      { flexDirection: 'row', alignItems: 'center', gap: 6 },
  rowValue:      { fontSize: 13, color: C.cedar },
  divider:       { height: 0.5, backgroundColor: C.aloe, marginHorizontal: 14 },
  logoutBtn:     { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: '#fdecea', borderRadius: 16, padding: 16, marginTop: 8 },
  logoutText:    { fontSize: 14, fontWeight: '600', color: '#c0392b' },
});