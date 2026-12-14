import React, { useEffect, useState } from 'react';
import { ScrollView, StatusBar, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CommonActions, useNavigation } from '@react-navigation/native';
import ConfirmDialog from '../../components/ConfirmDialog/ConfirmDialog';
import Icon from '../../components/Icon/Icon';
import PrimaryButton from '../../components/PrimaryButton/PrimaryButton';
import StaggerItem from '../../components/StaggerItem/StaggerItem';
import { useAuth } from '../../context/AuthContext';
import { useTasks } from '../../context/TaskContext';
import { useToast } from '../../context/ToastContext';
import { COLORS } from '../../theme';
import { getInitials } from '../../utils/format';
import styles from './style';

export default function ProfileScreen() {
  const navigation = useNavigation();
  const { session, signOut } = useAuth();
  const { summary, employees, ensureEmployees } = useTasks();
  const { showToast } = useToast();

  const [confirmSignOut, setConfirmSignOut] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    ensureEmployees();
  }, [ensureEmployees]);

  const user = session?.user;
  const primaryRole = user?.roles?.[0] || 'Supervisor';

  const handleSignOut = async () => {
    setSigningOut(true);
    try {
      await signOut();
      setConfirmSignOut(false);
      showToast('Signed out', 'info');
      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        }),
      );
    } finally {
      setSigningOut(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.canvas} />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile</Text>
        <Text style={styles.headerSub}>Supervisor account & summary</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <StaggerItem index={0} replayOnFocus baseDelay={30} delayStep={65}>
          <View style={styles.identityCard}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {getInitials(user?.name || 'Supervisor')}
              </Text>
            </View>
            <View style={styles.identityMeta}>
              <Text style={styles.name} numberOfLines={1}>
                {user?.name || 'Supervisor'}
              </Text>
              <Text style={styles.roleText} numberOfLines={1}>
                {primaryRole}
              </Text>
              <Text style={styles.email} numberOfLines={1}>
                {user?.email || '—'}
              </Text>
            </View>
          </View>
        </StaggerItem>

        <StaggerItem index={1} replayOnFocus baseDelay={30} delayStep={65}>
          <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statLabel} numberOfLines={1}>
              Tasks
            </Text>
            <Text
              style={[styles.statValue, { fontVariant: ['tabular-nums'] }]}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.75}>
              {summary.totalTasks}
            </Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel} numberOfLines={1}>
              Team Jobs
            </Text>
            <Text
              style={[styles.statValue, { fontVariant: ['tabular-nums'] }]}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.75}>
              {summary.teamTasks}
            </Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel} numberOfLines={1}>
              Completed
            </Text>
            <Text
              style={[
                styles.statValue,
                { color: COLORS.brand, fontVariant: ['tabular-nums'] },
              ]}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.75}>
              {summary.completedTasks}
            </Text>
          </View>
          </View>
        </StaggerItem>

        <StaggerItem index={2} replayOnFocus baseDelay={30} delayStep={65}>
          <Text style={styles.sectionHeading}>Organization</Text>
          <View style={[styles.card, { marginTop: 10 }]}>
            <View style={styles.infoRow}>
              <View style={styles.infoLeft}>
                <Icon name="building" size={16} color={COLORS.muted} />
                <Text style={styles.infoLabel}>Company</Text>
              </View>
              <Text style={styles.infoValue} numberOfLines={2}>
                {user?.companyName || '—'}
              </Text>
            </View>

            <View style={styles.infoRow}>
              <View style={styles.infoLeft}>
                <Icon name="layers" size={16} color={COLORS.muted} />
                <Text style={styles.infoLabel}>Branch</Text>
              </View>
              <Text style={styles.infoValue} numberOfLines={2}>
                {user?.branchName || '—'}
              </Text>
            </View>

            <View style={[styles.infoRow, styles.infoRowLast]}>
              <View style={styles.infoLeft}>
                <Icon name="users" size={16} color={COLORS.muted} />
                <Text style={styles.infoLabel}>Employees</Text>
              </View>
              <Text
                style={[styles.infoValue, { fontVariant: ['tabular-nums'] }]}>
                {employees.length}
              </Text>
            </View>
          </View>
        </StaggerItem>

        <StaggerItem index={3} replayOnFocus baseDelay={30} delayStep={65}>
          <View style={styles.signOutWrap}>
            <PrimaryButton
              title="Sign Out"
              variant="dangerSoft"
              icon="logout"
              onPress={() => setConfirmSignOut(true)}
            />
          </View>
        </StaggerItem>

        <Text style={styles.versionText}>Task Management · v1.0.0</Text>
      </ScrollView>

      <ConfirmDialog
        visible={confirmSignOut}
        title="Sign out?"
        message="You will need to sign in again to access your tasks."
        confirmLabel="Sign Out"
        destructive
        icon="logout"
        loading={signingOut}
        onConfirm={handleSignOut}
        onCancel={() => setConfirmSignOut(false)}
      />
    </SafeAreaView>
  );
}
