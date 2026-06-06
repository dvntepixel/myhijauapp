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

const CENTERS = [
  { id: '1', name: 'EcoHub Melaka',         area: 'Banda Hilir',    dist: '0.4 km', hours: '8am – 6pm', types: ['Plastic', 'Paper', 'Glass'],          open: true  },
  { id: '2', name: 'GreenPoint Jonker',      area: 'Jonker Street',  dist: '1.1 km', hours: '9am – 5pm', types: ['Metal', 'E-Waste'],                   open: true  },
  { id: '3', name: 'Recycle @ Mahkota',      area: 'Mahkota Parade', dist: '1.8 km', hours: '10am – 8pm',types: ['Plastic', 'Organic'],                 open: true  },
  { id: '4', name: 'Ayer Keroh Eco Centre',  area: 'Ayer Keroh',     dist: '4.2 km', hours: '8am – 4pm', types: ['All categories'],                     open: false },
  { id: '5', name: 'MBMB Drop-Off Point',    area: 'Bukit Baru',     dist: '3.0 km', hours: '8am – 5pm', types: ['Paper', 'Glass', 'Metal'],            open: true  },
];

export default function MapScreen({ navigation }) {
  const [selected, setSelected] = useState(null);

  const directions = (center) => {
    Alert.alert('Get directions', `Opening maps to ${center.name}...`);
  };

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />
      <View style={s.header}>
        <TouchableOpacity onPress={() => navigation?.goBack()} style={s.backBtn}>
          <Ionicons name="arrow-back-outline" size={22} color={C.moss} />
        </TouchableOpacity>
        <Text style={s.headerTitle}>Recycle Centers</Text>
        <View style={{ width: 38 }} />
      </View>

      {/* Map placeholder */}
      <View style={s.mapBox}>
        <View style={s.mapBg}>
          {/* Grid lines to simulate map */}
          {[...Array(5)].map((_, i) => (
            <View key={`h${i}`} style={[s.gridH, { top: `${20 * (i + 1)}%` }]} />
          ))}
          {[...Array(5)].map((_, i) => (
            <View key={`v${i}`} style={[s.gridV, { left: `${20 * (i + 1)}%` }]} />
          ))}
          {/* Center pins */}
          {CENTERS.map((c, i) => (
            <TouchableOpacity
              key={c.id}
              style={[s.pin, { top: `${15 + i * 14}%`, left: `${20 + (i % 3) * 25}%` }, selected === c.id && s.pinSelected]}
              onPress={() => setSelected(c.id === selected ? null : c.id)}
            >
              <Ionicons name="location" size={selected === c.id ? 30 : 22} color={c.open ? C.cypress : C.cedar} />
            </TouchableOpacity>
          ))}
          <View style={s.mapLabel}>
            <Ionicons name="map-outline" size={14} color={C.olive} />
            <Text style={s.mapLabelText}>Melaka, Malaysia</Text>
          </View>
        </View>
      </View>

      {/* Center list */}
      <ScrollView contentContainerStyle={s.container} showsVerticalScrollIndicator={false}>
        <Text style={s.sectionTitle}>{CENTERS.length} centers nearby</Text>
        {CENTERS.map((center) => (
          <TouchableOpacity
            key={center.id}
            style={[s.card, selected === center.id && s.cardSelected]}
            onPress={() => setSelected(center.id === selected ? null : center.id)}
          >
            <View style={s.cardTop}>
              <View style={[s.cardIcon, { backgroundColor: center.open ? C.bg : '#f0f0f0' }]}>
                <Ionicons name="leaf-outline" size={22} color={center.open ? C.cypress : C.cedar} />
              </View>
              <View style={s.cardInfo}>
                <Text style={s.cardName}>{center.name}</Text>
                <Text style={s.cardArea}>{center.area} · {center.dist}</Text>
                <Text style={s.cardHours}><Ionicons name="time-outline" size={11} /> {center.hours}</Text>
              </View>
              <View style={[s.statusPill, { backgroundColor: center.open ? '#eef2ec' : C.aloe }]}>
                <Text style={[s.statusText, { color: center.open ? C.cypress : C.cedar }]}>
                  {center.open ? 'Open' : 'Closed'}
                </Text>
              </View>
            </View>

            <View style={s.typeRow}>
              {center.types.map((t) => (
                <View key={t} style={s.typeTag}>
                  <Text style={s.typeText}>{t}</Text>
                </View>
              ))}
            </View>

            <TouchableOpacity style={s.dirBtn} onPress={() => directions(center)}>
              <Ionicons name="navigate-outline" size={15} color={C.white} />
              <Text style={s.dirText}>Get directions</Text>
            </TouchableOpacity>
          </TouchableOpacity>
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
  mapBox: { marginHorizontal: 16, marginBottom: 12, borderRadius: 18, overflow: 'hidden', height: 200 },
  mapBg: { flex: 1, backgroundColor: '#d4e2c9', position: 'relative' },
  gridH: { position: 'absolute', left: 0, right: 0, height: 0.5, backgroundColor: 'rgba(0,0,0,0.07)' },
  gridV: { position: 'absolute', top: 0, bottom: 0, width: 0.5, backgroundColor: 'rgba(0,0,0,0.07)' },
  pin: { position: 'absolute' },
  pinSelected: { transform: [{ scale: 1.2 }] },
  mapLabel: { position: 'absolute', bottom: 10, left: 10, flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: 'rgba(255,255,255,0.85)', borderRadius: 10, paddingHorizontal: 10, paddingVertical: 4 },
  mapLabelText: { fontSize: 11, color: C.olive },
  container: { paddingHorizontal: 16, paddingBottom: 30 },
  sectionTitle: { fontSize: 14, fontWeight: '600', color: C.moss, marginBottom: 10 },
  card: { backgroundColor: C.white, borderRadius: 18, padding: 14, marginBottom: 12, gap: 10, borderWidth: 1, borderColor: 'transparent' },
  cardSelected: { borderColor: C.cypress },
  cardTop: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  cardIcon: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  cardInfo: { flex: 1, gap: 2 },
  cardName: { fontSize: 14, fontWeight: '600', color: C.moss },
  cardArea: { fontSize: 12, color: C.olive },
  cardHours: { fontSize: 11, color: C.cedar },
  statusPill: { borderRadius: 20, paddingHorizontal: 10, paddingVertical: 4 },
  statusText: { fontSize: 11, fontWeight: '600' },
  typeRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  typeTag: { backgroundColor: C.bg, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4 },
  typeText: { fontSize: 11, color: C.cypress },
  dirBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, backgroundColor: C.moss, borderRadius: 10, paddingVertical: 10 },
  dirText: { fontSize: 13, fontWeight: '600', color: C.white },
});