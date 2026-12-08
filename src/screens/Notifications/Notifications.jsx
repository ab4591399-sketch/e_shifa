import React, { useState } from 'react';
import { View } from 'react-native';
import colors from '../../theme/colors';
import { GlowCard, YellowSwitch } from '../../shared/Settings2Components';
import {
  BackArrow,
  SettingsHeader,
  SettingsScreen,
} from '../../shared/SettingsComponents';
import PushIcon from '../../../public/icons/settings2/push_notification.svg';
import VideoIcon from '../../../public/icons/settings2/videocam.svg';
import MailIcon from '../../../public/icons/settings2/mail.svg';
import BellIcon from '../../../public/icons/settings/bell.svg';
import BulbIcon from '../../../public/icons/settings2/lightbulb.svg';
import ReminderIcon from '../../../public/icons/settings2/medicine_reminder.svg';
import styles from './Notifications.styles';

// Dummy preferences until the notification settings API exists.
const CHANNELS = [
  {
    key: 'push',
    title: 'Push Notifications',
    description: 'Immediate clinic updates and call alerts',
    icon: <PushIcon />,
  },
  {
    key: 'appointments',
    title: 'Appointment Reminders',
    description: '15 min before video calls via SMS & App',
    icon: <VideoIcon />,
  },
  {
    key: 'email',
    title: 'Email Notifications',
    description: 'Get updates about appointments via email',
    icon: <MailIcon />,
  },
  {
    key: 'sms',
    title: 'SMS Notifications',
    description: 'Get appointment updates via SMS.',
    icon: <BellIcon />,
  },
  {
    key: 'tips',
    title: 'Health Tips',
    description: 'Get appointment updates via SMS.',
    icon: <BulbIcon />,
  },
  {
    key: 'medicine',
    title: 'Medicine Reminder',
    description: 'Get alerts to take your medicines on time.',
    icon: <ReminderIcon />,
  },
];

// Figma: "Notification" (253:997)
export default function Notifications({ navigation }) {
  const [enabled, setEnabled] = useState(() =>
    Object.fromEntries(CHANNELS.map(channel => [channel.key, true])),
  );

  const toggle = key => setEnabled(prev => ({ ...prev, [key]: !prev[key] }));

  return (
    <SettingsScreen
      navigation={navigation}
      backgroundColor={colors.white}
      header={
        <SettingsHeader
          title="Notifications"
          onBack={() => navigation.goBack()}
          backIcon={<BackArrow />}
          style={styles.header}
          rowStyle={styles.headerRow}
          backStyle={styles.back}
          titleStyle={styles.title}
          logoWidth={79}
          logoHeight={68}
          logoStyle={styles.logo}
        />
      }>
      <View style={styles.list}>
        {CHANNELS.map(channel => (
          <GlowCard
            key={channel.key}
            icon={channel.icon}
            title={channel.title}
            description={channel.description}
            right={
              <YellowSwitch
                value={enabled[channel.key]}
                onValueChange={() => toggle(channel.key)}
                accessibilityLabel={channel.title}
              />
            }
          />
        ))}
      </View>
    </SettingsScreen>
  );
}
