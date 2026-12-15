import React, { useEffect, useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import FormInput from '../../components/FormInput/FormInput';
import Icon from '../../components/Icon/Icon';
import PrimaryButton from '../../components/PrimaryButton/PrimaryButton';
import StaggerItem from '../../components/StaggerItem/StaggerItem';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { useKeyboardHeight } from '../../hooks/useKeyboardHeight';
import {
  getActiveBaseUrl,
  resetServerBaseUrl,
  saveServerBaseUrl,
} from '../../services/httpService';
import { COLORS } from '../../theme';
import { RootStackParamList } from '../../types';
import styles from './style';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export default function LoginScreen({ navigation }: Props) {
  const { signIn } = useAuth();
  const { showToast } = useToast();
  const keyboardHeight = useKeyboardHeight();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState<{
    email?: string;
    password?: string;
  }>({});

  const [serverModalVisible, setServerModalVisible] = useState(false);
  const [serverInput, setServerInput] = useState('');
  const [activeServerUrl, setActiveServerUrl] = useState('');

  useEffect(() => {
    getActiveBaseUrl().then(url => {
      setActiveServerUrl(url);
      setServerInput(url.replace(/\/api$/i, ''));
    });
  }, []);

  const handleSaveServer = async () => {
    const saved = await saveServerBaseUrl(serverInput);
    setActiveServerUrl(saved);
    setServerInput(saved.replace(/\/api$/i, ''));
    setServerModalVisible(false);
    setErrorMessage('');
    showToast(`Server set to ${saved.replace(/\/api$/i, '')}`, 'info');
  };

  const handleResetServer = async () => {
    const def = await resetServerBaseUrl();
    setActiveServerUrl(def);
    setServerInput(def.replace(/\/api$/i, ''));
    setServerModalVisible(false);
    showToast('Server reset to default', 'info');
  };

  const validate = () => {
    const next: { email?: string; password?: string } = {};
    if (!email.trim()) {
      next.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (!password) {
      next.password = 'Password is required.';
    } else if (password.length < 6) {
      next.password = 'Password must be at least 6 characters.';
    }
    setFieldErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleLogin = async () => {
    setErrorMessage('');
    if (!validate()) {
      return;
    }

    setSubmitting(true);
    try {
      await signIn(email.trim(), password);
      showToast('Signed in successfully', 'success');
      navigation.replace('MainTabs');
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to sign in.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.canvas} />
      <KeyboardAvoidingView
        style={{
          flex: 1,
          paddingBottom: Platform.OS === 'android' ? keyboardHeight : 0,
        }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={[
            styles.scrollContent,
            keyboardHeight > 0 && { paddingBottom: 32 },
          ]}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          showsVerticalScrollIndicator={false}>
          <StaggerItem index={0} baseDelay={60} delayStep={70}>
            <View style={styles.brandRow}>
              <View style={styles.logoBox}>
                <Image
                  source={require('../../assets/images/logo.png')}
                  style={styles.logoImg}
                  resizeMode="cover"
                />
              </View>
              <View>
                <Text style={styles.brandTitle}>Task Management</Text>
                <Text style={styles.brandSub}>Supervisor Portal</Text>
              </View>
            </View>
          </StaggerItem>

          <StaggerItem index={1} baseDelay={60} delayStep={70}>
            <Text style={styles.heading}>Sign in</Text>
            <Text style={styles.subheading}>
              Sign in with your supervisor account to manage tasks and team
              allocations.
            </Text>
          </StaggerItem>

          <StaggerItem index={2} baseDelay={60} delayStep={70}>
            <View style={styles.formCard}>
              {errorMessage ? (
                <View style={styles.errorBanner}>
                  <View style={{ marginTop: 1 }}>
                    <Icon name="alert" size={17} color={COLORS.danger} />
                  </View>
                  <Text style={styles.errorBannerText}>{errorMessage}</Text>
                </View>
              ) : null}

              <FormInput
                label="Work Email"
                required
                value={email}
                onChangeText={val => {
                  setEmail(val);
                  if (fieldErrors.email) {
                    setFieldErrors(prev => ({ ...prev, email: undefined }));
                  }
                }}
                placeholder="supervisor@company.com"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="next"
                error={fieldErrors.email}
              />

              <FormInput
                label="Password"
                required
                value={password}
                onChangeText={val => {
                  setPassword(val);
                  if (fieldErrors.password) {
                    setFieldErrors(prev => ({ ...prev, password: undefined }));
                  }
                }}
                placeholder="Enter your password"
                secureTextEntry={!showPassword}
                rightIcon={showPassword ? 'eyeOff' : 'eye'}
                onRightPress={() => setShowPassword(prev => !prev)}
                returnKeyType="done"
                onSubmitEditing={handleLogin}
                error={fieldErrors.password}
              />

              <View style={styles.submitWrap}>
                <PrimaryButton
                  title="Sign In"
                  loadingTitle="Signing in..."
                  loading={submitting}
                  onPress={handleLogin}
                />
              </View>
            </View>
          </StaggerItem>

          <Pressable
            onPress={() => setServerModalVisible(true)}
            style={({ pressed }) => [
              styles.serverTrigger,
              pressed && { opacity: 0.65 },
            ]}>
            <Icon name="building" size={13} color={COLORS.muted} />
            <Text style={styles.serverTriggerText} numberOfLines={1}>
              Server: {activeServerUrl.replace(/^https?:\/\/|\/api$/gi, '')}
            </Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>

      <Modal
        visible={serverModalVisible}
        transparent
        animationType="fade"
        statusBarTranslucent
        onRequestClose={() => setServerModalVisible(false)}>
        <Pressable
          style={[
            styles.modalBackdrop,
            { paddingBottom: keyboardHeight },
          ]}
          onPress={() => setServerModalVisible(false)}>
          <Pressable style={styles.modalCard}>
            <Text style={styles.modalTitle}>Server Address</Text>
            <Text style={styles.modalSub}>
              Enter your local server IP and port (e.g. 192.168.1.10:8000) to
              connect from a physical device on the same Wi-Fi.
            </Text>

            <FormInput
              label="Server IP / URL"
              value={serverInput}
              onChangeText={setServerInput}
              placeholder="192.168.1.10:8000"
              autoCapitalize="none"
              autoCorrect={false}
              keyboardType="url"
            />

            <View style={styles.modalActions}>
              <PrimaryButton
                title="Cancel"
                variant="secondary"
                compact
                onPress={() => setServerModalVisible(false)}
                style={{ flex: 1 }}
              />
              <PrimaryButton
                title="Save"
                compact
                onPress={handleSaveServer}
                style={{ flex: 1 }}
              />
            </View>

            <Pressable
              onPress={handleResetServer}
              style={styles.modalResetBtn}>
              <Text style={styles.modalResetText}>Reset to Default</Text>
            </Pressable>
          </Pressable>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}
