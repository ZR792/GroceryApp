import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

export default function MapScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  
  // Fake API Location Database Mapping
  const localLocations = {
    "clifton": { latShift: -20, lngShift: 30, landmark: "Teen Talwar" },
    "malir": { latShift: 40, lngShift: -50, landmark: "Malir Court" },
    "smiu": { latShift: 10, lngShift: -10, landmark: "SMIU Campus" },
    "defense": { latShift: -60, lngShift: 40, landmark: "Khayaban-e-Ittehad" }
  };

  // Default Map Coordinates grid offset states
  const [mapOffset, setMapOffset] = useState({ x: 0, y: 0 });
  const [detectedLandmark, setDetectedLandmark] = useState("Teen Talwar");

  // Dynamic CRUD Search & Move Map Action Engine
  const handleSearchSubmit = () => {
    const query = searchQuery.toLowerCase().trim();
    
    // API Query Simulator
    let matched = false;
    Object.keys(localLocations).forEach((key) => {
      if (query.includes(key)) {
        const target = localLocations[key];
        setMapOffset({ x: target.lngShift, y: target.latShift });
        setDetectedLandmark(target.landmark);
        matched = true;
      }
    });

    if (!matched && query.length > 0) {
      // Default fallback matrix calculation if unknown location is typed
      setMapOffset({ x: (query.length * 4) % 80 - 40, y: (query.length * 3) % 80 - 40 });
      setDetectedLandmark("Local Point");
    }
  };

  return (
    <View style={styles.container}>
      
      {/* 🗺️ INTERACTIVE VECTOR GRAPHICS MAP (No Internet Needed, 100% Testable) */}
      <View style={styles.mapCanvas}>
        {/* Abstract Street Line Vector 1 */}
        <View style={[styles.streetLine, styles.roadHorizontal, { top: 250 + mapOffset.y }]} />
        {/* Abstract Street Line Vector 2 */}
        <View style={[styles.streetLine, styles.roadHorizontal, { top: 480 + mapOffset.y }]} />
        {/* Cross Highway Vertical Road */}
        <View style={[styles.streetLine, styles.roadVertical, { left: (width / 2) - 25 + mapOffset.x }]} />
        
        {/* Simulated Blocks / Buildings Matrix */}
        <View style={[styles.mapBlock, { top: 160 + mapOffset.y, left: 40 + mapOffset.x }]}><Text style={styles.blockLabel}>Block A</Text></View>
        <View style={[styles.mapBlock, { top: 160 + mapOffset.y, left: 240 + mapOffset.x }]}><Text style={styles.blockLabel}>Commercial Hub</Text></View>
        <View style={[styles.mapBlock, { top: 540 + mapOffset.y, left: 50 + mapOffset.x }]}><Text style={styles.blockLabel}>Residential Area</Text></View>
        <View style={[styles.mapBlock, { top: 320 + mapOffset.y, left: 250 + mapOffset.x }]}><Text style={styles.blockLabel}>Park Square</Text></View>
      </View>

      {/* 🔍 FLOATING SEARCH BAR CONTAINER */}
      <View style={styles.topSearchCard}>
        <MaterialCommunityIcons name="magnify" size={22} color="#222" />
        <TextInput 
          placeholder="Search for area, street name..." 
          placeholderTextColor="#777"
          style={styles.searchInput}
          value={searchQuery}
          onChangeText={setSearchQuery}
          onSubmitEditing={handleSearchSubmit}
          returnKeyType="search"
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => { setSearchQuery(""); setMapOffset({ x: 0, y: 0 }); }}>
            <MaterialCommunityIcons name="close-circle" size={20} color="#999" />
          </TouchableOpacity>
        )}
      </View>

      
      <View style={styles.pinFixedOverlay}>
        <View style={styles.tooltipBox}>
          <Text style={styles.tooltipText}>We will deliver your order here</Text>
          <Text style={styles.tooltipSub}>Move pin to your exact location</Text>
        </View>
        <MaterialCommunityIcons name="map-marker" size={54} color="#FFCE00" style={styles.markerShadow} />
        <View style={styles.markerBaseDot} />
      </View>

      
      <TouchableOpacity 
        style={styles.currentLocBtn} 
        onPress={() => { setMapOffset({ x: 0, y: 0 }); setDetectedLandmark("Teen Talwar"); }}
      >
        <MaterialCommunityIcons name="crosshairs-gps" size={20} color="#1E8449" />
        <Text style={styles.currentLocText}>Go to current location</Text>
      </TouchableOpacity>

      {/* 💳 CONFIRM ACTION BOTTOM PANEL */}
      <View style={styles.bottomSheetTriggerContainer}>
        <TouchableOpacity 
          style={styles.confirmLocationButton} 
          activeOpacity={0.9}
          onPress={() => router.push({ 
            pathname: '/location/details', 
            params: { 
              area: searchQuery || "Clifton",
              landmark: detectedLandmark
            } 
          })}
        >
          <Text style={styles.confirmBtnText}>Confirm Location</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#E5E8E8' },
  
  // Grid Map Canvas Styles
  mapCanvas: { ...StyleSheet.absoluteFillObject, backgroundColor: '#E5E7E9', justifyContent: 'center', alignItems: 'center' },
  streetLine: { position: 'absolute', backgroundColor: '#BDC3C7', opacity: 0.8 },
  roadHorizontal: { width: '200%', height: 44, left: '-50%' },
  roadVertical: { width: 50, height: '200%', top: '-50%' },
  mapBlock: { position: 'absolute', width: 110, height: 80, backgroundColor: '#D5F5E3', borderRadius: 8, borderWidth: 1, borderColor: '#ABEBC6', justifyContent: 'center', alignItems: 'center', opacity: 0.9 },
  blockLabel: { fontSize: 11, color: '#1E8449', fontWeight: 'bold', textAlign: 'center' },
  
  // Search Bar Layout Blueprint
  topSearchCard: { position: 'absolute', top: 50, left: width * 0.05, flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF', width: width * 0.9, height: 54, borderRadius: 28, paddingHorizontal: 18, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 12, elevation: 6, zIndex: 10 },
  searchInput: { flex: 1, marginLeft: 10, fontSize: 15, color: '#000', fontWeight: '500' },
  
  // Pin Vector Overlays
  pinFixedOverlay: { position: 'absolute', top: (height / 2) - 95, left: (width / 2) - 75, width: 150, alignItems: 'center', justifyContent: 'center', zIndex: 5 },
  tooltipBox: { backgroundColor: '#FFCE00', paddingVertical: 8, paddingHorizontal: 14, borderRadius: 10, alignItems: 'center', width: 210, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 4, elevation: 3, marginBottom: 4 },
  tooltipText: { fontSize: 12, fontWeight: '800', color: '#000' },
  tooltipSub: { fontSize: 10, color: '#333', marginTop: 2 },
  markerShadow: { transform: [{ translateY: -2 }] },
  markerBaseDot: { width: 8, height: 4, backgroundColor: 'rgba(0,0,0,0.4)', borderRadius: 4, marginTop: -2 },

  // GPS Floating Action Button
  currentLocBtn: { position: 'absolute', bottom: 120, alignSelf: 'center', flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF', paddingVertical: 10, paddingHorizontal: 18, borderRadius: 20, borderWidth: 1, borderColor: '#D5D8DC', shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 5, elevation: 3 },
  currentLocText: { marginLeft: 8, color: '#1E8449', fontWeight: '700', fontSize: 13 },

  // Bottom Fixed Controls
  bottomSheetTriggerContainer: { position: 'absolute', bottom: 0, width: width, backgroundColor: '#FFF', paddingHorizontal: 20, paddingVertical: 24, borderTopLeftRadius: 20, borderTopRightRadius: 20, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10, elevation: 5 },
  confirmLocationButton: { backgroundColor: '#FFCE00', height: 54, borderRadius: 14, justifyContent: 'center', alignItems: 'center', width: '100%' },
  confirmBtnText: { color: '#000', fontSize: 16, fontWeight: '800' }
});