import React, { useState } from 'react';
import { Modal, Text, View } from 'react-native';
import { PillButton, ScreenContainer } from '../../shared/AuthComponents';
import { SuccessCheck } from '../../shared/icons';
import { s } from '../../theme/scale';
import styles, { screenGradient } from './ConfirmPayment.styles';

// Dummy booking: replace with the payment/appointment API response.
const DEFAULT_RECEIPT = {
  appointmentId: 'MC-20240520-001',
  date: 'May 20, 2026',
  time: '10:00 AM – 10:30 AM',
  total: 'Rs. 1,700',
};

// Figma: "Confirm Payments" + the "Payment Successfully Transferred!" state.
export default function ConfirmPayment({ navigation, params = {} }) {
  const [receiptOpen, setReceiptOpen] = useState(false);
  const receipt = { ...DEFAULT_RECEIPT, ...params.receipt };

  const finish = () => {
    setReceiptOpen(false);
    navigation.reset('homeBooked', { appointmentId: receipt.appointmentId });
  };

  return (
    <ScreenContainer gradient={screenGradient}>
      <View style={styles.center}>
        <SuccessCheck width={s(150)} height={s(150)} />
        <Text style={styles.title}>Payment Successful!</Text>
        <Text style={styles.body}>
          Your appointment has been booked successfully!
        </Text>
      </View>

      <PillButton
        title="Go to Dashboard"
        testID="confirm-payment"
        onPress={() => setReceiptOpen(true)}
        style={styles.cta}
      />

      <Modal
        transparent
        animationType="fade"
        statusBarTranslucent
        visible={receiptOpen}
        onRequestClose={() => setReceiptOpen(false)}>
        <View style={styles.backdrop}>
          <View style={styles.dialog} accessibilityViewIsModal>
            <Text style={styles.dialogTitle}>Payment Successfully Transferred! ✓</Text>
            <Text style={styles.dialogText}>
              Your payment has been received and your appointment has been
              booked successfully.
            </Text>
            <View style={styles.details}>
              <Text style={styles.dialogText}>
                Appointment ID: {receipt.appointmentId}
              </Text>
              <Text style={styles.dialogText}>Date: {receipt.date}</Text>
              <Text style={styles.dialogText}>Time: {receipt.time}</Text>
              <Text style={styles.dialogText}>Total Paid: {receipt.total}</Text>
            </View>
            <Text style={styles.dialogText}>
              A confirmation email with your appointment details and receipt has
              been sent to your registered email address.
            </Text>
            <PillButton
              title="View Appointment"
              testID="view-appointment"
              onPress={finish}
              inline
              style={styles.dialogButton}
            />
          </View>
        </View>
      </Modal>
    </ScreenContainer>
  );
}
