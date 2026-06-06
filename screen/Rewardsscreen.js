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

const REWARDS = [
  { id: '1', label: 'Free Bus Ride',       pts: 100, icon: 'bus-outline',          category: 'transport' },
  { id: '2', label: 'RM5 Grab Voucher',    pts: 200, icon: 'car-outline',           category: 'voucher'   },
  { id: '3', label: 'Local Cafe Discount', pts: 150, icon: 'cafe-outline',          category: 'food'      },
  { id: '4', label: 'Museum Free Entry',   pts: 120, icon: 'business-outline',      category: 'activity'  },
  { id: '5', label: 'Eco Tote Bag',        pts: 80,  icon: 'bag-handle-outline',    category: 'gift'      },
  { id: '6', label: 'River Cruise Ticket', pts: 300, icon: 'boat-outline',          category: 'activity'  },
  { id: '7', label: 'RM10 Touch n Go',     pts: 250, icon: 'card-outline',          category: 'voucher'   },
  { id: '8', label: 'Recycling Kit',       pts: 60,  icon: 'construct-outline',     category: 'gift'      },
];

const user = { points: 125 };

export default function RewardsScreen({ navigation }) {
  const [filter, setFilter] = useState('all');
  const categories = ['all', 'voucher', 'transport', 'food', 'activity', 'gift'];

  const filtered = filter === 'all' ? REWARDS : REWARDS.filter(r => r.category === filter);

  const redeem = (item) => {
    if (user.points < item.pts) {
      Alert.alert('Not enough points', `You need ${item.pts - user.points} more points to redeem this.`);
      return;
    }
    Alert.alert('Redeem reward?', `Use ${item.pts} pts for "${item.label}"?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Redeem', onPress: () => Alert.alert('🎉 Redeemed!', 'Check your email for the voucher.') },
    ]);
  };

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />
      <View style={s.header}>
        <TouchableOpacity onPress={() => navigation?.goBack()} style={s.backBtn}>
          <Ionicons name="arrow-back-outline" size={22} color={C.moss} />
        </TouchableOpacity>
        <Text style={s.headerTitle}>Rewards</Text>
        <View style={{ width: 38 }} />
      </View>

      {/* Points banner */}
      <View style={s.banner}>
        <Ionicons name="star-outline" size={20} color={C.white} />
        <Text style={s.bannerText}>Your points: <Text style={s.bannerPts}>{user.points} pts</Text></Text>
      </View>

      {/* Filter tabs */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.filterRow} contentContainerStyle={{ gap: 8, paddingHorizontal: 16 }}>
        {categories.map((c) => (
          <TouchableOpacity key={c} style={[s.filterTab, filter === c && s.filterTabActive]} onPress={() => setFilter(c)}>
            <Text style={[s.filterText, filter === c && s.filterTextActive]}>{c.charAt(0).toUpperCase() + c.slice(1)}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView contentContainerStyle={s.container} showsVerticalScrollIndicator={false}>
        <View style={s.grid}>
          {filtered.map((item) => {
            const canAfford = user.points >= item.pts;
            return (
              <View key={item.id} style={s.card}>
                <View style={[s.cardIcon, { backgroundColor: canAfford ? C.bg : '#f0f0f0' }]}>
                  <Ionicons name={item.icon} size={28} color={canAfford ? C.cypress : C.cedar} />
                </View>
                <Text style={s.cardLabel}>{item.label}</Text>
                <Text style={[s.cardPts, { color: canAfford ? C.cypress : C.cedar }]}>{item.pts} pts</Text>
                <TouchableOpacity
                  style={[s.redeemBtn, !canAfford && s.redeemBtnDisabled]}
                  onPress={() => redeem(item)}
                >
                  <Text style={[s.redeemText, !canAfford && { color: C.cedar }]}>
                    {canAfford ? 'Redeem' : 'Need more'}
                  </Text>
                </TouchableOpacity>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12 },
  backBtn: { width: 38, height: 38, borderRadius: 19, backgroundColor: C.aloe, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 16, fontWeight: '600', color: C.moss },
  banner: { flexDirection: 'row', alignItems: 'center', gap: 8, marginHorizontal: 16, backgroundColor: C.cypress, borderRadius: 14, padding: 14, marginBottom: 12 },
  bannerText: { fontSize: 14, color: C.white },
  bannerPts: { fontWeight: '700' },
  filterRow: { marginBottom: 12 },
  filterTab: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: C.white, borderWidth: 0.5, borderColor: C.aloe },
  filterTabActive: { backgroundColor: C.moss },
  filterText: { fontSize: 12, color: C.olive },
  filterTextActive: { color: C.white, fontWeight: '600' },
  container: { paddingHorizontal: 16, paddingBottom: 30 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  card: { width: '47%', backgroundColor: C.white, borderRadius: 18, padding: 14, alignItems: 'center', gap: 8 },
  cardIcon: { width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center' },
  cardLabel: { fontSize: 13, fontWeight: '500', color: C.moss, textAlign: 'center' },
  cardPts: { fontSize: 13, fontWeight: '700' },
  redeemBtn: { backgroundColor: C.moss, borderRadius: 10, paddingVertical: 8, paddingHorizontal: 20, width: '100%', alignItems: 'center' },
  redeemBtnDisabled: { backgroundColor: C.aloe },
  redeemText: { fontSize: 12, fontWeight: '600', color: C.white },
});