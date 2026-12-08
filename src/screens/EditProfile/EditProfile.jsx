import React, { useState } from 'react';
import { Alert, Pressable, Text, TextInput, View } from 'react-native';
import colors from '../../theme/colors';
import { s } from '../../theme/scale';
import { PillButton } from '../../shared/AuthComponents';
import {
  AccountGrey,
  ArrowShortWhite,
  EmailGrey,
  PickerChevron,
} from '../../shared/icons';
import { digitsOnly } from '../../shared/validation';
import { SettingsHeader, SettingsScreen } from '../../shared/SettingsComponents';
import BackArrowNavy from '../../../public/icons/settings/back_arrow_navy.svg';
import PersonBlack from '../../../public/icons/settings/person_black.svg';
import CameraIcon from '../../../public/icons/settings/camera.svg';
import LockBlack from '../../../public/icons/settings/lock_black.svg';
import HelpCircle from '../../../public/icons/settings/help_circle.svg';
import TrashRed from '../../../public/icons/settings/trash_red.svg';
import ChevronRightNavy from '../../../public/icons/settings/chevron_right_navy.svg';
import styles from './EditProfile.styles';

// Dummy account (replace with the signed-in user).
const USER = { name: '', phone: '', email: 'JackHenry123@gmail.com' };

function Label({ children, style }) {
  return <Text style={[styles.label, style]}>{children}</Text>;
}

function ActionRow({ icon, label, onPress, danger, testID }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      testID={testID}
      onPress={onPress}
      style={({ pressed }) => [
        styles.action,
        danger && styles.actionDanger,
        pressed && styles.pressed,
      ]}>
      <View style={styles.actionIcon}>{icon}</View>
      <Text style={[styles.actionText, danger && styles.actionTextDanger]}>
        {label}
      </Text>
      {danger ? null : <ChevronRightNavy width={s(9)} height={s(15)} />}
    </Pressable>
  );
}

// Figma: "Sidebar > Setting > Edit Profile"
export default function EditProfile({ navigation, params = {} }) {
  const user = { ...USER, ...params.user };
  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone);

  const save = () => {
    if (!name.trim()) {
      Alert.alert('Full name', 'Please enter your full name.');
      return;
    }
    if (digitsOnly(phone).length < 10) {
      Alert.alert('Mobile number', 'Please enter a valid mobile number.');
      return;
    }
    Alert.alert('Profile updated', 'Your changes have been saved.', [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  const deleteAccount = () =>
    Alert.alert(
      'Delete account',
      'This permanently removes your eShifa account and records.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => navigation.logout() },
      ],
    );

  return (
    <SettingsScreen
      navigation={navigation}
      tabBar={false}
      header={
        <SettingsHeader
          title="Edit Profile"
          onBack={() => navigation.goBack()}
          backIcon={<BackArrowNavy width={16} height={17} />}
          style={styles.header}
          rowStyle={styles.headerRow}
          backStyle={styles.back}
          titleStyle={styles.title}
          logoStyle={styles.logo}
        />
      }>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Change profile photo"
        onPress={() =>
          Alert.alert('Profile photo', 'Photo upload will be available soon.')
        }
        style={styles.avatar}>
        <View style={styles.avatarPerson}>
          <PersonBlack />
        </View>
        <View style={styles.camera}>
          <CameraIcon />
        </View>
      </Pressable>

      <Label style={styles.nameLabel}>Full Name*</Label>
      <View style={[styles.box, styles.nameBox]}>
        <View style={styles.nameIcon}>
          <AccountGrey />
        </View>
        <TextInput
          accessibilityLabel="Full Name"
          style={styles.input}
          placeholder="Jack Henry"
          placeholderTextColor={colors.grey}
          autoCapitalize="words"
          value={name}
          onChangeText={setName}
        />
      </View>

      <Label style={styles.mobileLabel}>Mobile Number*</Label>
      <View style={styles.mobileRow}>
        <View style={styles.countryBox}>
          <Text style={styles.countryText}>🇵🇰 +92</Text>
          <View style={styles.countryChevron}>
            <PickerChevron />
          </View>
        </View>
        <View style={styles.mobileBox}>
          <TextInput
            accessibilityLabel="Mobile Number"
            style={styles.mobileInput}
            placeholder="xxxxxxxxxx"
            placeholderTextColor={colors.grey}
            keyboardType="phone-pad"
            maxLength={11}
            value={phone}
            onChangeText={setPhone}
          />
        </View>
      </View>

      <Label style={styles.emailLabel}>Email Address*</Label>
      <View style={[styles.box, styles.emailBox]}>
        <View style={styles.emailIcon}>
          <EmailGrey />
        </View>
        <TextInput
          accessibilityLabel="Email Address"
          style={[styles.input, styles.emailInput]}
          value={user.email}
          editable={false}
        />
      </View>
      <Text style={styles.helper}>
        Email can’t be changed here - contact support if you need to update it.
      </Text>

      <PillButton
        title="Save Changes"
        testID="edit-profile-save"
        onPress={save}
        style={styles.save}
        rightIcon={<ArrowShortWhite />}
      />

      <View style={styles.actions}>
        <ActionRow
          icon={<LockBlack />}
          label="Change Password"
          testID="edit-profile-change-password"
          onPress={() => navigation.navigate('changePassword')}
        />
        <ActionRow
          icon={<HelpCircle />}
          label="Forgot Password"
          testID="edit-profile-forgot-password"
          onPress={() => navigation.navigate('forgotPassword')}
        />
        <ActionRow
          icon={<TrashRed />}
          label="Delete Account"
          testID="edit-profile-delete"
          danger
          onPress={deleteAccount}
        />
      </View>
    </SettingsScreen>
  );
}
