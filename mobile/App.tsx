import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Alert,
  StatusBar,
} from 'react-native';

export default function App() {
  const [activeTab, setActiveTab] = useState<'SOS' | 'CARD' | 'DISCOVERY'>('SOS');
  const [sosCountdown, setSosCountdown] = useState<number | null>(null);

  const handleTriggerSos = () => {
    Alert.alert(
      '🚨 EMERGENCY SOS TRANSMITTED',
      'GPS Coordinates dispatched to National 108 Emergency Grid. Nearest ALS Ambulance en route (~8 mins ETA).'
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fcfbf9" />

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.brandTitle}>SwasthyaSetu Mobile</Text>
          <Text style={styles.brandSubtitle}>National Emergency & Digital Health Card</Text>
        </View>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>ABDM HFR</Text>
        </View>
      </View>

      {/* Main Content Body */}
      <ScrollView style={styles.body} contentContainerStyle={{ paddingBottom: 40 }}>
        {activeTab === 'SOS' && (
          <View style={styles.sosCard}>
            <Text style={styles.sosHeader}>Emergency Trauma SOS (108)</Text>
            <Text style={styles.sosSub}>
              Tap to lock GPS telemetry and request nearest Advanced Life Support (ALS) ambulance.
            </Text>

            <TouchableOpacity
              style={styles.sosButton}
              activeOpacity={0.8}
              onPress={handleTriggerSos}
            >
              <Text style={styles.sosButtonText}>TRIGGER SOS (108)</Text>
            </TouchableOpacity>

            <View style={styles.helplinesRow}>
              <Text style={styles.helplineText}>Ambulance: 108</Text>
              <Text style={styles.helplineText}>Emergency: 112</Text>
              <Text style={styles.helplineText}>Health: 1075</Text>
            </View>
          </View>
        )}

        {activeTab === 'CARD' && (
          <View style={styles.cardBox}>
            <Text style={styles.cardHeader}>Digital Health Card</Text>
            <Text style={styles.patientName}>Rahul Sharma</Text>
            <Text style={styles.patientId}>ID: AIIMS-AX7Q-000184-110029</Text>
            <Text style={styles.metaText}>Blood Group: O+ • Age: 38 • AB-PMJAY Empanelled</Text>
            <Text style={styles.qrMock}>[ ENCRYPTED QR CODE ]</Text>
          </View>
        )}

        {activeTab === 'DISCOVERY' && (
          <View style={styles.listCard}>
            <Text style={styles.listHeader}>Nearest Verified Hospitals</Text>
            <Text style={styles.listItem}>🏥 AIIMS New Delhi - 4.2 km (19 ICU Beds Available)</Text>
            <Text style={styles.listItem}>🏥 Safdarjung Hospital - 5.1 km (12 ICU Beds Available)</Text>
            <Text style={styles.listItem}>🏥 Apollo Hospital - 8.4 km (Cashless Empanelled)</Text>
          </View>
        )}
      </ScrollView>

      {/* Bottom Mobile Tab Bar */}
      <View style={styles.tabBar}>
        <TouchableOpacity
          style={[styles.tabItem, activeTab === 'SOS' && styles.tabActive]}
          onPress={() => setActiveTab('SOS')}
        >
          <Text style={[styles.tabText, activeTab === 'SOS' && styles.tabTextActive]}>🚨 Emergency</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tabItem, activeTab === 'CARD' && styles.tabActive]}
          onPress={() => setActiveTab('CARD')}
        >
          <Text style={[styles.tabText, activeTab === 'CARD' && styles.tabTextActive]}>🪪 Health Card</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tabItem, activeTab === 'DISCOVERY' && styles.tabActive]}
          onPress={() => setActiveTab('DISCOVERY')}
        >
          <Text style={[styles.tabText, activeTab === 'DISCOVERY' && styles.tabTextActive]}>🗺️ Hospitals</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fcfbf9',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
    backgroundColor: '#ffffff',
  },
  brandTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  brandSubtitle: {
    fontSize: 11,
    color: '#64748b',
  },
  badge: {
    backgroundColor: '#d1fae5',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#065f46',
  },
  body: {
    padding: 16,
  },
  sosCard: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#fee2e2',
  },
  sosHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#dc2626',
  },
  sosSub: {
    fontSize: 12,
    color: '#64748b',
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 20,
  },
  sosButton: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#dc2626',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#dc2626',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.4,
    shadowRadius: 15,
    elevation: 10,
  },
  sosButtonText: {
    color: '#ffffff',
    fontWeight: '900',
    fontSize: 16,
    textAlign: 'center',
  },
  helplinesRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: 24,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
  },
  helplineText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#334155',
  },
  cardBox: {
    backgroundColor: '#0f172a',
    borderRadius: 24,
    padding: 24,
  },
  cardHeader: {
    fontSize: 14,
    color: '#38bdf8',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  patientName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  patientId: {
    fontSize: 13,
    color: '#34d399',
    fontFamily: 'monospace',
    marginTop: 4,
  },
  metaText: {
    fontSize: 12,
    color: '#94a3b8',
    marginTop: 8,
  },
  qrMock: {
    textAlign: 'center',
    color: '#cbd5e1',
    backgroundColor: 'rgba(255,255,255,0.1)',
    padding: 20,
    borderRadius: 16,
    marginTop: 20,
    fontFamily: 'monospace',
  },
  listCard: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  listHeader: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 12,
  },
  listItem: {
    fontSize: 13,
    color: '#334155',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 6,
    borderRadius: 12,
  },
  tabActive: {
    backgroundColor: '#e0f2fe',
  },
  tabText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#64748b',
  },
  tabTextActive: {
    color: '#0284c7',
  },
});
