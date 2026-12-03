import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import PatientLogin from "./pages/PatientLogin";
import PatientRegister from "./pages/PatientRegister";
import PatientDashboard from "./pages/PatientDashboard";
import PatientProfile from "./pages/PatientProfile";
import SymptomChecker from "./pages/SymptomChecker";
import SymptomHistory from "./pages/SymptomHistory";
import DoctorLogin from "./pages/DoctorLogin";
import DoctorDashboard from "./pages/DoctorDashboard";
import DoctorPatients from "./pages/DoctorPatients";
import DoctorPatientDetails from "./pages/DoctorPatientDetails";
import DoctorAppointments from "./pages/DoctorAppointments";
import BookAppointment from "./pages/BookAppointment";
import PatientAppointments from "./pages/PatientAppointments";
import PatientMedicalRecords from "./pages/PatientMedicalRecords";
import EmergencyHelp from "./pages/EmergencyHelp";
import DoctorProfile from "./pages/DoctorProfile";
import DoctorPatientRecords from "./pages/DoctorPatientRecords";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import AdminPatients from "./pages/AdminPatients";
import AdminDoctors from "./pages/AdminDoctors";
import AdminAppointments from "./pages/AdminAppointments";
import AdminOverview from "./pages/AdminOverview";
import MedicineStore from "./pages/MedicineStore";
import PatientPrescriptions from "./pages/PatientPrescriptions";
import OrderMedicines from "./pages/OrderMedicines";
import CreatePrescription from "./pages/CreatePrescription";
import PatientMedicineOrders from "./pages/PatientMedicineOrders";
import AdminMedicines from "./pages/AdminMedicines";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/patient-login"
          element={<PatientLogin />}
        />
        <Route 
          path="/patient-register" 
          element={<PatientRegister />} 
        />
        <Route 
          path="/patient-dashboard" 
          element={<PatientDashboard />} 
        />
        <Route 
          path="/patient-profile"
          element={<PatientProfile />}
        />
        <Route 
          path="/symptom-checker" 
          element={<SymptomChecker />} 
        />
        <Route 
          path="/symptom-history" 
          element={<SymptomHistory />} 
        />
        <Route 
          path="/doctor-login" 
          element={<DoctorLogin />} 
        />
        <Route
          path="/doctor-dashboard"
          element={<DoctorDashboard />}
        />
        <Route
          path="/doctor-patients"
          element={<DoctorPatients />}
        />
        <Route
          path="/doctor-patient/:patientId"
          element={<DoctorPatientDetails />}
        />
        <Route
          path="/doctor-appointments"
          element={<DoctorAppointments />}
        />
        <Route
          path="/book-appointment"
          element={<BookAppointment />}
        />
        <Route
          path="/patient-appointments"
          element={<PatientAppointments />}
        />
        <Route
          path="/patient-medical-records"
          element={<PatientMedicalRecords />}
        />
        <Route
          path="/emergency-help"
          element={<EmergencyHelp />}
        />
        <Route
          path="/doctor-profile"
          element={<DoctorProfile />}
        />
        <Route
          path="/doctor-patient-records"
          element={<DoctorPatientRecords />}
        />
        <Route
          path="/admin-login"
          element={<AdminLogin />}
        />
        <Route
          path="/admin-dashboard"
          element={<AdminDashboard />}
        />
        <Route
          path="/admin-patients"
          element={<AdminPatients />}
        />
        <Route
          path="/admin-doctors"
          element={<AdminDoctors />}
        />
        <Route
          path="/admin-appointments"
          element={<AdminAppointments />}
        />
        <Route
          path="/admin-overview"
          element={<AdminOverview />}
        />
        <Route 
          path="/medicine-store" 
          element={<MedicineStore />} 
        />
        <Route
          path="/patient-prescriptions"
          element={<PatientPrescriptions />}
        />
        <Route
  path="/order-medicines"
  element={<OrderMedicines />}
/>
<Route
  path="/create-prescription/:patientId"
  element={<CreatePrescription />}
/>
<Route
  path="/patient-medicine-orders"
  element={<PatientMedicineOrders />}
/>
<Route path="/admin-medicines" element={<AdminMedicines />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;