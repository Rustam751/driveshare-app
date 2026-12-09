import { useState } from 'react';
import {
    Alert,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

// Mock data store
let drivewayListings = [
  {
    id: '1',
    title: 'Sunny Driveway',
    address: '123 Main St, San Francisco',
    description: 'Wide, well-lit driveway',
    pricePerHour: 5,
    features: { lighting: true, camera: true, evCharger: false },
    availability: { Mon: true, Tue: true, Wed: true, Thu: true, Fri: true, Sat: false, Sun: false },
    timeRange: { start: '08:00', end: '20:00' }
  },
  {
    id: '2',
    title: 'Quiet Residential Spot',
    address: '456 Oak Ave, San Francisco',
    description: 'Safe neighborhood, close to SFSU',
    pricePerHour: 4,
    features: { lighting: false, camera: true, evCharger: true },
    availability: { Mon: true, Tue: true, Wed: true, Thu: true, Fri: true, Sat: true, Sun: true },
    timeRange: { start: '06:00', end: '23:00' }
  },
  {
    id: '3',
    title: 'Downtown Covered Space',
    address: '789 Market St, San Francisco',
    description: 'Covered parking, secure entry',
    pricePerHour: 6,
    features: { lighting: true, camera: true, evCharger: false },
    availability: { Mon: true, Tue: true, Wed: true, Thu: true, Fri: true, Sat: true, Sun: false },
    timeRange: { start: '07:00', end: '22:00' }
  }
];

export default function App() {
  const [userMode, setUserMode] = useState(null);

  if (!userMode) {
    return <ModeSelector setUserMode={setUserMode} />;
  }

  if (userMode === 'driver') {
    return <DriverApp setUserMode={setUserMode} />;
  }

  if (userMode === 'homeowner') {
    return <HomeownerApp setUserMode={setUserMode} />;
  }
}

function ModeSelector({ setUserMode }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.centerContent}>
        <Text style={styles.title}>DriveShare</Text>
        <Text style={styles.subtitle}>Peer-to-Peer Driveway Rental</Text>

        <TouchableOpacity
          style={[styles.button, styles.buttonPrimary]}
          onPress={() => setUserMode('driver')}
        >
          <Text style={styles.buttonText}>I'm Looking for Parking</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.buttonSecondary]}
          onPress={() => setUserMode('homeowner')}
        >
          <Text style={styles.buttonText}>I Want to List My Driveway</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

function DriverApp({ setUserMode }) {
  const [screen, setScreen] = useState('search');
  const [location, setLocation] = useState('');
  const [searchDate, setSearchDate] = useState('');
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('12:00');
  const [selectedDriveway, setSelectedDriveway] = useState(null);
  const [searchResults, setSearchResults] = useState([]);

  const handleSearch = () => {
    if (!location || !searchDate) {
      Alert.alert('Please fill in location and date');
      return;
    }
    setSearchResults(drivewayListings);
    setScreen('map');
  };

  const handleSelectDriveway = (driveway) => {
    setSelectedDriveway(driveway);
    setScreen('details');
  };

  const handleConfirmBooking = () => {
    setScreen('confirmation');
  };

  if (screen === 'search') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.screenTitle}>Find Parking</Text>
          <TouchableOpacity onPress={() => setUserMode(null)}>
            <Text style={styles.backLink}>Back</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content}>
          <Text style={styles.label}>Location</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., San Francisco State University"
            value={location}
            onChangeText={setLocation}
          />

          <Text style={styles.label}>Date</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., 2024-01-15"
            value={searchDate}
            onChangeText={setSearchDate}
          />

          <Text style={styles.label}>Start Time</Text>
          <TextInput
            style={styles.input}
            placeholder="HH:MM"
            value={startTime}
            onChangeText={setStartTime}
          />

          <Text style={styles.label}>End Time</Text>
          <TextInput
            style={styles.input}
            placeholder="HH:MM"
            value={endTime}
            onChangeText={setEndTime}
          />

          <TouchableOpacity
            style={[styles.button, styles.buttonPrimary]}
            onPress={handleSearch}
          >
            <Text style={styles.buttonText}>Search Driveways</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    );
  }

  if (screen === 'map') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => setScreen('search')}>
            <Text style={styles.backLink}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.screenTitle}>Available Driveways</Text>
        </View>

        <ScrollView style={styles.content}>
          <Text style={styles.mapPlaceholder}>[Map View - {searchResults.length} results]</Text>

          {searchResults.map((driveway) => (
            <TouchableOpacity
              key={driveway.id}
              style={styles.listingCard}
              onPress={() => handleSelectDriveway(driveway)}
            >
              <Text style={styles.listingTitle}>{driveway.title}</Text>
              <Text style={styles.listingAddress}>{driveway.address}</Text>
              <Text style={styles.listingPrice}>${driveway.pricePerHour}/hr</Text>
              <Text style={styles.listingDescription}>{driveway.description}</Text>
              <View style={styles.features}>
                {driveway.features.lighting && <Text style={styles.featureTag}>💡 Lighting</Text>}
                {driveway.features.camera && <Text style={styles.featureTag}>📹 Camera</Text>}
                {driveway.features.evCharger && <Text style={styles.featureTag}>🔌 EV</Text>}
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </SafeAreaView>
    );
  }

  if (screen === 'details' && selectedDriveway) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => setScreen('map')}>
            <Text style={styles.backLink}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.screenTitle}>Booking Details</Text>
        </View>

        <ScrollView style={styles.content}>
          <Text style={styles.detailsTitle}>{selectedDriveway.title}</Text>
          <Text style={styles.detailsAddress}>{selectedDriveway.address}</Text>

          <View style={styles.infoBox}>
            <Text style={styles.infoLabel}>Date:</Text>
            <Text style={styles.infoValue}>{searchDate}</Text>

            <Text style={styles.infoLabel}>Time:</Text>
            <Text style={styles.infoValue}>{startTime} - {endTime}</Text>

            <Text style={styles.infoLabel}>Price per Hour:</Text>
            <Text style={styles.infoValue}>${selectedDriveway.pricePerHour}</Text>

            <Text style={styles.infoLabel}>Total (3 hours):</Text>
            <Text style={[styles.infoValue, styles.totalPrice]}>${selectedDriveway.pricePerHour * 3}</Text>
          </View>

          <View style={styles.infoBox}>
            <Text style={styles.sectionTitle}>Features</Text>
            <View style={styles.features}>
              {selectedDriveway.features.lighting && <Text style={styles.featureTag}>💡 Lighting</Text>}
              {selectedDriveway.features.camera && <Text style={styles.featureTag}>📹 Camera</Text>}
              {selectedDriveway.features.evCharger && <Text style={styles.featureTag}>🔌 EV Charger</Text>}
            </View>
          </View>

          <TouchableOpacity
            style={[styles.button, styles.buttonPrimary]}
            onPress={handleConfirmBooking}
          >
            <Text style={styles.buttonText}>Confirm Booking</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    );
  }

  if (screen === 'confirmation') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.screenTitle}>Confirmation</Text>
        </View>

        <ScrollView style={styles.content}>
          <View style={styles.confirmationBox}>
            <Text style={styles.confirmationIcon}>✓</Text>
            <Text style={styles.confirmationTitle}>Reservation Confirmed!</Text>
            <Text style={styles.confirmationSubtitle}>Your parking is reserved</Text>

            <View style={styles.infoBox}>
              <Text style={styles.infoLabel}>Location:</Text>
              <Text style={styles.infoValue}>{selectedDriveway.title}</Text>
              <Text style={styles.infoValue}>{selectedDriveway.address}</Text>

              <Text style={styles.infoLabel}>Date & Time:</Text>
              <Text style={styles.infoValue}>{searchDate}, {startTime} - {endTime}</Text>

              <Text style={styles.infoLabel}>Total Price:</Text>
              <Text style={[styles.infoValue, styles.totalPrice]}>${selectedDriveway.pricePerHour * 3}</Text>
            </View>

            <TouchableOpacity
              style={[styles.button, styles.buttonPrimary]}
              onPress={() => {
                setScreen('search');
                setLocation('');
                setSearchDate('');
              }}
            >
              <Text style={styles.buttonText}>New Search</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }
}

function HomeownerApp({ setUserMode }) {
  const [screen, setScreen] = useState('dashboard');
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    address: '',
    description: '',
    pricePerHour: '',
    features: { lighting: false, camera: false, evCharger: false },
    availability: { Mon: true, Tue: true, Wed: true, Thu: true, Fri: true, Sat: false, Sun: false },
    timeRange: { start: '08:00', end: '20:00' }
  });

  const handleEditListing = (listing) => {
    setFormData(listing);
    setEditingId(listing.id);
    setScreen('edit');
  };

  const handleNewListing = () => {
    setFormData({
      title: '',
      address: '',
      description: '',
      pricePerHour: '',
      features: { lighting: false, camera: false, evCharger: false },
      availability: { Mon: true, Tue: true, Wed: true, Thu: true, Fri: true, Sat: false, Sun: false },
      timeRange: { start: '08:00', end: '20:00' }
    });
    setEditingId(null);
    setScreen('edit');
  };

  const handleSaveListing = () => {
    if (!formData.title || !formData.address || !formData.pricePerHour) {
      Alert.alert('Please fill in all required fields');
      return;
    }

    if (editingId) {
      const index = drivewayListings.findIndex(d => d.id === editingId);
      if (index !== -1) {
        drivewayListings[index] = { ...formData, id: editingId };
      }
    } else {
      drivewayListings.push({
        ...formData,
        id: String(drivewayListings.length + 1)
      });
    }

    setScreen('dashboard');
  };

  if (screen === 'dashboard') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.screenTitle}>My Listings</Text>
          <TouchableOpacity onPress={() => setUserMode(null)}>
            <Text style={styles.backLink}>Back</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content}>
          {drivewayListings.length === 0 ? (
            <Text style={styles.placeholder}>No listings yet</Text>
          ) : (
            drivewayListings.map((listing) => (
              <TouchableOpacity
                key={listing.id}
                style={styles.listingCard}
                onPress={() => handleEditListing(listing)}
              >
                <Text style={styles.listingTitle}>{listing.title}</Text>
                <Text style={styles.listingAddress}>{listing.address}</Text>
                <Text style={styles.listingPrice}>${listing.pricePerHour}/hr</Text>
                <Text style={styles.listingDescription}>{listing.description}</Text>
              </TouchableOpacity>
            ))
          )}

          <TouchableOpacity
            style={[styles.button, styles.buttonPrimary]}
            onPress={handleNewListing}
          >
            <Text style={styles.buttonText}>+ Add New Listing</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    );
  }

  if (screen === 'edit') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => setScreen('dashboard')}>
            <Text style={styles.backLink}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.screenTitle}>{editingId ? 'Edit Listing' : 'New Listing'}</Text>
        </View>

        <ScrollView style={styles.content}>
          <Text style={styles.label}>Driveway Title *</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., Sunny Driveway"
            value={formData.title}
            onChangeText={(text) => setFormData({ ...formData, title: text })}
          />

          <Text style={styles.label}>Address *</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., 123 Main St, San Francisco"
            value={formData.address}
            onChangeText={(text) => setFormData({ ...formData, address: text })}
          />

          <Text style={styles.label}>Description</Text>
          <TextInput
            style={[styles.input, { height: 80 }]}
            placeholder="Describe your driveway..."
            multiline
            value={formData.description}
            onChangeText={(text) => setFormData({ ...formData, description: text })}
          />

          <Text style={styles.label}>Price per Hour *</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., 5"
            keyboardType="decimal-pad"
            value={formData.pricePerHour}
            onChangeText={(text) => setFormData({ ...formData, pricePerHour: text })}
          />

          <Text style={styles.sectionTitle}>Features</Text>
          <ToggleRow
            label="💡 Lighting"
            value={formData.features.lighting}
            onToggle={(val) => setFormData({
              ...formData,
              features: { ...formData.features, lighting: val }
            })}
          />
          <ToggleRow
            label="📹 Security Camera"
            value={formData.features.camera}
            onToggle={(val) => setFormData({
              ...formData,
              features: { ...formData.features, camera: val }
            })}
          />
          <ToggleRow
            label="🔌 EV Charger"
            value={formData.features.evCharger}
            onToggle={(val) => setFormData({
              ...formData,
              features: { ...formData.features, evCharger: val }
            })}
          />

          <Text style={styles.sectionTitle}>Availability (Days)</Text>
          {Object.keys(formData.availability).map((day) => (
            <ToggleRow
              key={day}
              label={day}
              value={formData.availability[day]}
              onToggle={(val) => setFormData({
                ...formData,
                availability: { ...formData.availability, [day]: val }
              })}
            />
          ))}

          <Text style={styles.label}>Available Hours</Text>
          <View style={styles.timeRow}>
            <TextInput
              style={[styles.input, { flex: 1 }]}
              placeholder="Start"
              value={formData.timeRange.start}
              onChangeText={(text) => setFormData({
                ...formData,
                timeRange: { ...formData.timeRange, start: text }
              })}
            />
            <Text style={styles.timeSeparator}>to</Text>
            <TextInput
              style={[styles.input, { flex: 1 }]}
              placeholder="End"
              value={formData.timeRange.end}
              onChangeText={(text) => setFormData({
                ...formData,
                timeRange: { ...formData.timeRange, end: text }
              })}
            />
          </View>

          <TouchableOpacity
            style={[styles.button, styles.buttonPrimary]}
            onPress={handleSaveListing}
          >
            <Text style={styles.buttonText}>Save Listing</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.buttonSecondary]}
            onPress={() => setScreen('dashboard')}
          >
            <Text style={styles.buttonText}>Cancel</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    );
  }
}

function ToggleRow({ label, value, onToggle }) {
  return (
    <View style={styles.toggleRow}>
      <Text style={styles.toggleLabel}>{label}</Text>
      <Switch value={value} onValueChange={onToggle} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5'
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee'
  },
  screenTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333'
  },
  title: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 10
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 40,
    textAlign: 'center'
  },
  content: {
    flex: 1,
    padding: 15
  },
  backLink: {
    color: '#007AFF',
    fontSize: 16,
    fontWeight: '600'
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginTop: 15,
    marginBottom: 8
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 20,
    marginBottom: 12
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    backgroundColor: '#fff',
    marginBottom: 5
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 10
  },
  buttonPrimary: {
    backgroundColor: '#007AFF'
  },
  buttonSecondary: {
    backgroundColor: '#ddd'
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff'
  },
  listingCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#eee'
  },
  listingTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333'
  },
  listingAddress: {
    fontSize: 13,
    color: '#666',
    marginTop: 4
  },
  listingPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007AFF',
    marginTop: 6
  },
  listingDescription: {
    fontSize: 12,
    color: '#888',
    marginTop: 6
  },
  features: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
    gap: 6
  },
  featureTag: {
    fontSize: 11,
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    color: '#555'
  },
  mapPlaceholder: {
    backgroundColor: '#e0e0e0',
    paddingVertical: 60,
    textAlign: 'center',
    borderRadius: 8,
    color: '#666',
    marginBottom: 15
  },
  detailsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333'
  },
  detailsAddress: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
    marginBottom: 15
  },
  infoBox: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#eee'
  },
  infoLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#888',
    marginTop: 10
  },
  infoValue: {
    fontSize: 14,
    color: '#333',
    marginBottom: 5
  },
  totalPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#007AFF'
  },
  confirmationBox: {
    alignItems: 'center',
    paddingVertical: 30
  },
  confirmationIcon: {
    fontSize: 60,
    color: '#34C759',
    marginBottom: 15
  },
  confirmationTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5
  },
  confirmationSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20
  },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#eee'
  },
  toggleLabel: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500'
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10
  },
  timeSeparator: {
    color: '#999',
    fontWeight: '600'
  },
  placeholder: {
    textAlign: 'center',
    color: '#999',
    fontSize: 14,
    marginTop: 20
  }
});