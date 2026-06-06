import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  SafeAreaView, StatusBar, ScrollView, Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const C = {
  moss: '#2C3424', cypress: '#4C583E', olive: '#768064',
  cedar: '#959581', aloe: '#DADED8', bg: '#E8EDE4', white: '#ffffff',
};

const MISSIONS = [
  { id: '1', label: 'First Recycler',      desc: 'Complete your first recycling drop-off',       pts: 50,  progress: 1, total: 1, done: true,  icon: 'leaf-outline'       },
  { id: '2', label: '7-Day Streak',        desc: 'Log an eco activity 7 days in a row',          pts: 100, progress: 5, total: 7, done: false, icon: 'flame-outline'      },
  { id: '3', label: 'Plastic Warrior',     desc: 'Recycle 5 kg of plastic',                      pts: 80,  progress: 2, total: 5, done: false, icon: 'water-outline'      },
  { id: '4', label: 'Local Explorer',      desc: 'Visit 3 different recycling centers',          pts: 60,  progress: 1, total: 3, done: false, icon: 'location-outline'   },
  { id: '5', label: 'Green Shopper',       desc: 'Earn points from 2 local shops',               pts: 40,  progress: 0, total: 2, done: false, icon: 'storefront-outline' },
  { id: '6', label: 'Eco Hero',            desc: 'Reach Guardian membership level',              pts: 150, progress: 1, total: 1, done: true,  icon: 'shield-outline'     },
  { id: '7', label: '10 kg Challenge',     desc: 'Recycle a total of 10 kg across all categories', pts: 200, progress: 8, total: 10, done: false, icon: 'scale-outline'   },
  { id: '8', label: 'Tourist Explorer',    desc: 'Log activities in 2 different areas of Melaka', pts: 70, progress: 1, total: 2, done: false, icon: 'compass-outline'   },
];

export default function MissionsScreen({ navigation }) {
  const [tab, setTab] = useState('active');
  const active   = MISSIONS.filter(m => !m.done);
  const completed = MISSIONS.filter(m => m.done);
  const list = tab === 'active' ? active : completed;

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />
      <View style={s.header}>
        <TouchableOpacity onPress={() => navigation?.goBack()} style={s.backBtn}>
          <Ionicons name="arrow-back-outline" size={22} color={C.moss} />
        </TouchableOpacity>
        <Text style={s.headerTitle}>Missions</Text>
        <View style={{ width: 38 }} />
      </View>

      {/* Summary */}
      <View style={s.summary}>
        <View style={s.summaryItem}>
          <Text style={s.summaryVal}>{completed.length}</Text>
          <Text style={s.summaryLbl}>Completed</Text>
        </View>
        <View style={s.summaryDivider} />
        <View style={s.summaryItem}>
          <Text style={s.summaryVal}>{active.length}</Text>
          <Text style={s.summaryLbl}>In progress</Text>
        </View>
        <View style={s.summaryDivider} />
        <View style={s.summaryItem}>
          <Text style={s.summaryVal}>{MISSIONS.reduce((a, m) => m.done ? a + m.pts : a, 0)}</Text>
          <Text style={s.summaryLbl}>Pts earned</Text>
        </View>
      </View>

      {/* Tabs */}
      <View style={s.tabBar}>
        {['active', 'completed'].map((t) => (
          <TouchableOpacity key={t} style={[s.tab, tab === t && s.tabActive]} onPress={() => setTab(t)}>
            <Text style={[s.tabText, tab === t && s.tabTextActive]}>
              {t === 'active' ? `Active (${active.length})` : `Completed (${completed.length})`}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView contentContainerStyle={s.container} showsVerticalScrollIndicator={false}>
        {list.map((m) => {
          const pct = Math.round((m.progress / m.total) * 100);
          return (
            <View key={m.id} style={[s.card, m.done && s.cardDone]}>
              <View style={s.cardTop}>
                <View style={[s.cardIcon, { backgroundColor: m.done ? C.cypress : C.bg }]}>
                  <Ionicons name={m.icon} size={22} color={m.done ? C.white : C.cypress} />
                </View>
                <View style={s.cardInfo}>
                  <Text style={s.cardLabel}>{m.label}</Text>
                  <Text style={s.cardDesc}>{m.desc}</Text>
                </View>
                <View style={[s.ptsPill, { backgroundColor: m.done ? C.cypress : C.aloe }]}>
                  <Text style={[s.ptsText, { color: m.done ? C.white : C.cypress }]}>+{m.pts}</Text>
                </View>
              </View>
              {!m.done && (
                <>
                  <View style={s.progressBg}>
                    <View style={[s.progressFill, { width: `${pct}%` }]} />
                  </View>
                  <Text style={s.progressLabel}>{m.progress} / {m.total} · {pct}%</Text>
                </>
              )}
              {m.done && (
                <View style={s.doneRow}>
                  <Ionicons name="checkmark-circle" size={16} color={C.cypress} />
                  <Text style={s.doneText}>Mission completed!</Text>
                </View>
              )}
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12 },
  backBtn: { width: 38, height: 38, borderRadius: 19, backgroundColor: C.aloe, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 16, fontWeight: '600', color: C.moss },
  summary: { flexDirection: 'row', marginHorizontal: 16, backgroundColor: C.white, borderRadius: 16, padding: 16, marginBottom: 12, alignItems: 'center' },
  summaryItem: { flex: 1, alignItems: 'center' },
  summaryVal: { fontSize: 22, fontWeight: '700', color: C.moss },
  summaryLbl: { fontSize: 11, color: C.cedar, marginTop: 2 },
  summaryDivider: { width: 0.5, height: 30, backgroundColor: C.aloe },
  tabBar: { flexDirection: 'row', marginHorizontal: 16, marginBottom: 12, backgroundColor: C.aloe, borderRadius: 14, padding: 4 },
  tab: { flex: 1, paddingVertical: 8, alignItems: 'center', borderRadius: 10 },
  tabActive: { backgroundColor: C.white },
  tabText: { fontSize: 13, color: C.olive },
  tabTextActive: { color: C.moss, fontWeight: '600' },
  container: { paddingHorizontal: 16, paddingBottom: 30, gap: 10 },
  card: { backgroundColor: C.white, borderRadius: 18, padding: 14, gap: 10 },
  cardDone: { borderWidth: 1, borderColor: C.cypress },
  cardTop: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  cardIcon: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  cardInfo: { flex: 1, gap: 3 },
  cardLabel: { fontSize: 14, fontWeight: '600', color: C.moss },
  cardDesc: { fontSize: 12, color: C.olive, lineHeight: 16 },
  ptsPill: { borderRadius: 20, paddingHorizontal: 10, paddingVertical: 4 },
  ptsText: { fontSize: 12, fontWeight: '700' },
  progressBg: { height: 6, backgroundColor: C.bg, borderRadius: 6 },
  progressFill: { height: 6, backgroundColor: C.cypress, borderRadius: 6 },
  progressLabel: { fontSize: 11, color: C.cedar },
  doneRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  doneText: { fontSize: 12, color: C.cypress, fontWeight: '500' },
});