import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, SafeAreaView, StatusBar,
  TextInput, Image, Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';

const C = {
  moss:    '#2C3424',
  cypress: '#4C583E',
  olive:   '#768064',
  cedar:   '#959581',
  aloe:    '#DADED8',
  bg:      '#F0F2EF',
  white:   '#ffffff',
};

const CATEGORIES = [
  { id: 'plastic',  label: 'Plastic',  icon: 'water-outline',          pts: 10 },
  { id: 'paper',    label: 'Paper',    icon: 'document-outline',        pts: 8  },
  { id: 'glass',    label: 'Glass',    icon: 'wine-outline',            pts: 12 },
  { id: 'metal',    label: 'Metal',    icon: 'hardware-chip-outline',   pts: 15 },
  { id: 'organic',  label: 'Organic',  icon: 'leaf-outline',            pts: 6  },
  { id: 'ewaste',   label: 'E-Waste',  icon: 'phone-portrait-outline',  pts: 20 },
];

export default function LogRecyclingScreen({ navigation }) {
  const [photo, setPhoto]       = useState(null);
  const [category, setCategory] = useState(null);
  const [weight, setWeight]     = useState('');
  const [gps, setGps]           = useState(null);
  const [gpsLoading, setGpsLoading] = useState(false);

  const selected = CATEGORIES.find((c) => c.id === category);
  const pts = selected && weight ? Math.round(parseFloat(weight) * selected.pts) : 0;
  const canSubmit = photo && category && weight && gps;

  const handleCamera = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Camera access is required to take a photo.');
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 0.8,
    });
    if (!result.canceled) {
      setPhoto(result.assets[0].uri);
    }
  };

  const handleGps = async () => {
    setGpsLoading(true);
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Location access is required to tag your drop-off.');
      setGpsLoading(false);
      return;
    }
    const loc = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High });
    const [place] = await Location.reverseGeocodeAsync(loc.coords);
    const label = [place.street, place.city, place.region].filter(Boolean).join(', ');
    setGps(label || `${loc.coords.latitude.toFixed(5)}, ${loc.coords.longitude.toFixed(5)}`);
    setGpsLoading(false);
  };

  const handleSubmit = () => {
    Alert.alert(
      'Submitted!',
      `Your recycling log has been submitted for verification. You'll earn ${pts} points once approved.`,
      [{ text: 'OK', onPress: () => navigation?.goBack() }]
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation?.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back-outline" size={22} color={C.moss} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Log recycling</Text>
        <View style={{ width: 38 }} />
      </View>

      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>

        {/* Photo */}
        <Text style={styles.label}>Photo proof</Text>
        <TouchableOpacity
          style={[styles.photoBox, photo && styles.photoBoxDone]}
          onPress={handleCamera}
        >
          {photo ? (
            <>
              <Image source={{ uri: photo }} style={styles.photoPreview} />
              <View style={styles.photoRetake}>
                <Ionicons name="camera-outline" size={16} color={C.white} />
                <Text style={styles.photoRetakeText}>Retake</Text>
              </View>
            </>
          ) : (
            <View style={styles.photoEmpty}>
              <Ionicons name="camera-outline" size={36} color={C.cedar} />
              <Text style={styles.photoEmptyText}>Take a photo</Text>
              <Text style={styles.photoEmptySub}>GPS tag will be added automatically</Text>
            </View>
          )}
        </TouchableOpacity>

        {/* GPS */}
        <Text style={styles.label}>Location</Text>
        <TouchableOpacity
          style={[styles.gpsRow, gps && styles.gpsRowDone]}
          onPress={handleGps}
          disabled={gpsLoading}
        >
          <Ionicons name="location-outline" size={20} color={gps ? C.cypress : C.cedar} />
          <Text style={[styles.gpsText, gps && { color: C.cypress }]}>
            {gpsLoading ? 'Getting location...' : gps || 'Tap to get current location'}
          </Text>
          {gps && <Ionicons name="checkmark-circle-outline" size={18} color={C.cypress} />}
        </TouchableOpacity>

        {/* Category */}
        <Text style={styles.label}>Recycling category</Text>
        <View style={styles.categoryGrid}>
          {CATEGORIES.map((cat) => {
            const active = category === cat.id;
            return (
              <TouchableOpacity
                key={cat.id}
                style={[styles.catCard, active && styles.catCardActive]}
                onPress={() => setCategory(cat.id)}
              >
                <Ionicons name={cat.icon} size={22} color={active ? C.white : C.olive} />
                <Text style={[styles.catLabel, active && { color: C.white }]}>{cat.label}</Text>
                <Text style={[styles.catPts, active && { color: C.aloe }]}>{cat.pts} pts/kg</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Weight */}
        <Text style={styles.label}>Estimated weight (kg)</Text>
        <View style={styles.weightRow}>
          <TextInput
            style={styles.weightInput}
            placeholder="e.g. 1.5"
            placeholderTextColor={C.cedar}
            keyboardType="decimal-pad"
            value={weight}
            onChangeText={setWeight}
          />
          <Text style={styles.weightUnit}>kg</Text>
        </View>

        {/* Points preview */}
        {pts > 0 && (
          <View style={styles.ptsPreview}>
            <Ionicons name="star-outline" size={18} color={C.cypress} />
            <Text style={styles.ptsPreviewText}>
              You'll earn <Text style={styles.ptsBold}>{pts} points</Text> for this drop-off
            </Text>
          </View>
        )}

        {/* Submit */}
        <TouchableOpacity
          style={[styles.submitBtn, !canSubmit && styles.submitBtnDisabled]}
          disabled={!canSubmit}
          onPress={handleSubmit}
        >
          <Ionicons name="checkmark-outline" size={20} color={C.white} />
          <Text style={styles.submitText}>Submit for verification</Text>
        </TouchableOpacity>

        <Text style={styles.disclaimer}>
          Your photo and GPS location will be reviewed. Points are awarded once verified.
        </Text>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:   { flex: 1, backgroundColor: C.bg },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 12, backgroundColor: C.bg,
  },
  backBtn:     { width: 38, height: 38, borderRadius: 19, backgroundColor: C.aloe, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 16, fontWeight: '600', color: C.moss },

  container: { padding: 20, paddingBottom: 40 },
  label:     { fontSize: 13, fontWeight: '600', color: C.moss, marginBottom: 10, marginTop: 18 },

  photoBox: {
    backgroundColor: C.white, borderRadius: 18, borderWidth: 1.5,
    borderColor: C.aloe, borderStyle: 'dashed', height: 200,
    alignItems: 'center', justifyContent: 'center', overflow: 'hidden',
  },
  photoBoxDone:   { borderStyle: 'solid', borderColor: C.cypress },
  photoPreview:   { width: '100%', height: '100%', borderRadius: 16 },
  photoRetake:    {
    position: 'absolute', bottom: 10, right: 10,
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: 'rgba(0,0,0,0.5)', borderRadius: 20,
    paddingHorizontal: 10, paddingVertical: 5,
  },
  photoRetakeText: { fontSize: 12, color: C.white },
  photoEmpty:      { alignItems: 'center', gap: 8 },
  photoEmptyText:  { fontSize: 15, fontWeight: '600', color: C.olive },
  photoEmptySub:   { fontSize: 12, color: C.cedar },

  gpsRow: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    backgroundColor: C.white, borderRadius: 14, padding: 14,
    borderWidth: 0.5, borderColor: C.aloe,
  },
  gpsRowDone: { backgroundColor: '#eef2ec', borderColor: C.cypress },
  gpsText:    { flex: 1, fontSize: 13, color: C.cedar },

  categoryGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  catCard: {
    width: '30.5%', backgroundColor: C.white, borderRadius: 14,
    padding: 12, alignItems: 'center', gap: 4,
    borderWidth: 0.5, borderColor: C.aloe,
  },
  catCardActive: { backgroundColor: C.cypress, borderColor: C.cypress },
  catLabel: { fontSize: 12, fontWeight: '600', color: C.moss },
  catPts:   { fontSize: 11, color: C.cedar },

  weightRow:   { flexDirection: 'row', alignItems: 'center', gap: 10 },
  weightInput: {
    flex: 1, backgroundColor: C.white, borderRadius: 14, padding: 14,
    fontSize: 16, color: C.moss, borderWidth: 0.5, borderColor: C.aloe,
  },
  weightUnit: { fontSize: 16, fontWeight: '600', color: C.olive, width: 30 },

  ptsPreview: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: '#eef2ec', borderRadius: 12, padding: 12, marginTop: 14,
  },
  ptsPreviewText: { fontSize: 13, color: C.cypress },
  ptsBold:        { fontWeight: '700' },

  submitBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 8, backgroundColor: C.moss, borderRadius: 16,
    padding: 16, marginTop: 24,
  },
  submitBtnDisabled: { backgroundColor: C.cedar },
  submitText:        { fontSize: 15, fontWeight: '600', color: C.white },
  disclaimer: { fontSize: 11, color: C.cedar, textAlign: 'center', marginTop: 12, lineHeight: 16 },
});