import React from 'react';
import { Alert, Share, View } from 'react-native';
import {
  BackArrow,
  NavyList,
  SettingsHeader,
  SettingsScreen,
} from '../../shared/SettingsComponents';
import ReportIcon from '../../../public/icons/settings2/report_problem.svg';
import StarIcon from '../../../public/icons/settings2/star_outline.svg';
import ShareIcon from '../../../public/icons/settings2/share.svg';
import InfoIcon from '../../../public/icons/settings2/info_outline.svg';
import styles from './HelpSupport.styles';

const SHARE_MESSAGE =
  'Consult verified doctors online with eShifa Virtual Clinic: https://live.eshifa.com';

function Tile({ children }) {
  return <View style={styles.tile}>{children}</View>;
}

// Figma: "Help & Support" (253:1195)
export default function HelpSupport({ navigation }) {
  const shareApp = async () => {
    try {
      await Share.share({ message: SHARE_MESSAGE });
    } catch (error) {
      Alert.alert('Share the App', 'Sharing is not available right now.');
    }
  };

  const items = [
    {
      key: 'report',
      label: 'Report a Problem',
      icon: (
        <Tile>
          <ReportIcon />
        </Tile>
      ),
      testID: 'help-report-problem',
      onPress: () => navigation.navigate('reportProblem'),
    },
    {
      key: 'rate',
      label: 'Rate the App',
      icon: (
        <Tile>
          <StarIcon />
        </Tile>
      ),
      testID: 'help-rate-app',
      onPress: () => navigation.navigate('rateApp'),
    },
    {
      key: 'share',
      label: 'Share the App',
      icon: (
        <Tile>
          <ShareIcon />
        </Tile>
      ),
      testID: 'help-share-app',
      onPress: shareApp,
    },
    {
      key: 'info',
      label: 'App info',
      icon: (
        <Tile>
          <InfoIcon />
        </Tile>
      ),
      testID: 'help-app-info',
      onPress: () => navigation.navigate('appInfo'),
    },
  ];

  return (
    <SettingsScreen
      navigation={navigation}
      header={
        <SettingsHeader
          title="Help & Support"
          onBack={() => navigation.goBack()}
          backIcon={<BackArrow />}
          style={styles.header}
          rowStyle={styles.headerRow}
          logoWidth={61}
          logoHeight={52}
          logoStyle={styles.logo}
        />
      }>
      <NavyList
        items={items}
        style={styles.list}
        rowStyle={styles.row}
        labelStyle={styles.label}
      />
    </SettingsScreen>
  );
}
