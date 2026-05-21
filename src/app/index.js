import React, { useEffect, useRef } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  Animated, 
  Dimensions, 
  ImageBackground,
  StatusBar,
  Image
} from 'react-native';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

export default function OnboardingScreen() {
  const router = useRouter();
  
  // Animation values
  const slideAnim = useRef(new Animated.Value(-width)).current; 
  const fadeAnim = useRef(new Animated.Value(0)).current;      
  const scaleAnim = useRef(new Animated.Value(0.3)).current;   
  useEffect(() => {
    
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 1100,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 5,
        useNativeDriver: true,
      })
    ]).start();


    const timer = setTimeout(() => {
      router.replace('/(auth)/register');
    }, 3500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFCE00" translucent={false} />
      
      <ImageBackground 
        source={{ uri: 'https://www.transparenttextures.com/patterns/food.png' }} 
        style={styles.background}
        imageStyle={{ opacity: 0.08, tintColor: '#000000' }} 
      >
        <View style={styles.content}>
          
          
          <Animated.View style={[
            styles.iconContainer, 
            { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }
          ]}>
            <Image 
              source={{ uri: 'https://cdn-icons-png.flaticon.com/512/3724/3724788.png' }} // Premium 3D-style color cart filled with grocery items
              style={styles.groceryIcon}
              resizeMode="contain"
            />
          </Animated.View>

          
          <Animated.View style={{ transform: [{ translateX: slideAnim }] }}>
            <Text style={styles.appName}>
              Gro<Text style={styles.boldText}>shop</Text>
            </Text>
          </Animated.View>

        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFCE00', 
  },
  background: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
  },
  iconContainer: {
    marginBottom: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  groceryIcon: {
    width: 150, // Perfectly sized for onboarding
    height: 150,
  },
  appName: {
    fontSize: 52,
    color: '#000000',
    letterSpacing: -0.5,
    fontStyle: 'italic', // Slanted premium look
  },
  boldText: {
    fontWeight: '900', 
  },
});