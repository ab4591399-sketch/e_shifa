import React from 'react';
import DoctorProfile from '../DoctorProfile/DoctorProfile';

// Figma: the Account tab shows the same "My Profile" frame as doctorProfile,
// so this route reuses DoctorProfile with the Account tab active.
export default function DoctorAccount({ navigation, params = {} }) {
  return (
    <DoctorProfile
      navigation={navigation}
      params={{ ...params, activeTab: 'account' }}
    />
  );
}
