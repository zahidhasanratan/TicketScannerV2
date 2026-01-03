import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  RefreshControl,
  Dimensions,
} from 'react-native';
import {Ionicons} from '@expo/vector-icons';
import {LinearGradient} from 'expo-linear-gradient';
import axios from 'axios';

const {width} = Dimensions.get('window');

const EntryListScreen = ({route}) => {
  const userId = route?.params?.userId || '';
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchEntries();
  }, []);

  const fetchEntries = async (isRefresh = false) => {
    try {
      if (!isRefresh) {
        setLoading(true);
      }

      const formData = new URLSearchParams();
      formData.append('user_id', userId);

      const response = await axios.post(
        'https://meetandgreet.spacecampbd.com/Junior/booth1/fetch_data.php',
        formData.toString(),
        {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
        },
      );

      if (response.data.success) {
        setEntries(response.data.entries || []);
      }
    } catch (error) {
      console.error('Fetch entries error:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchEntries(true);
  };

  const renderItem = ({item, index}) => {
    const descendingNumber = entries.length - index;
    return (
      <View style={styles.card}>
        <LinearGradient
          colors={['#ffffff', '#f8f9fa']}
          style={styles.cardGradient}>
          <View style={styles.cardContent}>
            <View style={styles.cardIconContainer}>
              <LinearGradient
                colors={['#667eea', '#764ba2']}
                style={styles.cardIcon}>
                <Text style={styles.cardNumber}>{descendingNumber}</Text>
              </LinearGradient>
            </View>
            <View style={styles.cardTextContainer}>
              <View style={styles.cardHeader}>
                <Ionicons name="person" size={18} color="#667eea" />
                <Text style={styles.cardTitle} numberOfLines={1}>
                  {item.name || 'N/A'}
                </Text>
              </View>
              <View style={styles.cardFooter}>
                <Ionicons name="location" size={16} color="#95a5a6" />
                <Text style={styles.cardSubtitle}>
                  Booth: {item.booth || 'N/A'}
                </Text>
              </View>
            </View>
            <View style={styles.cardArrow}>
              <Ionicons name="chevron-forward" size={24} color="#bdc3c7" />
            </View>
          </View>
        </LinearGradient>
      </View>
    );
  };

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <View style={styles.emptyIconContainer}>
        <Ionicons name="document-text-outline" size={80} color="#bdc3c7" />
      </View>
      <Text style={styles.emptyTitle}>No Entries Found</Text>
      <Text style={styles.emptySubtitle}>
        Start scanning tickets to see entries here
      </Text>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#667eea" />
        <Text style={styles.loadingText}>Loading entries...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        style={styles.header}>
        <Text style={styles.headerTitle}>Entry List</Text>
        <Text style={styles.headerSubtitle}>
          {entries.length} {entries.length === 1 ? 'entry' : 'entries'} found
        </Text>
      </LinearGradient>

      <FlatList
        data={entries}
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={
          entries.length === 0 ? styles.emptyList : styles.list
        }
        ListEmptyComponent={renderEmpty}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={['#667eea']}
            tintColor="#667eea"
          />
        }
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '300',
  },
  list: {
    padding: 16,
  },
  card: {
    marginBottom: 12,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  cardGradient: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#ffffff',
  },
  cardIconContainer: {
    marginRight: 16,
  },
  cardIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  cardTextContainer: {
    flex: 1,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2c3e50',
    marginLeft: 8,
    flex: 1,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#7f8c8d',
    marginLeft: 6,
    fontWeight: '400',
  },
  cardArrow: {
    marginLeft: 8,
  },
  emptyList: {
    flexGrow: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
    paddingHorizontal: 40,
  },
  emptyIconContainer: {
    marginBottom: 24,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#7f8c8d',
    textAlign: 'center',
    lineHeight: 24,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#7f8c8d',
  },
});

export default EntryListScreen;
