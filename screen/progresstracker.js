import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, SafeAreaView, StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const C = {
  moss:    '#2C3424',
  cypress: '#4C583E',
  olive:   '#768064',
  cedar:   '#959581',
  aloe:    '#DADED8',
  aloeDeep:'#c4c9c2',
  bg:      '#F0F2EF',
  white:   '#ffffff',
};

const LEVELS = [
  { name: 'Seedling',  min: 0,    max: 99,   color: C.cedar,   icon: 'leaf-outline' },
  { name: 'Explorer',  min: 100,  max: 299,  color: C.olive,   icon: 'compass-outline' },
  { name: 'Guardian',  min: 300,  max: 699,  color: C.cypress, icon: 'shield-outline' },
  { name: 'Champion',  min: 700,  max: 1499, color: C.moss,    icon: 'ribbon-outline' },
  { name: 'Eco Hero',  min: 1500, max: null, color: '#1a2018', icon: 'planet-outline' },
];

const BADGES = [
  { id: 'first',    label: 'First drop-off',   icon: 'star-outline',        earned: true  },
  { id: 'streak7',  label: '7-day streak',      icon: 'flame-outline',       earned: true  },
  { id: 'plastic',  label: 'Plastic crusher',   icon: 'water-outline',       earned: true  },
  { id: 'guardian', label: 'Guardian rank',      icon: 'shield-outline',      earned: true  },
  { id: 'kg10',     label: '10 kg recycled',    icon: 'scale-outline',       earned: false },
  { id: 'streak30', label: '30-day streak',      icon: 'calendar-outline',    earned: false },
  { id: 'hero',     label: 'Eco Hero',           icon: 'planet-outline',      earned: false },
  { id: 'local',    label: '5 local shops',      icon: 'storefront-outline',  earned: false },
];

const HISTORY = [
  { id: '1', label: 'Plastic recycling',   sub: '1.2 kg',             time: 'Today',      pts: 60,  type: 'recycle' },
  { id: '2', label: 'Guardian unlocked',   sub: 'Milestone badge',    time: 'Yesterday',  pts: 50,  type: 'badge'   },
  { id: '3', label: 'Local shop',          sub: 'Jonker St Batik',    time: 'Mon',        pts: 20,  type: 'shop'    },
  { id: '4', label: 'Glass recycling',     sub: '0.8 kg',             time: 'Sun',        pts: 24,  type: 'recycle' },
  { id: '5', label: 'Paper recycling',     sub: '2.0 kg',             time: 'Sat',        pts: 32,  type: 'recycle' },
  { id: '6', label: 'Public transport',    sub: 'Bus ride logged',    time: 'Fri',        pts: 15,  type: 'transport'},
];

const user = { name: 'Alex', points: 340, totalKg: 8.4, visits: 12, streak: 5 };

function getLevel(pts) {
  return LEVELS.find((l) => pts >= l.min && (l.max === null || pts <= l.max)) || LEVELS[0];
}
function getNextLevel(pts) {
  const idx = LEVELS.findIndex((l) => pts >= l.min && (l.max === null || pts <= l.max));
  return LEVELS[idx + 1] || null;
}

const typeMeta = (type) => {
  if (type === 'recycle')   return { icon: 'leaf-outline',        color: C.cypress };
  if (type === 'badge')     return { icon: 'ribbon-outline',      color: C.olive   };
  if (type === 'shop')      return { icon: 'storefront-outline',  color: C.cedar   };
  if (type === 'transport') return { icon: 'bus-outline',         color: C.moss    };
  return                           { icon: 'checkmark-outline',   color: C.olive   };
};

export default function ProgressScreen({ navigation }) {
  const [tab, setTab] = useState('overview');
  const level = getLevel(user.points);
  const next  = getNextLevel(user.points);
  const progress = next ? ((user.points - level.min) / (next.min - level.min)) * 100 : 100;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation?.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back-outline" size={22} color={C.moss} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My progress</Text>
        <View style={{ width: 38 }} />
      </View>

      {/* Tab bar */}
      <View style={styles.tabBar}>
        {['overview', 'badges', 'history'].map((t) => (
          <TouchableOpacity key={t} style={[styles.tab, tab === t && styles.tabActive]} onPress={() => setTab(t)}>
            <Text style={[styles.tabText, tab === t && styles.tabTextActive]}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>

        {tab === 'overview' && (
          <>
            {/* Level card */}
            <View style={[styles.levelCard, { backgroundColor: level.color }]}>
              <View style={styles.levelTop}>
                <View>
                  <Text style={styles.levelLabel}>CURRENT LEVEL</Text>
                  <Text style={styles.levelName}>{level.name}</Text>
                </View>
                <View style={styles.levelBadge}>
                  <Ionicons name={level.icon} size={26} color="rgba(255,255,255,0.9)" />
                </View>
              </View>
              <Text style={styles.levelPts}>{user.points.toLocaleString()} pts</Text>
              <View style={styles.progressBg}>
                <View style={[styles.progressFill, { width: `${Math.min(progress, 100)}%` }]} />
              </View>
              <View style={styles.progressLabels}>
                <Text style={styles.progressText}>{level.name}</Text>
                {next && <Text style={styles.progressText}>{next.min - user.points} pts to {next.name}</Text>}
              </View>
            </View>

            {/* Stats grid */}
            <View style={styles.statsGrid}>
              {[
                { icon: 'scale-outline',    val: `${user.totalKg} kg`, lbl: 'Total recycled',  color: C.cypress },
                { icon: 'location-outline', val: user.visits,           lbl: 'Eco actions',     color: C.olive   },
                { icon: 'flame-outline',    val: user.streak,           lbl: 'Day streak',      color: C.cedar   },
                { icon: 'star-outline',     val: user.points,           lbl: 'Total points',    color: C.moss    },
              ].map((s) => (
                <View key={s.lbl} style={styles.statCard}>
                  <Ionicons name={s.icon} size={20} color={s.color} />
                  <Text style={styles.statVal}>{s.val}</Text>
                  <Text style={styles.statLbl}>{s.lbl}</Text>
                </View>
              ))}
            </View>

            {/* Level roadmap */}
            <Text style={styles.sectionTitle}>Level roadmap</Text>
            <View style={styles.roadmap}>
              {LEVELS.map((l, i) => {
                const earned = user.points >= l.min;
                const isCurrent = level.name === l.name;
                return (
                  <View key={l.name} style={styles.roadmapRow}>
                    <View style={[styles.roadmapDot, { backgroundColor: earned ? l.color : C.aloe }]}>
                      <Ionicons name={l.icon} size={16} color={earned ? '#fff' : C.cedar} />
                    </View>
                    {i < LEVELS.length - 1 && (
                      <View style={[styles.roadmapLine, { backgroundColor: user.points >= LEVELS[i + 1].min ? l.color : C.aloe }]} />
                    )}
                    <View style={styles.roadmapInfo}>
                      <Text style={[styles.roadmapName, isCurrent && { color: l.color, fontWeight: '700' }]}>{l.name}</Text>
                      <Text style={styles.roadmapPts}>{l.min.toLocaleString()}{l.max ? ` – ${l.max.toLocaleString()}` : '+'} pts</Text>
                    </View>
                    {isCurrent && (
                      <View style={[styles.currentPill, { backgroundColor: l.color }]}>
                        <Text style={styles.currentPillText}>Current</Text>
                      </View>
                    )}
                  </View>
                );
              })}
            </View>
          </>
        )}

        {tab === 'badges' && (
          <>
            <Text style={styles.sectionTitle}>Earned badges</Text>
            <View style={styles.badgesGrid}>
              {BADGES.filter((b) => b.earned).map((b) => (
                <View key={b.id} style={styles.badgeCard}>
                  <View style={[styles.badgeIcon, { backgroundColor: C.cypress }]}>
                    <Ionicons name={b.icon} size={22} color="#fff" />
                  </View>
                  <Text style={styles.badgeLabel}>{b.label}</Text>
                </View>
              ))}
            </View>
            <Text style={styles.sectionTitle}>Locked badges</Text>
            <View style={styles.badgesGrid}>
              {BADGES.filter((b) => !b.earned).map((b) => (
                <View key={b.id} style={[styles.badgeCard, styles.badgeLocked]}>
                  <View style={[styles.badgeIcon, { backgroundColor: C.aloe }]}>
                    <Ionicons name={b.icon} size={22} color={C.cedar} />
                  </View>
                  <Text style={[styles.badgeLabel, { color: C.cedar }]}>{b.label}</Text>
                </View>
              ))}
            </View>
          </>
        )}

        {tab === 'history' && (
          <>
            <Text style={styles.sectionTitle}>Activity history</Text>
            <View style={styles.historyList}>
              {HISTORY.map((item) => {
                const { icon, color } = typeMeta(item.type);
                return (
                  <View key={item.id} style={styles.historyItem}>
                    <View style={[styles.historyDot, { backgroundColor: C.aloe }]}>
                      <Ionicons name={icon} size={17} color={color} />
                    </View>
                    <View style={styles.historyInfo}>
                      <Text style={styles.historyName}>{item.label}</Text>
                      <Text style={styles.historySub}>{item.sub} · {item.time}</Text>
                    </View>
                    <Text style={[styles.historyPts, { color }]}>+{item.pts}</Text>
                  </View>
                );
              })}
            </View>
          </>
        )}

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:   { flex: 1, backgroundColor: C.bg },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 12,
  },
  backBtn:     { width: 38, height: 38, borderRadius: 19, backgroundColor: C.aloe, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 16, fontWeight: '600', color: C.moss },

  tabBar: { flexDirection: 'row', marginHorizontal: 16, marginBottom: 4, backgroundColor: C.aloe, borderRadius: 14, padding: 4 },
  tab:         { flex: 1, paddingVertical: 8, alignItems: 'center', borderRadius: 10 },
  tabActive:   { backgroundColor: C.white },
  tabText:     { fontSize: 13, color: C.olive },
  tabTextActive: { color: C.moss, fontWeight: '600' },

  container:    { padding: 16, paddingBottom: 40 },
  sectionTitle: { fontSize: 14, fontWeight: '600', color: C.moss, marginBottom: 12, marginTop: 8 },

  levelCard:    { borderRadius: 24, padding: 20, marginBottom: 16 },
  levelTop:     { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 },
  levelLabel:   { fontSize: 11, color: 'rgba(255,255,255,0.65)', letterSpacing: 1 },
  levelName:    { fontSize: 22, fontWeight: '700', color: '#fff', marginTop: 2 },
  levelBadge:   { width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(255,255,255,0.15)', alignItems: 'center', justifyContent: 'center' },
  levelPts:     { fontSize: 38, fontWeight: '700', color: '#fff', lineHeight: 44 },
  progressBg:   { backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 8, height: 7, marginTop: 12, marginBottom: 6 },
  progressFill: { backgroundColor: C.aloe, borderRadius: 8, height: 7 },
  progressLabels: { flexDirection: 'row', justifyContent: 'space-between' },
  progressText:   { fontSize: 11, color: 'rgba(255,255,255,0.7)' },

  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 8 },
  statCard:  { width: '47%', backgroundColor: C.white, borderRadius: 16, padding: 14, gap: 4 },
  statVal:   { fontSize: 18, fontWeight: '700', color: C.moss },
  statLbl:   { fontSize: 11, color: C.olive },

  roadmap:     { backgroundColor: C.white, borderRadius: 18, padding: 16, gap: 0 },
  roadmapRow:  { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 6, position: 'relative' },
  roadmapDot:  { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', zIndex: 1 },
  roadmapLine: { position: 'absolute', left: 17, top: 42, width: 2, height: 24, zIndex: 0 },
  roadmapInfo: { flex: 1 },
  roadmapName: { fontSize: 14, fontWeight: '500', color: C.moss },
  roadmapPts:  { fontSize: 12, color: C.cedar },
  currentPill: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 20 },
  currentPillText: { fontSize: 11, color: '#fff', fontWeight: '600' },

  badgesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 16 },
  badgeCard:  { width: '47%', backgroundColor: C.white, borderRadius: 16, padding: 14, alignItems: 'center', gap: 8 },
  badgeLocked:{ backgroundColor: C.bg },
  badgeIcon:  { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  badgeLabel: { fontSize: 12, fontWeight: '500', color: C.moss, textAlign: 'center' },

  historyList: { gap: 8 },
  historyItem: { backgroundColor: C.white, borderRadius: 14, padding: 12, flexDirection: 'row', alignItems: 'center', gap: 12 },
  historyDot:  { width: 38, height: 38, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  historyInfo: { flex: 1 },
  historyName: { fontSize: 13, fontWeight: '500', color: C.moss },
  historySub:  { fontSize: 11, color: C.cedar, marginTop: 2 },
  historyPts:  { fontSize: 13, fontWeight: '700' },
});