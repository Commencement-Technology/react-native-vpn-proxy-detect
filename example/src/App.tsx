import { useState } from 'react';
import { Text, View, StyleSheet, Button, Alert } from 'react-native';
import { detectVPN, detectProxy } from 'react-native-vpn-proxy-detect';

export default function App() {
  const [vpnStatus, setVpnStatus] = useState<boolean | null>(null);
  const [proxyStatus, setProxyStatus] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(false);

  const checkVPN = async () => {
    setLoading(true);
    try {
      const isVPNActive = await detectVPN();
      setVpnStatus(isVPNActive);
      Alert.alert(
        'VPN Status',
        isVPNActive ? 'VPN is active' : 'VPN is not active'
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to detect VPN');
      console.error('VPN detection error:', error);
    }
    setLoading(false);
  };

  const checkProxy = async () => {
    setLoading(true);
    try {
      const isProxyActive = await detectProxy();
      setProxyStatus(isProxyActive);
      Alert.alert(
        'Proxy Status',
        isProxyActive ? 'Proxy is active' : 'Proxy is not active'
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to detect proxy');
      console.error('Proxy detection error:', error);
    }
    setLoading(false);
  };

  const checkBoth = async () => {
    setLoading(true);
    try {
      const [vpnResult, proxyResult] = await Promise.all([
        detectVPN(),
        detectProxy(),
      ]);
      setVpnStatus(vpnResult);
      setProxyStatus(proxyResult);
      Alert.alert(
        'Network Status',
        `VPN: ${vpnResult ? 'Active' : 'Inactive'}\nProxy: ${proxyResult ? 'Active' : 'Inactive'}`
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to detect network status');
      console.error('Network detection error:', error);
    }
    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>VPN & Proxy Detector</Text>

      <View style={styles.statusContainer}>
        <Text style={styles.statusText}>
          VPN Status:{' '}
          {vpnStatus === null ? 'Unknown' : vpnStatus ? 'Active' : 'Inactive'}
        </Text>
        <Text style={styles.statusText}>
          Proxy Status:{' '}
          {proxyStatus === null
            ? 'Unknown'
            : proxyStatus
              ? 'Active'
              : 'Inactive'}
        </Text>
      </View>

      <View style={styles.buttonContainer}>
        <Button
          title={loading ? 'Checking...' : 'Check VPN'}
          onPress={checkVPN}
          disabled={loading}
        />
        <Button
          title={loading ? 'Checking...' : 'Check Proxy'}
          onPress={checkProxy}
          disabled={loading}
        />
        <Button
          title={loading ? 'Checking...' : 'Check Both'}
          onPress={checkBoth}
          disabled={loading}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#333',
  },
  statusContainer: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    marginBottom: 30,
    minWidth: 250,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  statusText: {
    fontSize: 16,
    marginBottom: 10,
    color: '#666',
  },
  buttonContainer: {
    gap: 15,
    minWidth: 200,
  },
});
