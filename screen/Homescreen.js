import React from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  SafeAreaView, StatusBar, ScrollView, Image,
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

const MENU = [
  { id: 'reward',   label: 'Reward',          icon: 'medal-outline',             screen: 'Rewards'      },
  { id: 'recycle',  label: 'Recycle Centers',  icon: 'location-outline',          screen: 'Map'          },
  { id: 'ranking',  label: 'Ranking',          icon: 'bar-chart-outline',         screen: 'Ranking'      },
  { id: 'scan',     label: 'Scan Point',       icon: 'qr-code-outline',           screen: 'LogRecycling' },
  { id: 'missions', label: 'Missions',         icon: 'flag-outline',              screen: 'Missions'     },
  { id: 'helpdesk', label: 'Helpdesk',         icon: 'information-circle-outline',screen: 'Helpdesk'     },
];

const NAV = [
  { icon: 'home',                  label: 'Home',     screen: 'Home'     },
  { icon: 'document-text-outline', label: 'Records',  screen: 'Progress' },
  { icon: 'settings-outline',      label: 'Settings', screen: 'Settings' },
];

export default function HomeScreen({ navigation, user: userProp }) {
  const user = userProp || { name: 'Alex', points: 125, maxPoints: 1000, nextReward: 225 };
  const progress = (user.points / user.maxPoints) * 100;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Top bar */}
        <View style={styles.topBar}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarText}>{user.name[0]}</Text>
          </View>
          <Text style={styles.topBarTitle}>MY HIJAU</Text>
          <TouchableOpacity onPress={() => navigation?.navigate('Settings')}>
            <Ionicons name="settings-outline" size={22} color={C.moss} />
          </TouchableOpacity>
        </View>

        {/* Points card */}
        <View style={styles.pointsCard}>
          <View style={styles.pointsLeft}>
            <Text style={styles.pointsLabel}>TOTAL POINTS</Text>
            <View style={styles.pointsRow}>
              <Text style={styles.pointsVal}>{user.points}</Text>
              <Text style={styles.pointsPts}> pts</Text>
            </View>
            <View style={styles.progressBg}>
              <View style={[styles.progressFill, { width: `${progress}%` }]} />
            </View>
            <Text style={styles.progressLabel}>{user.points} / {user.maxPoints} pts</Text>
            <Text style={styles.nextReward}>• {user.nextReward} pts to next reward</Text>
            <View style={styles.ecoTag}>
              <Ionicons name="leaf-outline" size={11} color={C.white} />
              <Text style={styles.ecoTagText}>ECO REWARDS</Text>
            </View>
          </View>

          <View style={styles.pointsRight}>
            <Image
              source={require('./myhijaulogo.jpeg')}
              style={{ width: 90, height: 90 }}
              resizeMode="contain"
            />
          </View>
        </View>

        {/* Headline */}
        <View style={styles.headlineWrap}>
          <View style={styles.headlineText}>
            <Text style={styles.headline}>WATER THE TREE</Text>
            <Text style={styles.headline}>WITH POINTS!</Text>
          </View>
          <Text style={styles.treeEmoji}>🌳</Text>
        </View>

        {/* Menu grid */}
        <View style={styles.menuCard}>
          <View style={styles.menuGrid}>
            {MENU.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.menuItem}
                onPress={() => navigation?.navigate(item.screen)}
              >
                <View style={styles.menuIcon}>
                  <Ionicons name={item.icon} size={26} color={C.cypress} />
                </View>
                <Text style={styles.menuLabel}>{item.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

      </ScrollView>

      {/* Bottom nav */}
      <View style={styles.nav}>
        {NAV.map((item) => {
          const active = item.screen === 'Home';
          return (
            <TouchableOpacity
              key={item.label}
              style={styles.navItem}
              onPress={() => navigation?.navigate(item.screen)}
            >
              <Ionicons name={item.icon} size={24} color={active ? C.cypress : C.cedar} />
              <Text style={[styles.navLabel, active && { color: C.cypress, fontWeight: '600' }]}>
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 14 },
  avatarCircle: { width: 34, height: 34, borderRadius: 17, backgroundColor: C.aloe, alignItems: 'center', justifyContent: 'center' },
  avatarText:   { fontSize: 14, fontWeight: '700', color: C.moss },
  topBarTitle:  { fontSize: 18, fontWeight: '900', color: C.moss, letterSpacing: 2, fontStyle: 'italic' },
  pointsCard:   { marginHorizontal: 16, borderRadius: 20, backgroundColor: C.olive, padding: 20, flexDirection: 'row', alignItems: 'center' },
  pointsLeft:   { flex: 1 },
  pointsLabel:  { fontSize: 11, color: 'rgba(255,255,255,0.75)', letterSpacing: 1.5, marginBottom: 2 },
  pointsRow:    { flexDirection: 'row', alignItems: 'baseline' },
  pointsVal:    { fontSize: 44, fontWeight: '800', color: C.white, lineHeight: 50 },
  pointsPts:    { fontSize: 16, color: 'rgba(255,255,255,0.8)', fontWeight: '500' },
  progressBg:   { height: 6, backgroundColor: 'rgba(255,255,255,0.25)', borderRadius: 6, marginTop: 10, marginBottom: 4, width: '90%' },
  progressFill: { height: 6, backgroundColor: C.white, borderRadius: 6 },
  progressLabel:{ fontSize: 11, color: 'rgba(255,255,255,0.8)' },
  nextReward:   { fontSize: 11, color: 'rgba(255,255,255,0.7)', marginTop: 2 },
  ecoTag:       { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: C.cypress, borderRadius: 20, paddingHorizontal: 10, paddingVertical: 4, alignSelf: 'flex-start', marginTop: 12 },
  ecoTagText:   { fontSize: 10, color: C.white, fontWeight: '600', letterSpacing: 1 },
  pointsRight:  { alignItems: 'center', justifyContent: 'center', paddingLeft: 8 },
  headlineWrap: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 22, paddingBottom: 10 },
  headlineText: { flex: 1 },
  headline:     { fontSize: 26, fontWeight: '900', color: C.moss, letterSpacing: 0.5, lineHeight: 32 },
  treeEmoji:    { fontSize: 52 },
  menuCard:     { marginHorizontal: 16, marginBottom: 16, backgroundColor: C.white, borderRadius: 24, padding: 16, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 12, elevation: 3 },
  menuGrid:     { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  menuItem:     { width: '30.5%', alignItems: 'center', paddingVertical: 16, gap: 8 },
  menuIcon:     { width: 56, height: 56, borderRadius: 28, backgroundColor: C.bg, alignItems: 'center', justifyContent: 'center' },
  menuLabel:    { fontSize: 12, fontWeight: '500', color: C.moss, textAlign: 'center' },
  nav:          { flexDirection: 'row', justifyContent: 'space-around', backgroundColor: C.white, paddingVertical: 10, borderTopWidth: 0.5, borderTopColor: C.aloe },
  navItem:      { alignItems: 'center', gap: 3 },
  navLabel:     { fontSize: 10, color: C.cedar },
});