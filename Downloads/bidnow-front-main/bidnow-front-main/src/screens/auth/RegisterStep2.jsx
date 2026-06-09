import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { ROUTES } from '../../constants/routes';
import Button from '../../components/Button';
import { colors, font, spacing, radius } from '../../constants/theme';

function StepIndicator({ current }) {
  return (
    <View style={styles.stepRow}>
      {[1, 2, 3].map((step, i) => (
        <React.Fragment key={step}>
          <View style={[
            styles.stepCircle,
            current === step && styles.stepActive,
            current > step  && styles.stepDone,
          ]}>
            <Text style={styles.stepNum}>
              {current > step ? '✓' : step}
            </Text>
          </View>
          {i < 2 && <View style={styles.stepLine} />}
        </React.Fragment>
      ))}
    </View>
  );
}

function DocPhoto({ label, uri, onPress, done }) {
  return (
    <TouchableOpacity style={styles.docBox} onPress={onPress} activeOpacity={0.8}>
      {uri ? (
        <View style={styles.docImageWrapper}>
          <Image source={{ uri }} style={styles.docImage} resizeMode="cover" />
          <View style={styles.docDoneOverlay}>
            <Ionicons name="checkmark-circle" size={28} color={colors.success} />
          </View>
        </View>
      ) : (
        <View style={styles.docPlaceholder}>
          <Ionicons name="id-card-outline" size={44} color="rgba(255,255,255,0.6)" />
          <Text style={styles.docPlaceholderText}>Tocá para subir</Text>
        </View>
      )}
      <View style={styles.docLabelRow}>
        {done && <Ionicons name="checkmark-circle" size={14} color={colors.success} />}
        <Text style={[styles.docLabel, done && styles.docLabelDone]}>{label}</Text>
      </View>
    </TouchableOpacity>
  );
}

export default function RegisterStep2({ navigation, route }) {
  const insets    = useSafeAreaInsets();
  const step1Data = route.params?.step1Data ?? {};

  const [frontUri, setFrontUri]       = useState(null);
  const [backUri, setBackUri]         = useState(null);
  const [frontBase64, setFrontBase64] = useState(null);
  const [backBase64, setBackBase64]   = useState(null);

  const bothDone = !!frontUri && !!backUri;

  async function pickFromGallery(side) {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permiso requerido', 'Necesitamos acceso a tu galería para subir la foto.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
      base64: true,
    });
    if (!result.canceled) {
      const asset = result.assets[0];
      if (side === 'front') { setFrontUri(asset.uri); setFrontBase64(asset.base64 ?? null); }
      else                  { setBackUri(asset.uri);  setBackBase64(asset.base64 ?? null); }
    }
  }

  async function pickFromCamera(side) {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permiso requerido', 'Necesitamos acceso a tu cámara para sacar la foto.');
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
      base64: true,
    });
    if (!result.canceled) {
      const asset = result.assets[0];
      if (side === 'front') { setFrontUri(asset.uri); setFrontBase64(asset.base64 ?? null); }
      else                  { setBackUri(asset.uri);  setBackBase64(asset.base64 ?? null); }
    }
  }

  function handlePickImage(side) {
    Alert.alert(
      'Subir foto',
      '¿De dónde querés subir la foto?',
      [
        { text: 'Cámara',   onPress: () => pickFromCamera(side) },
        { text: 'Galería',  onPress: () => pickFromGallery(side) },
        { text: 'Cancelar', style: 'cancel' },
      ]
    );
  }

  function handleNext() {
    if (!frontUri || !backUri) {
      Alert.alert('Fotos obligatorias', 'Debés subir el frente y el dorso de tu documento para continuar.');
      return;
    }
    navigation.navigate(ROUTES.REGISTER_STEP3, {
      step1Data,
      step2Data: { frontUri, backUri, frontBase64, backBase64 },
    });
  }

  return (
    <LinearGradient
      colors={[colors.primary, colors.primaryGrad]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.gradient}
    >
      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingTop: insets.top + spacing.md }]}
        showsVerticalScrollIndicator={false}
      >
        <StepIndicator current={2} />

        <Text style={styles.title}>Foto del documento</Text>
        <Text style={styles.subtitle}>
          Subí una foto del frente y dorso de tu DNI o pasaporte. Ambas fotos son obligatorias.
        </Text>

        <View style={styles.docsRow}>
          <DocPhoto
            label="Frente"
            uri={frontUri}
            onPress={() => handlePickImage('front')}
            done={!!frontUri}
          />
          <DocPhoto
            label="Dorso"
            uri={backUri}
            onPress={() => handlePickImage('back')}
            done={!!backUri}
          />
        </View>

        {/* Barra de progreso */}
        <View style={styles.progressRow}>
          <View style={[styles.progressDot, frontUri && styles.progressDotDone]} />
          <View style={[styles.progressLine, bothDone && styles.progressLineDone]} />
          <View style={[styles.progressDot, backUri && styles.progressDotDone]} />
        </View>
        <Text style={styles.progressLabel}>
          {!frontUri && !backUri
            ? 'Subí ambas fotos para continuar'
            : !frontUri
            ? 'Falta el frente del documento'
            : !backUri
            ? 'Falta el dorso del documento'
            : '¡Listo! Podés continuar'}
        </Text>

        <View style={styles.footer}>
          <Button
            title="SIGUIENTE >"
            onPress={handleNext}
            variant="secondary"
            disabled={!bothDone}
          />
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Text style={styles.backText}>← Volver</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
  },
  stepCircle: {
    width: 36, height: 36, borderRadius: 18,
    borderWidth: 2, borderColor: colors.white,
    justifyContent: 'center', alignItems: 'center',
  },
  stepActive: { backgroundColor: colors.accent, borderColor: colors.accent },
  stepDone:   { backgroundColor: colors.accent, borderColor: colors.accent },
  stepLine:   { flex: 1, height: 2, backgroundColor: colors.white, maxWidth: 48 },
  stepNum:    { color: colors.white, fontSize: font.sizeSmall, fontWeight: font.weightBold },
  title:    { fontSize: font.sizeH1, fontWeight: font.weightBold, color: colors.white, marginBottom: spacing.xs },
  subtitle: { fontSize: font.sizeBody, color: 'rgba(255,255,255,0.75)', marginBottom: spacing.xl, lineHeight: 22 },
  docsRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  docBox: {
    flex: 1,
    alignItems: 'center',
    gap: spacing.sm,
  },
  docImageWrapper: {
    width: '100%',
    aspectRatio: 4 / 3,
    borderRadius: radius.sm,
    overflow: 'hidden',
  },
  docImage: {
    width: '100%',
    height: '100%',
  },
  docDoneOverlay: {
    position: 'absolute',
    top: spacing.xs,
    right: spacing.xs,
    backgroundColor: 'rgba(0,0,0,0.35)',
    borderRadius: 14,
  },
  docPlaceholder: {
    width: '100%',
    aspectRatio: 4 / 3,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.4)',
    borderStyle: 'dashed',
    borderRadius: radius.sm,
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  docPlaceholderText: {
    color: 'rgba(255,255,255,0.65)',
    fontSize: font.sizeSmall,
  },
  docLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  docLabel:     { color: 'rgba(255,255,255,0.8)', fontSize: font.sizeSmall, textAlign: 'center' },
  docLabelDone: { color: colors.success },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
    paddingHorizontal: spacing.xl,
  },
  progressDot:      { width: 10, height: 10, borderRadius: 5, backgroundColor: 'rgba(255,255,255,0.3)' },
  progressDotDone:  { backgroundColor: colors.success },
  progressLine:     { flex: 1, height: 2, backgroundColor: 'rgba(255,255,255,0.3)', marginHorizontal: spacing.xs },
  progressLineDone: { backgroundColor: colors.success },
  progressLabel: {
    textAlign: 'center',
    color: 'rgba(255,255,255,0.7)',
    fontSize: font.sizeSmall,
    marginBottom: spacing.xl,
  },
  footer:  { gap: spacing.md },
  backBtn: { alignItems: 'center', paddingVertical: spacing.xs },
  backText:{ color: colors.white, fontSize: font.sizeSmall, opacity: 0.6 },
});