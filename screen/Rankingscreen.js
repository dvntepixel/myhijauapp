import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  SafeAreaView, StatusBar, ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const C = {
  moss: '#2C3424', cypress: '#4C583E', olive: '#768064',
  cedar: '#959581', aloe: '#DADED8', bg: '#E8EDE4', white: '#ffffff',
};

const LEADERBOARD = [
  { rank: 1,  name: 'Nurul Ain',   country: '🇲🇾', pts: 1840, kg: 92 },
  { rank: 2,  name: 'James T.',    country: '🇸🇬', pts: 1620, kg: 81 },
  { rank: 3,  name: 'Priya K.',    country: '🇮🇳', pts: 1450, kg: 72 },
  { rank: 4,  name: 'Alex',        country: '🇲🇾', pts: 125,  kg: 8,  isUser: true },
  { rank: 5,  name: 'Fatimah R.',  country: '🇲🇾', pts: 980,  kg: 49 },
  { rank: 6,  name: 'Chen Wei',    country: '🇨🇳', pts: 860,  kg: 43 },
  { rank: 7,  name: 'Amirul H.',   country: '🇲🇾', pts: 740,  kg: 37 },
  { rank: 8,  name: 'Sofia L.',    country: '🇵🇹', pts: 620,  kg: 31 },
  { rank: 9,  name: 'Raj M.',      country: '🇮🇳', pts: 510,  kg: 25 },
  { rank: 10, name: 'Tanaka Y.',   country: '🇯🇵', pts: 430,  kg: 21 },
];

const MEDAL = { 1: '🥇', 2: '🥈', 3: '🥉' };

export default function RankingScreen({ navigation }) {
  const [tab, setTab] = useState('global');
  const top3 = LEADERBOARD.slice(0, 3);
  const rest  = LEADERBOARD.slice(3);
  const user  = LEADERBOARD.find(u => u.isUser);

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />
      <View style={s.header}>
        <TouchableOpacity onPress={() => navigation?.goBack()} style={s.backBtn}>
          <Ionicons name="arrow-back-outline" size={22} color={C.moss} />
        </TouchableOpacity>
        <Text style={s.headerTitle}>Ranking</Text>
        <View style={{ width: 38 }} />
      </View>

      {/* Tab */}
      <View style={s.tabBar}>
        {['global', 'malaysia'].map((t) => (
          <TouchableOpacity key={t} style={[s.tab, tab === t && s.tabActive]} onPress={() => setTab(t)}>
            <Text style={[s.tabText, tab === t && s.tabTextActive]}>
              {t === 'global' ? '🌍 Global' : '🇲🇾 Malaysia'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView contentContainerStyle={s.container} showsVerticalScrollIndicator={false}>

        {/* Top 3 podium */}
        <View style={s.podium}>
          {[top3[1], top3[0], top3[2]].map((u, i) => {
            const heights = [90, 110, 80];
            return (
              <View key={u.rank} style={s.podiumItem}>
                <Text style={s.podiumFlag}>{u.country}</Text>
                <Text style={s.podiumName}>{u.name.split(' ')[0]}</Text>
                <Text style={s.podiumPts}>{u.pts} pts</Text>
                <View style={[s.podiumBar, { height: heights[i], backgroundColor: i === 1 ? C.cypress : C.olive }]}>
                  <Text style={s.podiumMedal}>{MEDAL[u.rank]}</Text>
                  <Text style={s.podiumRank}>#{u.rank}</Text>
                </View>
              </View>
            );
          })}
        </View>

        {/* User position highlight */}
        <View style={s.userCard}>
          <Text style={s.userCardLabel}>Your position</Text>
          <View style={s.userRow}>
            <Text style={s.userRank}>#{user.rank}</Text>
            <View style={s.userAvatar}><Text style={s.userAvatarText}>A</Text></View>
            <View style={s.userInfo}>
              <Text style={s.userName}>{user.name} (You)</Text>
              <Text style={s.userPts}>{user.pts} pts · {user.kg} kg recycled</Text>
            </View>
          </View>
        </View>

        {/* Rest of leaderboard */}
        <Text style={s.sectionTitle}>Full leaderboard</Text>
        {rest.map((u) => (
          <View key={u.rank} style={[s.row, u.isUser && s.rowUser]}>
            <Text style={s.rowRank}>#{u.rank}</Text>
            <View style={[s.rowAvatar, { backgroundColor: u.isUser ? C.cypress : C.aloe }]}>
              <Text style={[s.rowAvatarText, { color: u.isUser ? C.white : C.moss }]}>{u.name[0]}</Text>
            </View>
            <View style={s.rowInfo}>
              <Text style={s.rowName}>{u.name} {u.isUser ? '(You)' : ''} {u.country}</Text>
              <Text style={s.rowSub}>{u.kg} kg recycled</Text>
            </View>
            <Text style={[s.rowPts, { color: u.isUser ? C.cypress : C.moss }]}>{u.pts} pts</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12 },
  backBtn: { width: 38, height: 38, borderRadius: 19, backgroundColor: C.aloe, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 16, fontWeight: '600', color: C.moss },
  tabBar: { flexDirection: 'row', marginHorizontal: 16, marginBottom: 16, backgroundColor: C.aloe, borderRadius: 14, padding: 4 },
  tab: { flex: 1, paddingVertical: 8, alignItems: 'center', borderRadius: 10 },
  tabActive: { backgroundColor: C.white },
  tabText: { fontSize: 13, color: C.olive },
  tabTextActive: { color: C.moss, fontWeight: '600' },
  container: { paddingHorizontal: 16, paddingBottom: 30 },
  podium: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'center', gap: 8, marginBottom: 20 },
  podiumItem: { alignItems: 'center', gap: 4, width: 90 },
  podiumFlag: { fontSize: 22 },
  podiumName: { fontSize: 12, fontWeight: '600', color: C.moss },
  podiumPts: { fontSize: 11, color: C.olive },
  podiumBar: { width: '100%', borderRadius: 12, alignItems: 'center', justifyContent: 'center', gap: 4 },
  podiumMedal: { fontSize: 22, marginTop: 8 },
  podiumRank: { fontSize: 13, fontWeight: '700', color: C.white, marginBottom: 8 },
  userCard: { backgroundColor: C.cypress, borderRadius: 16, padding: 14, marginBottom: 20, gap: 8 },
  userCardLabel: { fontSize: 11, color: 'rgba(255,255,255,0.7)', letterSpacing: 1 },
  userRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  userRank: { fontSize: 20, fontWeight: '800', color: C.white, width: 36 },
  userAvatar: { width: 38, height: 38, borderRadius: 19, backgroundColor: 'rgba(255,255,255,0.25)', alignItems: 'center', justifyContent: 'center' },
  userAvatarText: { fontSize: 16, fontWeight: '700', color: C.white },
  userInfo: { flex: 1 },
  userName: { fontSize: 14, fontWeight: '600', color: C.white },
  userPts: { fontSize: 12, color: 'rgba(255,255,255,0.75)' },
  sectionTitle: { fontSize: 14, fontWeight: '600', color: C.moss, marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: C.white, borderRadius: 14, padding: 12, marginBottom: 8 },
  rowUser: { borderWidth: 1.5, borderColor: C.cypress },
  rowRank: { fontSize: 14, fontWeight: '700', color: C.cedar, width: 28 },
  rowAvatar: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  rowAvatarText: { fontSize: 14, fontWeight: '700' },
  rowInfo: { flex: 1 },
  rowName: { fontSize: 13, fontWeight: '500', color: C.moss },
  rowSub: { fontSize: 11, color: C.cedar },
  rowPts: { fontSize: 13, fontWeight: '700' },
});