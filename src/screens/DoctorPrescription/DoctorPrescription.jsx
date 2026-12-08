import React, { useState } from 'react';
import { Alert, Image, Pressable, Text, TextInput, View } from 'react-native';
import {
  BackButton,
  EShifaLogo,
  GradientFill,
  PillButton,
  ScreenContainer,
} from '../../shared/AuthComponents';
import { CalendarSheet, OptionSheet, formatDate } from '../../shared/Pickers';
import { BackNavy, Calendar, ChevronSmall } from '../../shared/icons';
import { s } from '../../theme/scale';
import CornerTop from '../../../public/icons/doctor2/rx_corner_top.svg';
import CornerBottom from '../../../public/icons/doctor2/rx_corner_bottom.svg';
import PinIcon from '../../../public/icons/doctor2/rx_pin.svg';
import PhoneIcon from '../../../public/icons/doctor2/rx_phone.svg';
import styles, { greyGradient, tealGradient } from './DoctorPrescription.styles';

// Dummy doctor details (replace with the signed-in doctor's profile).
const DOCTOR = {
  name: 'Doctor Name',
  qualification: 'QUALIFICATION',
  details: 'Add other details',
  address: '24 Dummy Street Area',
  phone: '+12-345 678 9012',
};

const GENDERS = ['Male', 'Female', 'Other'];

let medicineId = 1;
const newMedicine = () => ({ id: `med${medicineId++}`, name: '', dosage: '' });

function Field({ label, style, children }) {
  return (
    <View style={[styles.field, style]}>
      <Text style={styles.label}>{label}</Text>
      {children}
    </View>
  );
}

function Input({ label, ...props }) {
  return (
    <TextInput
      accessibilityLabel={label}
      placeholderTextColor="#A3AEB7"
      style={styles.input}
      {...props}
    />
  );
}

function SelectField({ label, value, placeholder, icon, onPress }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${label}: ${value || placeholder}`}
      onPress={onPress}
      style={styles.select}>
      <Text
        numberOfLines={1}
        style={[styles.selectText, !value && styles.placeholder]}>
        {value || placeholder}
      </Text>
      {icon}
    </Pressable>
  );
}

// Figma: "Perscription" (415:1182)
export default function DoctorPrescription({ navigation, params = {} }) {
  const [form, setForm] = useState({
    patientName: params.patientName || '',
    date: params.date instanceof Date ? params.date : new Date(),
    age: '',
    gender: '',
    weight: '',
    diagnosis: '',
  });
  const [medicines, setMedicines] = useState(() => [newMedicine()]);
  const [sheet, setSheet] = useState(null); // 'date' | 'gender' | null

  const set = key => value => setForm(prev => ({ ...prev, [key]: value }));

  const setMedicine = (id, key) => value =>
    setMedicines(list =>
      list.map(item => (item.id === id ? { ...item, [key]: value } : item)),
    );

  const addMedicine = () => setMedicines(list => [...list, newMedicine()]);

  const removeMedicine = id =>
    setMedicines(list =>
      list.length > 1 ? list.filter(item => item.id !== id) : list,
    );

  const submit = () => {
    if (!form.patientName.trim()) {
      Alert.alert('Prescription', 'Enter the patient name.');
      return;
    }
    if (!medicines.some(item => item.name.trim())) {
      Alert.alert('Prescription', 'Add at least one medicine.');
      return;
    }
    Alert.alert(
      'Prescription submitted',
      `The prescription for ${form.patientName.trim()} has been sent.`,
      [{ text: 'OK', onPress: () => navigation?.goBack() }],
    );
  };

  return (
    <ScreenContainer
      headerStyle={styles.headerBar}
      header={
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <BackButton onPress={() => navigation?.goBack()}>
              <BackNavy width={s(24)} height={s(21)} />
            </BackButton>
            <Text style={styles.title}>Prescription</Text>
          </View>
          <EShifaLogo width={s(56)} height={s(50)} />
        </View>
      }>
      <View style={styles.pad}>
        <View style={styles.padTeal}>
          <GradientFill {...tealGradient} />
        </View>
        <View style={styles.padGrey}>
          <GradientFill {...greyGradient} />
        </View>

        <View style={styles.paper}>
          <View style={styles.cornerTop}>
            <CornerTop width={s(120)} height={s(50)} />
          </View>

          <Text style={styles.doctorName}>
            <Text style={styles.doctorPrefix}>Dr. </Text>
            {DOCTOR.name}
          </Text>
          <Text style={styles.qualification}>{DOCTOR.qualification}</Text>
          <View style={styles.qualificationRule} />
          <Text style={styles.details}>{DOCTOR.details}</Text>

          <View style={styles.fields}>
            <Field label="Patient Name">
              <Input
                label="Patient Name"
                value={form.patientName}
                onChangeText={set('patientName')}
                placeholder="Full name"
              />
            </Field>
            <View style={styles.fieldRow}>
              <Field label="Date" style={styles.fieldHalf}>
                <SelectField
                  label="Date"
                  value={formatDate(form.date)}
                  placeholder="Select date"
                  icon={<Calendar />}
                  onPress={() => setSheet('date')}
                />
              </Field>
              <Field label="Age" style={styles.fieldHalf}>
                <Input
                  label="Age"
                  value={form.age}
                  onChangeText={set('age')}
                  placeholder="Years"
                  keyboardType="number-pad"
                />
              </Field>
            </View>
            <View style={styles.fieldRow}>
              <Field label="Gender" style={styles.fieldHalf}>
                <SelectField
                  label="Gender"
                  value={form.gender}
                  placeholder="Select"
                  icon={<ChevronSmall />}
                  onPress={() => setSheet('gender')}
                />
              </Field>
              <Field label="Weight" style={styles.fieldHalf}>
                <Input
                  label="Weight"
                  value={form.weight}
                  onChangeText={set('weight')}
                  placeholder="kg"
                  keyboardType="decimal-pad"
                />
              </Field>
            </View>
            <Field label="Diagnosis">
              <Input
                label="Diagnosis"
                value={form.diagnosis}
                onChangeText={set('diagnosis')}
                placeholder="Diagnosis"
                multiline
              />
            </Field>
          </View>

          <View style={styles.medicines}>
            <Text style={styles.rx}>Rx</Text>
            {medicines.map((item, index) => (
              <View key={item.id} style={styles.medicineRow}>
                <Text style={styles.medicineIndex}>{`${index + 1}.`}</Text>
                <View style={styles.medicineName}>
                  <Input
                    label={`Medicine ${index + 1}`}
                    value={item.name}
                    onChangeText={setMedicine(item.id, 'name')}
                    placeholder="Medicine"
                  />
                </View>
                <View style={styles.medicineDosage}>
                  <Input
                    label={`Dosage ${index + 1}`}
                    value={item.dosage}
                    onChangeText={setMedicine(item.id, 'dosage')}
                    placeholder="Dosage"
                  />
                </View>
                {medicines.length > 1 ? (
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`Remove medicine ${index + 1}`}
                    hitSlop={10}
                    onPress={() => removeMedicine(item.id)}>
                    <Text style={styles.remove}>×</Text>
                  </Pressable>
                ) : null}
              </View>
            ))}
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Add medicine"
              testID="add-medicine"
              hitSlop={8}
              onPress={addMedicine}
              style={styles.addMedicine}>
              <Text style={styles.addMedicineText}>+ Add Medicine</Text>
            </Pressable>
          </View>

          <View style={styles.signatureRow}>
            <Image
              source={require('../../../public/images/doctor2/rx_caduceus.png')}
              style={styles.caduceus}
            />
            <View style={styles.signature}>
              <View style={styles.signatureLine} />
              <Text style={styles.signatureText}>Signature</Text>
            </View>
          </View>

          <View style={styles.footer}>
            <View style={styles.footerItem}>
              <PinIcon />
              <Text style={styles.footerText}>{DOCTOR.address}</Text>
            </View>
            <View style={styles.footerItem}>
              <PhoneIcon />
              <Text style={styles.footerText}>{DOCTOR.phone}</Text>
            </View>
          </View>

          <View style={styles.cornerBottom}>
            <CornerBottom width={s(111)} height={s(43)} />
          </View>
        </View>
      </View>

      <PillButton
        title="Submit Prescription"
        testID="submit-prescription"
        onPress={submit}
        style={styles.cta}
      />

      <CalendarSheet
        visible={sheet === 'date'}
        title="Prescription Date"
        value={form.date}
        onSelect={set('date')}
        onClose={() => setSheet(null)}
      />
      <OptionSheet
        visible={sheet === 'gender'}
        title="Gender"
        options={GENDERS}
        selected={form.gender}
        onSelect={set('gender')}
        onClose={() => setSheet(null)}
      />
    </ScreenContainer>
  );
}
