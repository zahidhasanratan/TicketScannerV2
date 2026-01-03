import React, {useEffect, useRef} from 'react';
import {
  View,
  Image,
  Text,
  StyleSheet,
  ActivityIndicator,
  Animated,
  Dimensions,
  StatusBar,
  Easing,
} from 'react-native';
import {LinearGradient} from 'expo-linear-gradient';
import {Ionicons} from '@expo/vector-icons';

const {width, height} = Dimensions.get('window');

const SplashScreen = () => {
  // Start with visible values for immediate display
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const logoFadeAnim = useRef(new Animated.Value(1)).current;
  const textFadeAnim = useRef(new Animated.Value(1)).current;
  const slideUpAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const circle1Anim = useRef(new Animated.Value(0)).current;
  const circle2Anim = useRef(new Animated.Value(0)).current;
  const circle3Anim = useRef(new Animated.Value(0)).current;
  const particlesAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Start animations immediately - content is already visible
    // Pulse animation for scale effect
    Animated.spring(scaleAnim, {
      toValue: 1.05,
      tension: 40,
      friction: 7,
      useNativeDriver: true,
    }).start(() => {
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 40,
        friction: 7,
        useNativeDriver: true,
      }).start();
    });

    // Continuous rotation
    Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 3000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ).start();

    // Subtle animations since content is already visible
    Animated.sequence([
      Animated.timing(logoFadeAnim, {
        toValue: 0.8,
        duration: 1000,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(logoFadeAnim, {
        toValue: 1,
        duration: 1000,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }),
    ]).start();

    // Pulsing animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.2,
          duration: 1000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    ).start();

    // Floating circles animation
    Animated.loop(
      Animated.parallel([
        Animated.sequence([
          Animated.timing(circle1Anim, {
            toValue: 1,
            duration: 4000,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(circle1Anim, {
            toValue: 0,
            duration: 4000,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ]),
        Animated.sequence([
          Animated.delay(1000),
          Animated.timing(circle2Anim, {
            toValue: 1,
            duration: 4000,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(circle2Anim, {
            toValue: 0,
            duration: 4000,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ]),
        Animated.sequence([
          Animated.delay(2000),
          Animated.timing(circle3Anim, {
            toValue: 1,
            duration: 4000,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(circle3Anim, {
            toValue: 0,
            duration: 4000,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ]),
      ]),
    ).start();

    // Particles animation
    Animated.loop(
      Animated.timing(particlesAnim, {
        toValue: 1,
        duration: 2000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ).start();
  }, []);

  const rotate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const circle1Y = circle1Anim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -30],
  });

  const circle2Y = circle2Anim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -40],
  });

  const circle3Y = circle3Anim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -35],
  });

  const particlesRotation = particlesAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  // Animated particles
  const renderParticles = () => {
    const particles = [];
    for (let i = 0; i < 8; i++) {
      const angle = (i * 360) / 8;
      const radius = 100;
      const x = Math.cos((angle * Math.PI) / 180) * radius;
      const y = Math.sin((angle * Math.PI) / 180) * radius;

      particles.push(
        <Animated.View
          key={i}
          style={[
            styles.particle,
            {
              transform: [
                {translateX: x},
                {translateY: y},
                {rotate: particlesRotation},
              ],
            },
          ]}>
          <View style={styles.particleDot} />
        </Animated.View>,
      );
    }
    return particles;
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <LinearGradient
        colors={['#667eea', '#764ba2', '#f093fb', '#4facfe']}
        style={styles.gradient}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 1}}>
        {/* Animated background circles */}
        <Animated.View
          style={[
            styles.circle,
            styles.circle1,
            {
              opacity: fadeAnim,
              transform: [
                {scale: scaleAnim},
                {translateY: circle1Y},
              ],
            },
          ]}
        />
        <Animated.View
          style={[
            styles.circle,
            styles.circle2,
            {
              opacity: fadeAnim,
              transform: [
                {scale: scaleAnim},
                {translateY: circle2Y},
              ],
            },
          ]}
        />
        <Animated.View
          style={[
            styles.circle,
            styles.circle3,
            {
              opacity: fadeAnim,
              transform: [
                {scale: scaleAnim},
                {translateY: circle3Y},
              ],
            },
          ]}
        />

        <View style={styles.content}>
          {/* Rotating icon with particles */}
          <View style={styles.iconWrapper}>
            <Animated.View
              style={[
                styles.iconContainer,
                {
                  transform: [
                    {rotate},
                    {scale: pulseAnim},
                  ],
                  opacity: fadeAnim,
                },
              ]}>
              <LinearGradient
                colors={['rgba(255,255,255,0.4)', 'rgba(255,255,255,0.15)']}
                style={styles.iconGradient}>
                <Ionicons name="qr-code" size={60} color="#ffffff" />
              </LinearGradient>
              {/* Particles around icon */}
              <View style={styles.particlesContainer}>
                {renderParticles()}
              </View>
            </Animated.View>
          </View>

          {/* Scanner GIF with enhanced animations */}
          <Animated.View
            style={[
              styles.imageContainer,
              {
                opacity: logoFadeAnim,
                transform: [
                  {scale: scaleAnim},
                ],
              },
            ]}>
            <View style={styles.imageWrapper}>
              <Image
                source={require('../../assets/scanner.gif')}
                style={styles.splashImage}
                resizeMode="contain"
                onError={error => {
                  console.log('Error loading splash image:', error);
                }}
                onLoad={() => {
                  console.log('Splash image loaded successfully');
                }}
              />
              {/* Glow effect */}
              <Animated.View
                style={[
                  styles.glowEffect,
                  {
                    opacity: pulseAnim.interpolate({
                      inputRange: [1, 1.2],
                      outputRange: [0.3, 0.6],
                    }),
                    transform: [{scale: pulseAnim}],
                  },
                ]}
              />
            </View>
          </Animated.View>

          {/* App Name with slide up animation */}
          <Animated.View
            style={[
              styles.textContainer,
              {
                opacity: textFadeAnim,
                transform: [{translateY: slideUpAnim}],
              },
            ]}>
            <View style={styles.titleContainer}>
              <Text style={styles.title}>ESCANNER</Text>
              <Animated.View
                style={[
                  styles.titleUnderline,
                  {
                    transform: [{scaleX: scaleAnim}],
                  },
                ]}
              />
            </View>
            <Text style={styles.subtitle}>Professional Ticket Scanner</Text>
            <Text style={styles.tagline}>Scan. Verify. Track.</Text>
          </Animated.View>

          {/* Enhanced loading indicator */}
          <Animated.View
            style={[
              styles.loaderContainer,
              {
                opacity: textFadeAnim,
                transform: [{translateY: slideUpAnim}],
              },
            ]}>
            <ActivityIndicator size="small" color="#ffffff" />
            <Animated.Text
              style={[
                styles.loadingText,
                {
                  opacity: pulseAnim.interpolate({
                    inputRange: [1, 1.2],
                    outputRange: [0.7, 1],
                  }),
                },
              ]}>
              Loading...
            </Animated.Text>
          </Animated.View>
        </View>

        {/* Enhanced bottom decoration */}
        <Animated.View
          style={[
            styles.bottomDecoration,
            {
              opacity: fadeAnim,
            },
          ]}>
          <Animated.View
            style={[
              styles.decorationLine,
              {
                transform: [{scaleX: scaleAnim}],
              },
            ]}
          />
          <Animated.View
            style={[
              styles.decorationLine,
              styles.decorationLine2,
              {
                transform: [{scaleX: scaleAnim}],
                opacity: fadeAnim,
              },
            ]}
          />
          <Animated.View
            style={[
              styles.decorationLine,
              styles.decorationLine3,
              {
                transform: [{scaleX: scaleAnim}],
                opacity: fadeAnim,
              },
            ]}
          />
        </Animated.View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  circle: {
    position: 'absolute',
    borderRadius: 500,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  circle1: {
    width: width * 1.5,
    height: width * 1.5,
    top: -width * 0.5,
    right: -width * 0.3,
  },
  circle2: {
    width: width * 1.2,
    height: width * 1.2,
    bottom: -width * 0.4,
    left: -width * 0.2,
  },
  circle3: {
    width: width * 0.8,
    height: width * 0.8,
    top: height * 0.3,
    left: -width * 0.2,
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  iconWrapper: {
    position: 'relative',
    marginBottom: 20,
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconGradient: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  particlesContainer: {
    position: 'absolute',
    width: 120,
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
  },
  particle: {
    position: 'absolute',
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  particleDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
  },
  imageContainer: {
    width: width * 0.5,
    height: width * 0.5,
    marginBottom: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageWrapper: {
    width: '100%',
    height: '100%',
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  splashImage: {
    width: '100%',
    height: '100%',
    zIndex: 2,
  },
  glowEffect: {
    position: 'absolute',
    width: '120%',
    height: '120%',
    borderRadius: width * 0.3,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    zIndex: 1,
  },
  textContainer: {
    alignItems: 'center',
    marginTop: 20,
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#ffffff',
    letterSpacing: 4,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: {width: 0, height: 2},
    textShadowRadius: 4,
  },
  titleUnderline: {
    width: 80,
    height: 4,
    backgroundColor: '#ffffff',
    borderRadius: 2,
    marginTop: 8,
    opacity: 0.8,
    transformOrigin: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: 'rgba(255, 255, 255, 0.95)',
    fontWeight: '600',
    marginBottom: 8,
    letterSpacing: 1,
  },
  tagline: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '300',
    letterSpacing: 2,
    marginTop: 4,
  },
  loaderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  loadingText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 10,
    letterSpacing: 1,
  },
  bottomDecoration: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 30,
  },
  decorationLine: {
    width: 60,
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
    borderRadius: 2,
    marginVertical: 4,
  },
  decorationLine2: {
    width: 40,
    opacity: 0.6,
  },
  decorationLine3: {
    width: 20,
    opacity: 0.4,
  },
});

export default SplashScreen;
