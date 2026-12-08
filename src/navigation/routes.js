// Route registry for the main (post-auth) app. Every screen here receives
// `{ navigation, params }` — see App.jsx for the navigation API.
import AddBankAccount from '../screens/AddBankAccount/AddBankAccount';
import AppInfo from '../screens/AppInfo/AppInfo';
import AppPreferences from '../screens/AppPreferences/AppPreferences';
import BookAppointment from '../screens/BookAppointment/BookAppointment';
import ChangePassword from '../screens/ChangePassword/ChangePassword';
import ChangePin from '../screens/ChangePin/ChangePin';
import Chat from '../screens/Chat/Chat';
import Chats from '../screens/Chats/Chats';
import ConfirmPayment from '../screens/ConfirmPayment/ConfirmPayment';
import CustomerCare from '../screens/CustomerCare/CustomerCare';
import DoctorAccount from '../screens/DoctorAccount/DoctorAccount';
import DoctorAppointments from '../screens/DoctorAppointments/DoctorAppointments';
import DoctorChat from '../screens/DoctorChat/DoctorChat';
import DoctorChats from '../screens/DoctorChats/DoctorChats';
import DoctorCheckStatus from '../screens/DoctorCheckStatus/DoctorCheckStatus';
import DoctorEarnings from '../screens/DoctorEarnings/DoctorEarnings';
import DoctorHome from '../screens/DoctorHome/DoctorHome';
import DoctorPrescription from '../screens/DoctorPrescription/DoctorPrescription';
import DoctorProfile from '../screens/DoctorProfile/DoctorProfile';
import DoctorSidebar from '../screens/DoctorSidebar/DoctorSidebar';
import DoctorSpecialist from '../screens/DoctorSpecialist/DoctorSpecialist';
import EditProfile from '../screens/EditProfile/EditProfile';
import FindDoctor from '../screens/FindDoctor/FindDoctor';
import FontSize from '../screens/FontSize/FontSize';
import ForgotPassword from '../screens/ForgotPassword/ForgotPassword';
import Forum from '../screens/Forum/Forum';
import HelpSupport from '../screens/HelpSupport/HelpSupport';
import Home from '../screens/Home/Home';
import HomeBooked from '../screens/HomeBooked/HomeBooked';
import Languages from '../screens/Languages/Languages';
import LogoutConfirm from '../screens/LogoutConfirm/LogoutConfirm';
import MedicalHistory from '../screens/MedicalHistory/MedicalHistory';
import MyConsultation from '../screens/MyConsultation/MyConsultation';
import Notifications from '../screens/Notifications/Notifications';
import OrderHistory from '../screens/OrderHistory/OrderHistory';
import PasswordEnter from '../screens/PasswordEnter/PasswordEnter';
import Payment from '../screens/Payment/Payment';
import PaymentMethod from '../screens/PaymentMethod/PaymentMethod';
import Pharmacy from '../screens/Pharmacy/Pharmacy';
import PrivacyPolicy from '../screens/PrivacyPolicy/PrivacyPolicy';
import PrivacySupport from '../screens/PrivacySupport/PrivacySupport';
import Profile from '../screens/Profile/Profile';
import QuestionsForum from '../screens/QuestionsForum/QuestionsForum';
import RateApp from '../screens/RateApp/RateApp';
import ReportProblem from '../screens/ReportProblem/ReportProblem';
import RequestedConsultation from '../screens/RequestedConsultation/RequestedConsultation';
import Settings from '../screens/Settings/Settings';
import Sidebar from '../screens/Sidebar/Sidebar';
import Terms from '../screens/Terms/Terms';
import Theme from '../screens/Theme/Theme';

const routes = {
  home: Home,
  sidebar: Sidebar,
  logoutConfirm: LogoutConfirm,
  customerCare: CustomerCare,
  homeBooked: HomeBooked,
  doctorSpecialist: DoctorSpecialist,
  findDoctor: FindDoctor,
  bookAppointment: BookAppointment,
  chats: Chats,
  chat: Chat,
  pharmacy: Pharmacy,
  orderHistory: OrderHistory,
  forum: Forum,
  questionsForum: QuestionsForum,
  terms: Terms,
  requestedConsultation: RequestedConsultation,
  myConsultation: MyConsultation,
  medicalHistory: MedicalHistory,
  paymentMethod: PaymentMethod,
  addBankAccount: AddBankAccount,
  payment: Payment,
  confirmPayment: ConfirmPayment,
  settings: Settings,
  profile: Profile,
  editProfile: EditProfile,
  forgotPassword: ForgotPassword,
  changePassword: ChangePassword,
  appPreferences: AppPreferences,
  languages: Languages,
  theme: Theme,
  fontSize: FontSize,
  helpSupport: HelpSupport,
  notifications: Notifications,
  reportProblem: ReportProblem,
  rateApp: RateApp,
  appInfo: AppInfo,
  privacySupport: PrivacySupport,
  privacyPolicy: PrivacyPolicy,
  passwordEnter: PasswordEnter,
  changePin: ChangePin,
  doctorHome: DoctorHome,
  doctorSidebar: DoctorSidebar,
  doctorCheckStatus: DoctorCheckStatus,
  doctorChats: DoctorChats,
  doctorChat: DoctorChat,
  doctorProfile: DoctorProfile,
  doctorAccount: DoctorAccount,
  doctorAppointments: DoctorAppointments,
  doctorPrescription: DoctorPrescription,
  doctorEarnings: DoctorEarnings,
};

// Routes drawn as a dimmed overlay on top of the previous screen.
export const overlayRoutes = new Set(['sidebar', 'doctorSidebar', 'logoutConfirm']);

export default routes;
