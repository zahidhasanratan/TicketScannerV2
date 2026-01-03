import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Modal,
  Dimensions,
  StatusBar,
} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {SafeAreaView, useSafeAreaInsets} from 'react-native-safe-area-context';
import {Ionicons} from '@expo/vector-icons';
import {CameraView, useCameraPermissions} from 'expo-camera';
import {LinearGradient} from 'expo-linear-gradient';
import axios from 'axios';

const {width, height} = Dimensions.get('window');
const Tab = createBottomTabNavigator();

const HomeScreen = ({navigation, route}) => {
  const userId = route?.params?.userId || '';
  const [scannedValue, setScannedValue] = useState('');
  const [showScanner, setShowScanner] = useState(false);
  const [hasScanned, setHasScanned] = useState(false);
  const [permission, requestPermission] = useCameraPermissions();
  const insets = useSafeAreaInsets();

  const verifyBarcode = async () => {
    if (!scannedValue.trim()) {
      Alert.alert('Failure', 'Please enter or scan a barcode');
      return;
    }

    try {
      const formData = new URLSearchParams();
      formData.append('user_name', scannedValue);
      formData.append('user_id', userId);

      const response = await axios.post(
        'https://meetandgreet.spacecampbd.com/Junior/booth1/check.php',
        formData.toString(),
        {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
        },
      );

      const status = response.data.status;
      const message = response.data.msg;

      Alert.alert(
        status ? '✅ Success' : '❌ Failure',
        message,
        [
          {
            text: 'OK',
            style: status ? 'default' : 'destructive',
            onPress: () => {
              setScannedValue('');
            },
          },
        ],
      );
    } catch (error) {
      Alert.alert(
        '❌ Error',
        'An error occurred during the request. Please check your network connection.',
      );
      console.error('Verify barcode error:', error);
    }
  };

  const handleBarcodeScanned = ({data, type}) => {
    console.log('Barcode scanned:', data, type);
    if (!hasScanned && data) {
      setHasScanned(true);
      setScannedValue(data);
      setShowScanner(false);
      setTimeout(() => {
        setHasScanned(false);
      }, 2000);
    }
  };

  const ScannerView = () => {
    if (!showScanner) {
      return null;
    }

    if (!permission) {
      return (
        <Modal
          visible={showScanner}
          transparent={false}
          animationType="slide"
          onRequestClose={() => setShowScanner(false)}>
          <LinearGradient
            colors={['#667eea', '#764ba2']}
            style={styles.scannerModal}>
            <View style={styles.permissionContainer}>
              <Ionicons name="camera-outline" size={80} color="#ffffff" />
              <Text style={styles.permissionTitle}>Requesting Permission</Text>
              <Text style={styles.permissionText}>
                Please wait while we request camera access...
              </Text>
              <TouchableOpacity
                style={styles.modalCancelButton}
                onPress={() => setShowScanner(false)}>
                <Text style={styles.modalCancelButtonText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </LinearGradient>
        </Modal>
      );
    }

    if (!permission.granted) {
      return (
        <Modal
          visible={showScanner}
          transparent={false}
          animationType="slide"
          onRequestClose={() => setShowScanner(false)}>
          <LinearGradient
            colors={['#667eea', '#764ba2']}
            style={styles.scannerModal}>
            <View style={styles.permissionContainer}>
              <Ionicons name="camera-outline" size={80} color="#ffffff" />
              <Text style={styles.permissionTitle}>Camera Permission</Text>
              <Text style={styles.permissionText}>
                We need your permission to access the camera for scanning
                barcodes.
              </Text>
              <TouchableOpacity
                style={styles.permissionGrantButton}
                onPress={requestPermission}
                activeOpacity={0.8}>
                <Text style={styles.permissionGrantButtonText}>
                  Grant Permission
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.modalCancelButton}
                onPress={() => setShowScanner(false)}>
                <Text style={styles.modalCancelButtonText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </LinearGradient>
        </Modal>
      );
    }

    return (
      <Modal
        visible={showScanner}
        transparent={false}
        animationType="slide"
        onRequestClose={() => setShowScanner(false)}>
        <View style={styles.scannerContainer}>
          <CameraView
            style={styles.camera}
            facing="back"
            barcodeScannerSettings={{
              barcodeTypes: [
                'qr',
                'ean13',
                'ean8',
                'code128',
                'code39',
                'code93',
                'codabar',
                'upc_a',
                'upc_e',
                'aztec',
                'pdf417',
              ],
            }}
            onBarcodeScanned={hasScanned ? undefined : handleBarcodeScanned}>
            <View style={styles.scannerOverlay}>
              <View style={styles.scannerTopBar}>
                <Text style={styles.scannerTitle}>Scan Barcode</Text>
                <TouchableOpacity
                  style={styles.scannerCloseButton}
                  onPress={() => {
                    setShowScanner(false);
                    setHasScanned(false);
                  }}>
                  <Ionicons name="close" size={28} color="#ffffff" />
                </TouchableOpacity>
              </View>

              <View style={styles.scannerFrame}>
                <View style={styles.scannerCorner} />
                <View style={[styles.scannerCorner, styles.topRight]} />
                <View style={[styles.scannerCorner, styles.bottomLeft]} />
                <View style={[styles.scannerCorner, styles.bottomRight]} />
              </View>

              <View style={styles.scannerHintContainer}>
                <Ionicons name="scan-outline" size={24} color="#ffffff" />
                <Text style={styles.scannerHint}>
                  Position barcode within the frame
                </Text>
              </View>

              <TouchableOpacity
                style={styles.scannerCancelButton}
                onPress={() => {
                  setShowScanner(false);
                  setHasScanned(false);
                }}
                activeOpacity={0.8}>
                <Ionicons name="close-circle" size={24} color="#ffffff" />
                <Text style={styles.scannerCancelText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </CameraView>
        </View>
      </Modal>
    );
  };

  const HomeTab = () => (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScannerView />
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        style={styles.headerContainer}>
        <View style={styles.headerContent}>
          <View style={styles.headerIconContainer}>
            <Ionicons name="qr-code" size={28} color="#ffffff" />
          </View>
          <View>
            <Text style={styles.headerTitle}>Ticket Scanner</Text>
            <Text style={styles.headerSubtitle}>Scan or enter barcode</Text>
          </View>
        </View>
      </LinearGradient>

      <View style={styles.contentContainer}>
        <View style={styles.card}>
          <View style={styles.inputCard}>
            <Ionicons
              name="barcode-outline"
              size={24}
              color="#667eea"
              style={styles.inputIcon}
            />
            <TextInput
              style={styles.input}
              placeholder="Enter or scan barcode..."
              placeholderTextColor="#999"
              value={scannedValue}
              onChangeText={setScannedValue}
              autoFocus
              autoCapitalize="none"
            />
            {scannedValue.length > 0 && (
              <TouchableOpacity
                onPress={() => setScannedValue('')}
                style={styles.clearInputButton}>
                <Ionicons name="close-circle" size={20} color="#999" />
              </TouchableOpacity>
            )}
          </View>

          <View style={styles.actionButtonsContainer}>
            <TouchableOpacity
              style={[styles.actionButton, styles.clearButton]}
              onPress={() => setScannedValue('')}
              activeOpacity={0.8}>
              <LinearGradient
                colors={['#ff6b6b', '#ee5a6f']}
                style={styles.actionButtonGradient}>
                <Ionicons name="refresh" size={24} color="#ffffff" />
              </LinearGradient>
              <Text style={styles.actionButtonLabel}>Clear</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionButton, styles.scanButton]}
              onPress={() => {
                setHasScanned(false);
                setShowScanner(true);
              }}
              activeOpacity={0.8}>
              <LinearGradient
                colors={['#4facfe', '#00f2fe']}
                style={styles.actionButtonGradient}>
                <Ionicons name="qr-code-scanner" size={32} color="#ffffff" />
              </LinearGradient>
              <Text style={styles.actionButtonLabel}>Scan</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionButton, styles.verifyButton]}
              onPress={verifyBarcode}
              activeOpacity={0.8}
              disabled={!scannedValue.trim()}>
              <LinearGradient
                colors={
                  scannedValue.trim()
                    ? ['#56ab2f', '#a8e063']
                    : ['#bdc3c7', '#95a5a6']
                }
                style={styles.actionButtonGradient}>
                <Ionicons name="checkmark-circle" size={24} color="#ffffff" />
              </LinearGradient>
              <Text style={styles.actionButtonLabel}>Verify</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <Tab.Navigator
        screenOptions={({route}) => ({
          tabBarIcon: ({focused, color, size}) => {
            let iconName;

            if (route.name === 'Home') {
              iconName = focused ? 'home' : 'home-outline';
            } else if (route.name === 'EntryList') {
              iconName = focused ? 'list' : 'list-outline';
            } else if (route.name === 'Logout') {
              iconName = focused ? 'log-out' : 'log-out-outline';
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#667eea',
          tabBarInactiveTintColor: '#95a5a6',
          tabBarStyle: {
            backgroundColor: '#ffffff',
            borderTopWidth: 1,
            borderTopColor: '#e9ecef',
            height: 65 + (insets.bottom > 0 ? insets.bottom - 8 : 0),
            paddingBottom: Math.max(insets.bottom, 8),
            paddingTop: 8,
            elevation: 8,
            shadowColor: '#000',
            shadowOffset: {width: 0, height: -2},
            shadowOpacity: 0.1,
            shadowRadius: 4,
          },
          headerShown: false,
        })}>
        <Tab.Screen name="Home" component={HomeTab} />
      <Tab.Screen
        name="EntryList"
        children={() => <View />}
        listeners={{
          tabPress: e => {
            e.preventDefault();
            navigation.navigate('EntryList', {userId});
          },
        }}
      />
      <Tab.Screen
        name="Logout"
        component={() => null}
        listeners={{
          tabPress: e => {
            e.preventDefault();
            Alert.alert('Logout', 'Are you sure you want to logout?', [
              {text: 'Cancel', style: 'cancel'},
              {
                text: 'Logout',
                style: 'destructive',
                onPress: () => {
                  navigation.reset({
                    index: 0,
                    routes: [{name: 'Login'}],
                  });
                },
              },
            ]);
          },
        }}
      />
      </Tab.Navigator>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  headerContainer: {
    paddingTop: StatusBar.currentHeight + 10,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '300',
  },
  contentContainer: {
    flex: 1,
    padding: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  inputCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#e9ecef',
    paddingHorizontal: 16,
    height: 64,
    marginBottom: 24,
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#2c3e50',
    paddingVertical: 0,
  },
  clearInputButton: {
    padding: 4,
  },
  actionButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  actionButton: {
    alignItems: 'center',
    width: 80,
  },
  actionButtonGradient: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  actionButtonLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2c3e50',
    marginTop: 4,
  },
  scannerContainer: {
    flex: 1,
    backgroundColor: '#000000',
  },
  camera: {
    flex: 1,
    width: '100%',
  },
  scannerModal: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scannerOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  scannerTopBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: StatusBar.currentHeight + 20,
  },
  scannerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  scannerCloseButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scannerFrame: {
    width: width * 0.7,
    height: width * 0.7,
    alignSelf: 'center',
    marginTop: height * 0.15,
    position: 'relative',
  },
  scannerCorner: {
    position: 'absolute',
    width: 30,
    height: 30,
    borderColor: '#667eea',
    borderWidth: 4,
    top: 0,
    left: 0,
    borderRightWidth: 0,
    borderBottomWidth: 0,
  },
  topRight: {
    top: 0,
    right: 0,
    left: 'auto',
    borderLeftWidth: 0,
    borderRightWidth: 4,
    borderBottomWidth: 0,
    borderTopWidth: 4,
  },
  bottomLeft: {
    bottom: 0,
    top: 'auto',
    borderTopWidth: 0,
    borderBottomWidth: 4,
    borderRightWidth: 0,
    borderLeftWidth: 4,
  },
  bottomRight: {
    bottom: 0,
    right: 0,
    top: 'auto',
    left: 'auto',
    borderTopWidth: 0,
    borderLeftWidth: 0,
    borderBottomWidth: 4,
    borderRightWidth: 4,
  },
  scannerHintContainer: {
    alignItems: 'center',
    marginTop: 40,
  },
  scannerHint: {
    color: '#ffffff',
    fontSize: 16,
    marginTop: 8,
    fontWeight: '500',
  },
  scannerCancelButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 25,
    marginTop: 40,
  },
  scannerCancelText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  permissionContainer: {
    alignItems: 'center',
    padding: 40,
  },
  permissionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginTop: 20,
    marginBottom: 12,
  },
  permissionText: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 24,
  },
  permissionGrantButton: {
    backgroundColor: '#ffffff',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  permissionGrantButtonText: {
    color: '#667eea',
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalCancelButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
  },
  modalCancelButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default HomeScreen;
