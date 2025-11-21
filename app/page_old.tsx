"use client";

import { useCoAgent, useCopilotAction } from "@copilotkit/react-core";
import { CopilotPopup } from "@copilotkit/react-ui";
import { useState } from "react";
import { 
  Calendar, 
  Users, 
  FileText, 
  Activity, 
  Pill,
  AlertCircle,
  TrendingUp,
  Clock
} from "lucide-react";
import { format } from "date-fns";

// Types
type Patient = {
  id: string;
  name: string;
  age: number;
  gender: string;
  condition: string;
  lastVisit: string;
  status: "stable" | "critical" | "recovering";
};

type Appointment = {
  id: string;
  patientName: string;
  date: string;
  time: string;
  type: string;
  status: "scheduled" | "completed" | "cancelled";
};

type Prescription = {
  id: string;
  patientName: string;
  medication: string;
  dosage: string;
  frequency: string;
  duration: string;
};

type MedicalReport = {
  id: string;
  patientName: string;
  type: string;
  date: string;
  summary: string;
};

type AgentState = {
  analytics: {
    totalPatients: number;
    todayAppointments: number;
    criticalCases: number;
  };
};

export default function MedicalDashboard() {
  const [patients, setPatients] = useState<Patient[]>([
    {
      id: "P001",
      name: "John Doe",
      age: 45,
      gender: "Male",
      condition: "Hypertension",
      lastVisit: "2024-11-15",
      status: "stable"
    },
    {
      id: "P002",
      name: "Jane Smith",
      age: 32,
      gender: "Female",
      condition: "Diabetes Type 2",
      lastVisit: "2024-11-18",
      status: "recovering"
    }
  ]);

  const [appointments, setAppointments] = useState<Appointment[]>([
    {
      id: "A001",
      patientName: "John Doe",
      date: "2024-11-22",
      time: "10:00 AM",
      type: "Follow-up",
      status: "scheduled"
    }
  ]);

  const [prescriptions, setPrescriptions] = useState<Prescription[]>([
    {
      id: "RX001",
      patientName: "John Doe",
      medication: "Lisinopril",
      dosage: "10mg",
      frequency: "Once daily",
      duration: "30 days"
    }
  ]);

  const [reports, setReports] = useState<MedicalReport[]>([]);

  // Connect to agent state
  const { state, setState } = useCoAgent<AgentState>({
    name: "medical_agent",
    initialState: {
      analytics: {
        totalPatients: patients.length,
        todayAppointments: appointments.filter(a => a.status === "scheduled").length,
        criticalCases: patients.filter(p => p.status === "critical").length,
      }
    },
  });

  // Frontend Actions for AI
  useCopilotAction({
    name: "scheduleAppointment",
    description: "Schedule a new appointment for a patient",
    parameters: [
      { name: "patientName", type: "string", required: true },
      { name: "date", type: "string", required: true, description: "Format: YYYY-MM-DD" },
      { name: "time", type: "string", required: true, description: "Format: HH:MM AM/PM" },
      { name: "type", type: "string", required: true, description: "e.g., Consultation, Follow-up, Emergency" },
    ],
    handler: ({ patientName, date, time, type }) => {
      const newAppointment: Appointment = {
        id: `A${String(appointments.length + 1).padStart(3, '0')}`,
        patientName,
        date,
        time,
        type,
        status: "scheduled"
      };
      setAppointments(prev => [...prev, newAppointment]);
      return `Appointment scheduled for ${patientName} on ${date} at ${time}`;
    },
  });

  useCopilotAction({
    name: "searchPatient",
    description: "Search for a patient by name or ID",
    parameters: [
      { name: "query", type: "string", required: true, description: "Patient name or ID" },
    ],
    handler: ({ query }) => {
      const found = patients.filter(p => 
        p.name.toLowerCase().includes(query.toLowerCase()) || 
        p.id.toLowerCase().includes(query.toLowerCase())
      );
      return found.length > 0 
        ? `Found ${found.length} patient(s): ${found.map(p => `${p.name} (${p.id}) - ${p.condition}`).join(", ")}`
        : "No patients found";
    },
  });

  useCopilotAction({
    name: "addPatient",
    description: "Add a new patient to the system",
    parameters: [
      { name: "name", type: "string", required: true },
      { name: "age", type: "number", required: true },
      { name: "gender", type: "string", required: true },
      { name: "condition", type: "string", required: true },
    ],
    handler: ({ name, age, gender, condition }) => {
      const newPatient: Patient = {
        id: `P${String(patients.length + 1).padStart(3, '0')}`,
        name,
        age,
        gender,
        condition,
        lastVisit: format(new Date(), "yyyy-MM-dd"),
        status: "stable"
      };
      setPatients(prev => [...prev, newPatient]);
      setState({
        ...state,
        analytics: {
          ...state.analytics,
          totalPatients: patients.length + 1
        }
      });
      return `Patient ${name} added successfully with ID ${newPatient.id}`;
    },
  });

  useCopilotAction({
    name: "generateReport",
    description: "Generate a medical report for a patient",
    parameters: [
      { name: "patientName", type: "string", required: true },
      { name: "reportType", type: "string", required: true, description: "e.g., Lab Results, Diagnosis, Treatment Plan" },
      { name: "summary", type: "string", required: true },
    ],
    handler: ({ patientName, reportType, summary }) => {
      const newReport: MedicalReport = {
        id: `R${String(reports.length + 1).padStart(3, '0')}`,
        patientName,
        type: reportType,
        date: format(new Date(), "yyyy-MM-dd"),
        summary
      };
      setReports(prev => [...prev, newReport]);
      return `Report generated for ${patientName}: ${reportType}`;
    },
  });

  useCopilotAction({
    name: "addPrescription",
    description: "Add a prescription for a patient",
    parameters: [
      { name: "patientName", type: "string", required: true },
      { name: "medication", type: "string", required: true },
      { name: "dosage", type: "string", required: true },
      { name: "frequency", type: "string", required: true },
      { name: "duration", type: "string", required: true },
    ],
    handler: ({ patientName, medication, dosage, frequency, duration }) => {
      const newPrescription: Prescription = {
        id: `RX${String(prescriptions.length + 1).padStart(3, '0')}`,
        patientName,
        medication,
        dosage,
        frequency,
        duration
      };
      setPrescriptions(prev => [...prev, newPrescription]);
      return `Prescription added for ${patientName}: ${medication} ${dosage}`;
    },
  });

  useCopilotAction({
    name: "updatePatientStatus",
    description: "Update a patient's status",
    parameters: [
      { name: "patientId", type: "string", required: true },
      { name: "status", type: "string", required: true, description: "stable, critical, or recovering" },
    ],
    handler: ({ patientId, status }) => {
      setPatients(prev => prev.map(p => 
        p.id === patientId ? { ...p, status: status as Patient["status"] } : p
      ));
      return `Patient ${patientId} status updated to ${status}`;
    },
  });

  useCopilotAction({
    name: "getAnalytics",
    description: "Get current healthcare analytics",
    parameters: [],
    handler: () => {
      return `Analytics: ${state.analytics.totalPatients} total patients, ${state.analytics.todayAppointments} appointments today, ${state.analytics.criticalCases} critical cases`;
    },
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Activity className="h-8 w-8 text-medical-primary" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">MediCare AI</h1>
                <p className="text-sm text-gray-500">Patient Management System</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm text-gray-500">Today</p>
                <p className="text-lg font-semibold text-gray-900">
                  {format(new Date(), "MMM dd, yyyy")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Analytics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="medical-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Patients</p>
                <p className="text-3xl font-bold text-gray-900">{patients.length}</p>
              </div>
              <Users className="h-12 w-12 text-blue-500" />
            </div>
          </div>

          <div className="medical-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Appointments</p>
                <p className="text-3xl font-bold text-gray-900">
                  {appointments.filter(a => a.status === "scheduled").length}
                </p>
              </div>
              <Calendar className="h-12 w-12 text-green-500" />
            </div>
          </div>

          <div className="medical-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Critical Cases</p>
                <p className="text-3xl font-bold text-gray-900">
                  {patients.filter(p => p.status === "critical").length}
                </p>
              </div>
              <AlertCircle className="h-12 w-12 text-red-500" />
            </div>
          </div>

          <div className="medical-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Prescriptions</p>
                <p className="text-3xl font-bold text-gray-900">{prescriptions.length}</p>
              </div>
              <Pill className="h-12 w-12 text-purple-500" />
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Patients List */}
          <div className="medical-card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900 flex items-center">
                <Users className="h-5 w-5 mr-2" />
                Recent Patients
              </h2>
            </div>
            <div className="space-y-3">
              {patients.slice(0, 5).map(patient => (
                <div key={patient.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-gray-900">{patient.name}</p>
                      <p className="text-sm text-gray-500">
                        {patient.age}y • {patient.gender} • {patient.id}
                      </p>
                      <p className="text-sm text-gray-600 mt-1">{patient.condition}</p>
                    </div>
                    <span className={`medical-badge medical-badge-${
                      patient.status === "critical" ? "danger" : 
                      patient.status === "recovering" ? "warning" : "success"
                    }`}>
                      {patient.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Appointments */}
          <div className="medical-card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900 flex items-center">
                <Calendar className="h-5 w-5 mr-2" />
                Upcoming Appointments
              </h2>
            </div>
            <div className="space-y-3">
              {appointments.filter(a => a.status === "scheduled").map(apt => (
                <div key={apt.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-gray-900">{apt.patientName}</p>
                      <p className="text-sm text-gray-500 flex items-center mt-1">
                        <Clock className="h-4 w-4 mr-1" />
                        {apt.date} at {apt.time}
                      </p>
                      <span className="medical-badge medical-badge-info mt-2">
                        {apt.type}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
              {appointments.filter(a => a.status === "scheduled").length === 0 && (
                <p className="text-gray-500 text-center py-4">No upcoming appointments</p>
              )}
            </div>
          </div>

          {/* Prescriptions */}
          <div className="medical-card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900 flex items-center">
                <Pill className="h-5 w-5 mr-2" />
                Active Prescriptions
              </h2>
            </div>
            <div className="space-y-3">
              {prescriptions.slice(0, 5).map(rx => (
                <div key={rx.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <p className="font-semibold text-gray-900">{rx.patientName}</p>
                  <p className="text-sm text-gray-600 mt-1">
                    <span className="font-medium">{rx.medication}</span> - {rx.dosage}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {rx.frequency} for {rx.duration}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Reports */}
          <div className="medical-card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900 flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Medical Reports
              </h2>
            </div>
            <div className="space-y-3">
              {reports.length > 0 ? (
                reports.slice(0, 5).map(report => (
                  <div key={report.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-gray-900">{report.patientName}</p>
                        <span className="medical-badge medical-badge-info mt-1">
                          {report.type}
                        </span>
                        <p className="text-sm text-gray-600 mt-2">{report.summary}</p>
                        <p className="text-xs text-gray-500 mt-1">{report.date}</p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-center py-4">No reports generated yet</p>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* AI Assistant Popup Bubble */}
      <CopilotPopup
        labels={{
          title: "MediCare AI Assistant",
          initial: `👋 Hello! I'm your AI medical assistant.

I can help you with:

📅 **Schedule Appointments**
   "Schedule an appointment for John Doe tomorrow at 2 PM"

🔍 **Search Patients**
   "Find patient John Doe"

➕ **Add New Patients**
   "Add a new patient named Sarah Johnson, 28 years old, female, with asthma"

📊 **Generate Reports**
   "Generate a lab results report for Jane Smith"

💊 **Manage Prescriptions**
   "Add prescription for John Doe: Metformin 500mg twice daily for 30 days"

🩺 **Analyze Symptoms**
   "What could cause chest pain and shortness of breath?"

📈 **View Analytics**
   "Show me current analytics"

How can I assist you today?`,
          placeholder: "Ask me anything about patient care...",
        }}
        defaultOpen={false}
      />
    </div>
  );
}
