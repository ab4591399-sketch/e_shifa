import React, { useState } from 'react';
import { Alert, Pressable, Text, TextInput, View } from 'react-native';
import colors from '../../theme/colors';
import { PillButton, ScreenContainer } from '../../shared/AuthComponents';
import DoctorHeader from '../../shared/DoctorHeader';
import {
  ArrowRightWhite,
  ChevronDownNavy,
  ChevronLeftSmall,
  CloudDone,
  DocumentNavy,
  LicenseBadge,
  Payments,
  SchoolNavy,
  ShieldWhite,
  StethoscopeNavy,
  Trending,
  VerifiedSmall,
} from '../../shared/icons';
import { digitsOnly } from '../../shared/validation';
import { CalendarSheet, OptionSheet } from '../../shared/Pickers';
import styles, { licenseGradient } from './DoctorLicenseVerification.styles';

const SPECIALTIES = [
  'Cardiologist / General Physician',
  'Dermatologist',
  'Pediatrician',
  'Gynecologist',
  'Psychiatrist',
  'ENT Specialist',
  'Orthopedic Surgeon',
  'Neurologist',
  'Dentist',
  'Gastroenterologist',
];

const PMDC_PATTERN = /^PMDC-\d{4,8}-[A-Z]$/i;

function Label({ icon, children, style }) {
  return (
    <View style={[styles.labelRow, style]}>
      {icon}
      <Text style={styles.label}>{children}</Text>
    </View>
  );
}

// Figma: "License Verification" (doctor registration step 2)
export default function DoctorLicenseVerification({ onBack, onContinue }) {
  const [specialty, setSpecialty] = useState(SPECIALTIES[0]);
  const [qualifications, setQualifications] = useState('');
  const [license, setLicense] = useState('');
  const [cnicUploaded, setCnicUploaded] = useState(false);
  const [practiceStart, setPracticeStart] = useState(null);
  const [picker, setPicker] = useState(null); // 'specialty' | 'experience'
  const [fee, setFee] = useState('');

  const licenseValid = PMDC_PATTERN.test(license.trim());

  const chooseSpecialty = () => setPicker('specialty');

  const submit = () => {
    const problems = [];
    if (!qualifications.trim()) problems.push('your qualifications');
    if (!licenseValid) problems.push('a valid PMDC license number (e.g. PMDC-184920-P)');
    if (!cnicUploaded) problems.push('your CNIC document');
    if (!digitsOnly(fee)) problems.push('your tele-visit fee');
    if (problems.length) {
      Alert.alert('Missing information', `Please add ${problems.join(', ')}.`);
      return;
    }
    onContinue();
  };

  return (
    <ScreenContainer
      gradient={licenseGradient}
      headerStyle={styles.fixedHeader}
      header={<DoctorHeader title="License Verification" onBack={onBack} bar />}>

      <View style={styles.heading}>
        <Text style={styles.title}>Medical Credentials</Text>
        <Text style={styles.description}>
          Verify your license to practice teleconsultation and clinic visits.
        </Text>
      </View>

      <View style={styles.banner}>
        <View style={styles.bannerIcon}>
          <ShieldWhite />
        </View>
        <View style={styles.bannerCopy}>
          <Text style={styles.bannerTitle}>PMDC Verified Network</Text>
          <Text style={styles.bannerText}>
            Official eShifa tele-practitioner accredited validation
          </Text>
        </View>
      </View>

      <View style={styles.specialty}>
        <Label icon={<StethoscopeNavy />}>Primary Medical Specialty</Label>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Primary Medical Specialty"
          onPress={chooseSpecialty}
          style={[styles.inputCard, styles.dropdown]}>
          <Text style={styles.value}>{specialty}</Text>
          <ChevronDownNavy />
        </Pressable>
      </View>

      <View style={styles.qualifications}>
        <Label icon={<SchoolNavy />}>Qualifications / Degrees</Label>
        <View style={[styles.inputCard, styles.strongShadow]}>
          <TextInput
            accessibilityLabel="Qualifications"
            style={styles.input}
            placeholder="MBBS, FCPS (Cardiology), MRCP"
            placeholderTextColor={colors.greyLight}
            value={qualifications}
            onChangeText={setQualifications}
          />
        </View>
      </View>

      <View style={styles.qualifications}>
        <View style={styles.licenseLabelRow}>
          <Label icon={<LicenseBadge />}>PMDC / Medical License Number</Label>
          {licenseValid ? (
            <View style={styles.validBadge}>
              <VerifiedSmall />
              <Text style={styles.smallLabel}>Format Valid</Text>
            </View>
          ) : null}
        </View>
        <View style={styles.inputCard}>
          <TextInput
            accessibilityLabel="PMDC License Number"
            style={[styles.input, styles.licenseInput]}
            placeholder="PMDC-184920-P"
            placeholderTextColor={colors.greyLight}
            autoCapitalize="characters"
            value={license}
            onChangeText={setLicense}
          />
        </View>
      </View>

      <View style={styles.documentsHeader}>
        <Text style={styles.label}>Supporting Documents</Text>
        <Text style={styles.smallLabel}>2 Required</Text>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Upload National ID Card"
        onPress={() => setCnicUploaded(true)}
        style={styles.uploadCard}>
        <View style={styles.uploadTop}>
          <View style={styles.uploadInfo}>
            <View style={styles.docIcon}>
              <DocumentNavy />
            </View>
            <View>
              <Text style={styles.docTitle}>National ID Card (CNIC)</Text>
              <Text style={styles.docSubtitle}>Front &amp; Back (JPG, PNG or PDF)</Text>
            </View>
          </View>
          <CloudDone />
        </View>
        {cnicUploaded ? (
          <View style={styles.statusPill}>
            <VerifiedSmall />
            <Text style={styles.smallLabel}>cnic_front_back.pdf (Uploaded)</Text>
          </View>
        ) : (
          <Text style={styles.tapToUpload}>Tap to upload</Text>
        )}
      </Pressable>

      <Label icon={<Trending />} style={styles.experienceLabel}>
        <Text style={styles.smallLabel}>Experience</Text>
      </Label>
      <View style={styles.dateRow}>
        {[
          ['Day', practiceStart && String(practiceStart.getDate()).padStart(2, '0'), 'DD'],
          ['Month', practiceStart && String(practiceStart.getMonth() + 1).padStart(2, '0'), 'MM'],
          ['Year', practiceStart && String(practiceStart.getFullYear()), 'YYYY'],
        ].map(([key, value, placeholder]) => (
          <Pressable
            key={key}
            accessibilityRole="button"
            accessibilityLabel={`Practising since ${key}`}
            onPress={() => setPicker('experience')}
            style={styles.dateBox}>
            <Text style={[styles.dateInput, !value && styles.datePlaceholder]}>
              {value || placeholder}
            </Text>
          </Pressable>
        ))}
      </View>

      <Label icon={<Payments />} style={styles.feeLabel}>
        <Text style={styles.smallLabel}>Fee (Tele-visit)</Text>
      </Label>
      <View style={[styles.inputCard, styles.feeInput]}>
        <TextInput
          accessibilityLabel="Tele-visit fee"
          style={[styles.input, styles.feeText]}
          placeholder="PKR 2,500"
          placeholderTextColor={colors.greyLight}
          keyboardType="number-pad"
          value={fee ? `PKR ${fee}` : ''}
          onChangeText={value => setFee(digitsOnly(value))}
        />
      </View>

      <PillButton
        title="Save & Configure Schedule"
        testID="license-continue"
        onPress={submit}
        style={styles.cta}
        textStyle={styles.ctaText}
        rightIcon={<ArrowRightWhite />}
      />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Back"
        onPress={onBack}
        style={styles.backLink}>
        <ChevronLeftSmall />
        <Text style={styles.backText}>Back</Text>
      </Pressable>
      <OptionSheet
        visible={picker === 'specialty'}
        title="Primary Medical Specialty"
        options={SPECIALTIES}
        selected={specialty}
        onSelect={setSpecialty}
        onClose={() => setPicker(null)}
      />
      <CalendarSheet
        visible={picker === 'experience'}
        title="Practising Since"
        value={practiceStart}
        maxDate={new Date()}
        onSelect={setPracticeStart}
        onClose={() => setPicker(null)}
      />
    </ScreenContainer>
  );
}
