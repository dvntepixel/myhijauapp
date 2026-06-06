import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  SafeAreaView, StatusBar, TextInput, Alert, ScrollView, Image,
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

function Logo() {
  return (
    <Image
      source={require('./myhijaulogo.jpeg')}s
      style={{ width: 180, height: 180 }}
      resizeMode="contain"
    />
  );
}

export default function LoginScreen({ navigation }) {
  const [isMalaysian, setIsMalaysian] = useState(true);
  const [email, setEmail]             = useState('');
  const [password, setPassword]       = useState('');
  const [showPass, setShowPass]       = useState(false);

  const handleDigitalId = () => {
    Alert.alert('MyDigital ID', 'Redirecting to MyDigital ID verification...', [
      { text: 'Continue', onPress: () => navigation?.navigate('Home') },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const handleEmailLogin = () => {
    if (!email || !password) {
      Alert.alert('Missing fields', 'Please enter your email and password.');
      return;
    }
    navigation?.navigate('Home');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>

        <Text style={styles.appTitle}>MY HIJAU</Text>

        <View style={styles.logoWrap}>
          <Logo />
        </View>

        <View style={styles.card}>
          {isMalaysian ? (
            <>
              <Text style={styles.cardTitle}>CONTINUE WITH MY DIGITAL ID</Text>
              <Text style={styles.cardSub}>
                Verify your identity securely using{'\n'}My Digital ID to proceed
              </Text>

              <TouchableOpacity style={styles.digitalIdBtn} onPress={handleDigitalId}>
                <Ionicons name="finger-print-outline" size={20} color={C.moss} />
                <Text style={styles.digitalIdText}>SIGN IN WITH MY DIGITAL ID</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.switchBtn} onPress={() => setIsMalaysian(false)}>
                <Text style={styles.switchText}>I DON'T HAVE MY DIGITAL ID / I'M NOT MALAYSIAN</Text>
              </TouchableOpacity>
            </>
          ) : (
            <>
              <Text style={styles.cardTitle}>SIGN IN</Text>
              <Text style={styles.cardSub}>Continue as an international visitor</Text>

              <View style={styles.inputWrap}>
                <Ionicons name="mail-outline" size={18} color={C.cedar} />
                <TextInput
                  style={styles.input}
                  placeholder="Email address"
                  placeholderTextColor={C.cedar}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={email}
                  onChangeText={setEmail}
                />
              </View>

              <View style={styles.inputWrap}>
                <Ionicons name="lock-closed-outline" size={18} color={C.cedar} />
                <TextInput
                  style={styles.input}
                  placeholder="Password"
                  placeholderTextColor={C.cedar}
                  secureTextEntry={!showPass}
                  value={password}
                  onChangeText={setPassword}
                />
                <TouchableOpacity onPress={() => setShowPass(!showPass)}>
                  <Ionicons name={showPass ? 'eye-off-outline' : 'eye-outline'} size={18} color={C.cedar} />
                </TouchableOpacity>
              </View>

              <TouchableOpacity style={styles.loginBtn} onPress={handleEmailLogin}>
                <Text style={styles.loginBtnText}>SIGN IN</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.switchBtn} onPress={() => setIsMalaysian(true)}>
                <Text style={styles.switchText}>SIGN IN WITH MY DIGITAL ID INSTEAD</Text>
              </TouchableOpacity>
            </>
          )}
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>ANY PROBLEMS / CREATE AN ACCOUNT</Text>
          <Text style={styles.footerText}>STRATEGIC COLLABORATION</Text>
          <Text style={styles.footerCollab}>MOTEC  |  DBKL  |  JKR</Text>
          <Text style={styles.footerVersion}>APP NEW VERSION</Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:      { flex: 1, backgroundColor: C.bg },
  container: { alignItems: 'center', paddingVertical: 40, paddingHorizontal: 24 },
  appTitle:  { fontSize: 36, fontWeight: '900', color: C.moss, fontStyle: 'italic', letterSpacing: 2, marginBottom: 16 },
  logoWrap:  { marginBottom: 36 },
  card: {
    width: '100%', backgroundColor: C.white,
    borderRadius: 24, padding: 28, alignItems: 'center',
    shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 16, elevation: 3,
    gap: 14,
  },
  cardTitle:     { fontSize: 14, fontWeight: '700', color: C.moss, textAlign: 'center', letterSpacing: 0.5 },
  cardSub:       { fontSize: 12, color: C.olive, textAlign: 'center', lineHeight: 18, letterSpacing: 0.3 },
  digitalIdBtn:  { flexDirection: 'row', alignItems: 'center', gap: 10, width: '100%', borderWidth: 1.5, borderColor: C.moss, borderRadius: 12, paddingVertical: 14, paddingHorizontal: 20, justifyContent: 'center', marginTop: 4 },
  digitalIdText: { fontSize: 13, fontWeight: '700', color: C.moss, letterSpacing: 0.5 },
  switchBtn:     { marginTop: 4 },
  switchText:    { fontSize: 11, color: C.cedar, textAlign: 'center', textDecorationLine: 'underline' },
  inputWrap:     { flexDirection: 'row', alignItems: 'center', gap: 10, width: '100%', backgroundColor: C.bg, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, borderWidth: 0.5, borderColor: C.aloe },
  input:         { flex: 1, fontSize: 14, color: C.moss },
  loginBtn:      { width: '100%', backgroundColor: C.moss, borderRadius: 12, paddingVertical: 14, alignItems: 'center', marginTop: 4 },
  loginBtnText:  { fontSize: 13, fontWeight: '700', color: C.white, letterSpacing: 1 },
  footer:        { marginTop: 36, alignItems: 'center', gap: 4 },
  footerText:    { fontSize: 11, color: C.olive, textAlign: 'center' },
  footerCollab:  { fontSize: 12, fontWeight: '600', color: C.cypress, letterSpacing: 1 },
  footerVersion: { fontSize: 10, color: C.cedar, marginTop: 4 },
});