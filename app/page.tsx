"use client";

import { useCoAgent, useCopilotAction } from "@copilotkit/react-core";
import { CopilotPopup } from "@copilotkit/react-ui";
import { useState } from "react";
import { 
  Activity, TrendingUp, Users, Calendar, Pill, FileText,
  Heart, AlertCircle, Stethoscope, Clock, User
} from "lucide-react";
import { format } from "date-fns";
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, 
  Legend, ResponsiveContainer, AreaChart, Area, BarChart, Bar
} from "recharts";
import { mockPatients, mockAppointments, mockPrescriptions } from "@/lib/mockData";

type DisplayMode = "welcome" | "patient-vitals" | "patient-profile" | "patient-list" | "analytics" | "medical-history" | "lab-results";

type DisplayData = {
  mode: DisplayMode;
  patientId?: string;
  vitalType?: string;
  condition?: string;
  data?: any;
};

export default function MedicalDashboard() {
  const [displayData, setDisplayData] = useState<DisplayData>({ mode: "welcome" });
  const [patients] = useState(mockPatients);
  const [appointments] = useState(mockAppointments);
  const [prescriptions] = useState(mockPrescriptions);

  // AI Actions that update the UI
  useCopilotAction({
    name: "showPatientVitals",
    description: "Display patient vital signs with interactive charts",
    parameters: [
      { name: "patientId", type: "string", required: true, description: "Patient ID or name" },
      { name: "vitalType", type: "string", required: false, description: "bloodPressure, heartRate, glucose, or all" },
    ],
    handler: ({ patientId, vitalType = "all" }) => {
      const patient = patients.find(p => 
        p.id === patientId || p.name.toLowerCase().includes(patientId.toLowerCase())
      );
      
      if (!patient) return "Patient not found";
      
      setDisplayData({
        mode: "patient-vitals",
        patientId: patient.id,
        vitalType,
        data: patient
      });
      
      return `Displaying ${vitalType} charts for ${patient.name}`;
    },
  });

  useCopilotAction({
    name: "showPatientProfile",
    description: "Display complete patient profile with all information",
    parameters: [
      { name: "patientId", type: "string", required: true, description: "Patient ID or name" },
    ],
    handler: ({ patientId }) => {
      const patient = patients.find(p => 
        p.id === patientId || p.name.toLowerCase().includes(patientId.toLowerCase())
      );
      
      if (!patient) return "Patient not found";
      
      setDisplayData({
        mode: "patient-profile",
        patientId: patient.id,
        data: patient
      });
      
      return `Displaying complete profile for ${patient.name}`;
    },
  });

  useCopilotAction({
    name: "showMedicalHistory",
    description: "Display patient medical history timeline",
    parameters: [
      { name: "patientId", type: "string", required: true, description: "Patient ID or name" },
    ],
    handler: ({ patientId }) => {
      const patient = patients.find(p => 
        p.id === patientId || p.name.toLowerCase().includes(patientId.toLowerCase())
      );
      
      if (!patient) return "Patient not found";
      
      setDisplayData({
        mode: "medical-history",
        patientId: patient.id,
        data: patient
      });
      
      return `Displaying medical history for ${patient.name}`;
    },
  });

  useCopilotAction({
    name: "showLabResults",
    description: "Display patient lab results",
    parameters: [
      { name: "patientId", type: "string", required: true, description: "Patient ID or name" },
    ],
    handler: ({ patientId }) => {
      const patient = patients.find(p => 
        p.id === patientId || p.name.toLowerCase().includes(patientId.toLowerCase())
      );
      
      if (!patient) return "Patient not found";
      
      setDisplayData({
        mode: "lab-results",
        patientId: patient.id,
        data: patient
      });
      
      return `Displaying lab results for ${patient.name}`;
    },
  });

  useCopilotAction({
    name: "findPatientsByCondition",
    description: "Show all patients with a specific condition",
    parameters: [
      { name: "condition", type: "string", required: true, description: "Medical condition" },
    ],
    handler: ({ condition }) => {
      const found = patients.filter(p => 
        p.condition.toLowerCase().includes(condition.toLowerCase()) ||
        p.chronicConditions.some(c => c.toLowerCase().includes(condition.toLowerCase()))
      );
      
      setDisplayData({
        mode: "patient-list",
        condition,
        data: found
      });
      
      return `Found ${found.length} patient(s) with ${condition}`;
    },
  });

  useCopilotAction({
    name: "showAllPatients",
    description: "Display all patients in the system",
    parameters: [],
    handler: () => {
      setDisplayData({
        mode: "patient-list",
        data: patients
      });
      
      return `Displaying all ${patients.length} patients`;
    },
  });

  useCopilotAction({
    name: "showAnalytics",
    description: "Display healthcare analytics dashboard",
    parameters: [],
    handler: () => {
      setDisplayData({
        mode: "analytics",
        data: {
          totalPatients: patients.length,
          criticalPatients: patients.filter(p => p.status === "critical").length,
          appointments: appointments.length,
          prescriptions: prescriptions.length,
        }
      });
      
      return "Displaying analytics dashboard";
    },
  });

  // Render different views based on displayData
  const renderContent = () => {
    switch (displayData.mode) {
      case "welcome":
        return <WelcomeView />;
      
      case "patient-vitals":
        return <PatientVitalsView patient={displayData.data} vitalType={displayData.vitalType} />;
      
      case "patient-profile":
        return <PatientProfileView patient={displayData.data} />;
      
      case "medical-history":
        return <MedicalHistoryView patient={displayData.data} />;
      
      case "lab-results":
        return <LabResultsView patient={displayData.data} />;
      
      case "patient-list":
        return <PatientListView patients={displayData.data} condition={displayData.condition} />;
      
      case "analytics":
        return <AnalyticsView data={displayData.data} />;
      
      default:
        return <WelcomeView />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-blue-50 to-purple-50">
      {/* Simple Header */}
      <header className="glass-effect border-b-2 border-white/30 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center space-x-4">
            <div className="bg-gradient-to-br from-cyan-500 to-blue-600 p-3 rounded-2xl shadow-lg">
              <Activity className="h-10 w-10 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold gradient-text">MediCare AI</h1>
              <p className="text-sm text-cyan-600 font-medium">Ask me anything about your patients</p>
            </div>
          </div>
        </div>
      </header>

      {/* Dynamic Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderContent()}
      </main>

      {/* AI Assistant */}
      <CopilotPopup
        labels={{
          title: "🏥 MediCare AI",
          initial: `👋 **Welcome! Ask me to show you patient data:**

📊 **"Show me John Doe's blood pressure trends"**
👤 **"Display patient profile for P001"**
📈 **"Show Jane Smith's vital signs"**
📋 **"Display medical history for Michael Brown"**
🧪 **"Show lab results for P002"**
🔍 **"Find all patients with diabetes"**
📊 **"Show analytics dashboard"**
💊 **"Display all patients"**

I'll show the results right here in the main screen!`,
          placeholder: "Ask me to show patient data...",
        }}
        defaultOpen={false}
      />
    </div>
  );
}


// Welcome View
function WelcomeView() {
  return (
    <div className="flex items-center justify-center min-h-[60vh] animate-fade-in">
      <div className="text-center max-w-2xl">
        <div className="bg-gradient-to-br from-cyan-500 to-blue-600 p-8 rounded-full inline-block mb-8 shadow-2xl animate-pulse">
          <Activity className="h-24 w-24 text-white" />
        </div>
        <h2 className="text-5xl font-bold gradient-text mb-4">
          Welcome to MediCare AI
        </h2>
        <p className="text-xl text-gray-600 mb-8">
          Your intelligent medical assistant powered by AI
        </p>
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border-2 border-cyan-200">
          <p className="text-lg text-gray-700 mb-4">
            💬 <strong>Click the chat bubble</strong> and ask me to show you:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
            <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-4 rounded-xl">
              <p className="font-semibold text-cyan-800">📊 Patient Vitals</p>
              <p className="text-sm text-gray-600">"Show me John Doe's blood pressure"</p>
            </div>
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-xl">
              <p className="font-semibold text-purple-800">👤 Patient Profiles</p>
              <p className="text-sm text-gray-600">"Display patient profile for P001"</p>
            </div>
            <div className="bg-gradient-to-r from-emerald-50 to-green-50 p-4 rounded-xl">
              <p className="font-semibold text-emerald-800">📋 Medical History</p>
              <p className="text-sm text-gray-600">"Show medical history for Jane Smith"</p>
            </div>
            <div className="bg-gradient-to-r from-amber-50 to-yellow-50 p-4 rounded-xl">
              <p className="font-semibold text-amber-800">🧪 Lab Results</p>
              <p className="text-sm text-gray-600">"Display lab results for P002"</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Patient Vitals View with Charts
function PatientVitalsView({ patient, vitalType }: any) {
  const chartData = patient.vitals.map((v: any) => ({
    date: format(new Date(v.date), "MMM dd"),
    systolic: v.bloodPressureSystolic,
    diastolic: v.bloodPressureDiastolic,
    heartRate: v.heartRate,
    glucose: v.glucose,
  }));

  return (
    <div className="space-y-6 animate-slide-in">
      {/* Patient Header */}
      <div className="medical-card bg-gradient-to-r from-cyan-500 to-blue-600 text-white">
        <div className="flex items-center space-x-4">
          <div className="bg-white/20 p-4 rounded-2xl">
            <User className="h-12 w-12" />
          </div>
          <div>
            <h2 className="text-3xl font-bold">{patient.name}</h2>
            <p className="text-cyan-100">{patient.age}y • {patient.gender} • {patient.bloodType} • {patient.id}</p>
          </div>
        </div>
      </div>

      {/* Blood Pressure Chart */}
      {(vitalType === "all" || vitalType === "bloodPressure") && (
        <div className="medical-card animate-fade-in">
          <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
            <Activity className="h-6 w-6 mr-2 text-cyan-600" />
            Blood Pressure Trends (6 Months)
          </h3>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="date" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fff', 
                  border: '2px solid #0891b2',
                  borderRadius: '12px',
                  padding: '12px'
                }}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="systolic" 
                stroke="#ef4444" 
                strokeWidth={4}
                name="Systolic"
                dot={{ fill: '#ef4444', r: 6 }}
              />
              <Line 
                type="monotone" 
                dataKey="diastolic" 
                stroke="#0891b2" 
                strokeWidth={4}
                name="Diastolic"
                dot={{ fill: '#0891b2', r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Heart Rate Chart */}
      {(vitalType === "all" || vitalType === "heartRate") && (
        <div className="medical-card animate-fade-in">
          <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
            <Heart className="h-6 w-6 mr-2 text-red-600" />
            Heart Rate Trends
          </h3>
          <ResponsiveContainer width="100%" height={400}>
            <AreaChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="date" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fff', 
                  border: '2px solid #ef4444',
                  borderRadius: '12px',
                  padding: '12px'
                }}
              />
              <Area 
                type="monotone" 
                dataKey="heartRate" 
                stroke="#ef4444" 
                fill="#fecaca"
                strokeWidth={4}
                name="Heart Rate (bpm)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Glucose Chart */}
      {(vitalType === "all" || vitalType === "glucose") && patient.chronicConditions.some((c: string) => c.includes("Diabetes")) && (
        <div className="medical-card animate-fade-in">
          <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
            <TrendingUp className="h-6 w-6 mr-2 text-purple-600" />
            Blood Glucose Levels
          </h3>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={chartData.filter((d: any) => d.glucose)}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="date" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fff', 
                  border: '2px solid #8b5cf6',
                  borderRadius: '12px',
                  padding: '12px'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="glucose" 
                stroke="#8b5cf6" 
                strokeWidth={4}
                name="Glucose (mg/dL)"
                dot={{ fill: '#8b5cf6', r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Latest Vitals */}
      <div className="medical-card">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Latest Vital Signs</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {patient.vitals[patient.vitals.length - 1] && (
            <>
              <div className="bg-gradient-to-br from-red-50 to-rose-50 p-6 rounded-2xl border-2 border-red-200">
                <p className="text-sm text-gray-600 mb-2">Blood Pressure</p>
                <p className="text-3xl font-bold text-red-600">
                  {patient.vitals[patient.vitals.length - 1].bloodPressureSystolic}/
                  {patient.vitals[patient.vitals.length - 1].bloodPressureDiastolic}
                </p>
                <p className="text-xs text-gray-500 mt-1">mmHg</p>
              </div>
              <div className="bg-gradient-to-br from-pink-50 to-rose-50 p-6 rounded-2xl border-2 border-pink-200">
                <p className="text-sm text-gray-600 mb-2">Heart Rate</p>
                <p className="text-3xl font-bold text-pink-600">
                  {patient.vitals[patient.vitals.length - 1].heartRate}
                </p>
                <p className="text-xs text-gray-500 mt-1">bpm</p>
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-2xl border-2 border-blue-200">
                <p className="text-sm text-gray-600 mb-2">Temperature</p>
                <p className="text-3xl font-bold text-blue-600">
                  {patient.vitals[patient.vitals.length - 1].temperature.toFixed(1)}°C
                </p>
                <p className="text-xs text-gray-500 mt-1">Celsius</p>
              </div>
              <div className="bg-gradient-to-br from-emerald-50 to-green-50 p-6 rounded-2xl border-2 border-emerald-200">
                <p className="text-sm text-gray-600 mb-2">O2 Saturation</p>
                <p className="text-3xl font-bold text-emerald-600">
                  {patient.vitals[patient.vitals.length - 1].oxygenSaturation.toFixed(0)}%
                </p>
                <p className="text-xs text-gray-500 mt-1">SpO2</p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}


// Patient Profile View
function PatientProfileView({ patient }: any) {
  return (
    <div className="space-y-6 animate-slide-in">
      {/* Header */}
      <div className="medical-card bg-gradient-to-r from-cyan-500 to-blue-600 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="bg-white/20 p-4 rounded-2xl">
              <User className="h-12 w-12" />
            </div>
            <div>
              <h2 className="text-3xl font-bold">{patient.name}</h2>
              <p className="text-cyan-100">{patient.age}y • {patient.gender} • {patient.bloodType} • {patient.id}</p>
            </div>
          </div>
          <span className={`medical-badge text-lg ${
            patient.status === "critical" ? "medical-badge-danger" :
            patient.status === "recovering" ? "medical-badge-warning" : "medical-badge-success"
          }`}>
            {patient.status.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Contact & Emergency */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="medical-card">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Contact Information</h3>
          <div className="space-y-3">
            <p><strong>Email:</strong> {patient.email}</p>
            <p><strong>Phone:</strong> {patient.phone}</p>
            <p><strong>Address:</strong> {patient.address}</p>
          </div>
        </div>
        <div className="medical-card bg-gradient-to-br from-red-50 to-rose-50 border-2 border-red-200">
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <AlertCircle className="h-5 w-5 mr-2 text-red-600" />
            Emergency Contact
          </h3>
          <div className="space-y-3">
            <p><strong>Name:</strong> {patient.emergencyContact.name}</p>
            <p><strong>Relationship:</strong> {patient.emergencyContact.relationship}</p>
            <p><strong>Phone:</strong> {patient.emergencyContact.phone}</p>
          </div>
        </div>
      </div>

      {/* Medical Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="medical-card bg-gradient-to-br from-red-50 to-rose-50 border-2 border-red-200">
          <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center">
            <AlertCircle className="h-5 w-5 mr-2 text-red-600" />
            Allergies
          </h3>
          <div className="space-y-2">
            {patient.allergies.map((allergy: string, idx: number) => (
              <span key={idx} className="medical-badge medical-badge-danger block">
                {allergy}
              </span>
            ))}
          </div>
        </div>

        <div className="medical-card bg-gradient-to-br from-purple-50 to-violet-50 border-2 border-purple-200">
          <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center">
            <Pill className="h-5 w-5 mr-2 text-purple-600" />
            Current Medications
          </h3>
          <div className="space-y-2">
            {patient.currentMedications.map((med: string, idx: number) => (
              <div key={idx} className="text-sm text-gray-700 bg-white p-2 rounded-lg border border-purple-200">
                {med}
              </div>
            ))}
          </div>
        </div>

        <div className="medical-card bg-gradient-to-br from-amber-50 to-yellow-50 border-2 border-amber-200">
          <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center">
            <Heart className="h-5 w-5 mr-2 text-amber-600" />
            Chronic Conditions
          </h3>
          <div className="space-y-2">
            {patient.chronicConditions.map((condition: string, idx: number) => (
              <span key={idx} className="medical-badge medical-badge-warning block">
                {condition}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Insurance */}
      {patient.insuranceProvider && (
        <div className="medical-card bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-blue-200">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Insurance Information</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-500">Provider</p>
              <p className="font-semibold text-gray-900 text-lg">{patient.insuranceProvider}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Policy ID</p>
              <p className="font-semibold text-gray-900 text-lg">{patient.insuranceId}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Medical History View
function MedicalHistoryView({ patient }: any) {
  return (
    <div className="space-y-6 animate-slide-in">
      {/* Header */}
      <div className="medical-card bg-gradient-to-r from-cyan-500 to-blue-600 text-white">
        <h2 className="text-3xl font-bold flex items-center">
          <FileText className="h-8 w-8 mr-3" />
          Medical History - {patient.name}
        </h2>
      </div>

      {/* Timeline */}
      <div className="relative">
        <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-cyan-500 to-blue-600"></div>
        
        {patient.medicalHistory
          .sort((a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime())
          .map((entry: any, idx: number) => (
            <div key={entry.id} className="relative pl-20 pb-8 animate-slide-in" style={{animationDelay: `${idx * 0.1}s`}}>
              <div className={`absolute left-5 w-8 h-8 rounded-full border-4 border-white shadow-lg ${
                entry.type === "emergency" ? "bg-red-500" :
                entry.type === "procedure" ? "bg-purple-500" :
                entry.type === "diagnosis" ? "bg-amber-500" :
                entry.type === "lab" ? "bg-blue-500" :
                "bg-cyan-500"
              }`}></div>
              
              <div className="medical-card">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <span className={`medical-badge ${
                      entry.type === "emergency" ? "medical-badge-danger" :
                      entry.type === "procedure" ? "medical-badge-purple" :
                      entry.type === "diagnosis" ? "medical-badge-warning" :
                      "medical-badge-info"
                    } text-xs mb-2`}>
                      {entry.type.toUpperCase()}
                    </span>
                    <h4 className="text-xl font-bold text-gray-900">{entry.title}</h4>
                  </div>
                  <p className="text-sm text-gray-500 flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    {format(new Date(entry.date), "MMM dd, yyyy")}
                  </p>
                </div>
                <p className="text-gray-700 mb-3 text-lg">{entry.description}</p>
                {entry.doctor && (
                  <p className="text-sm text-cyan-600 font-medium flex items-center">
                    <Stethoscope className="h-4 w-4 mr-1" />
                    {entry.doctor}
                  </p>
                )}
                {entry.notes && (
                  <div className="mt-3 bg-cyan-50 p-4 rounded-lg border-2 border-cyan-200">
                    <p className="text-sm text-gray-700">
                      <span className="font-semibold">Notes:</span> {entry.notes}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}


// Lab Results View
function LabResultsView({ patient }: any) {
  return (
    <div className="space-y-6 animate-slide-in">
      {/* Header */}
      <div className="medical-card bg-gradient-to-r from-cyan-500 to-blue-600 text-white">
        <h2 className="text-3xl font-bold flex items-center">
          <TrendingUp className="h-8 w-8 mr-3" />
          Laboratory Results - {patient.name}
        </h2>
      </div>

      {/* Lab Results Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {patient.labResults
          .sort((a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime())
          .map((lab: any, idx: number) => (
            <div 
              key={lab.id} 
              className={`medical-card ${
                lab.status === "critical" ? "border-4 border-red-500 bg-red-50" :
                lab.status === "high" || lab.status === "low" ? "border-4 border-amber-500 bg-amber-50" :
                "border-4 border-emerald-500 bg-emerald-50"
              } animate-slide-in`}
              style={{animationDelay: `${idx * 0.1}s`}}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="text-xl font-bold text-gray-900">{lab.testName}</h4>
                  <p className="text-sm text-gray-500 flex items-center mt-1">
                    <Clock className="h-4 w-4 mr-1" />
                    {format(new Date(lab.date), "MMM dd, yyyy")}
                  </p>
                </div>
                <span className={`medical-badge ${
                  lab.status === "critical" ? "medical-badge-danger" :
                  lab.status === "high" || lab.status === "low" ? "medical-badge-warning" :
                  "medical-badge-success"
                }`}>
                  {lab.status.toUpperCase()}
                </span>
              </div>
              
              <div className="bg-white p-6 rounded-xl border-2 border-gray-200">
                <div className="flex items-baseline justify-between">
                  <div>
                    <p className="text-5xl font-bold text-gray-900">{lab.value}</p>
                    <p className="text-lg text-gray-500 mt-1">{lab.unit}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500">Normal Range</p>
                    <p className="text-lg font-semibold text-gray-700">{lab.normalRange}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}

// Patient List View
function PatientListView({ patients, condition }: any) {
  return (
    <div className="space-y-6 animate-slide-in">
      {/* Header */}
      <div className="medical-card bg-gradient-to-r from-cyan-500 to-blue-600 text-white">
        <h2 className="text-3xl font-bold flex items-center">
          <Users className="h-8 w-8 mr-3" />
          {condition ? `Patients with ${condition}` : "All Patients"}
        </h2>
        <p className="text-cyan-100 mt-2">Found {patients.length} patient(s)</p>
      </div>

      {/* Patient Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {patients.map((patient: any, idx: number) => (
          <div 
            key={patient.id} 
            className="medical-card hover:scale-[1.02] transition-all cursor-pointer animate-slide-in"
            style={{animationDelay: `${idx * 0.1}s`}}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="bg-gradient-to-br from-cyan-400 to-blue-500 p-4 rounded-2xl text-white font-bold text-2xl shadow-lg">
                  {patient.name.split(' ').map((n: string) => n[0]).join('')}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">{patient.name}</h3>
                  <p className="text-gray-600">{patient.age}y • {patient.gender} • {patient.id}</p>
                  <div className="flex items-center space-x-2 mt-2">
                    <span className="medical-badge medical-badge-info text-xs">{patient.bloodType}</span>
                    <span className="text-sm text-cyan-600 font-medium flex items-center">
                      <Stethoscope className="h-3 w-3 mr-1" />
                      {patient.condition}
                    </span>
                  </div>
                </div>
              </div>
              <span className={`medical-badge text-lg ${
                patient.status === "critical" ? "medical-badge-danger" :
                patient.status === "recovering" ? "medical-badge-warning" : "medical-badge-success"
              }`}>
                {patient.status.toUpperCase()}
              </span>
            </div>
            
            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t-2 border-gray-200">
              <div className="text-center">
                <p className="text-xs text-gray-500">Allergies</p>
                <p className="text-lg font-bold text-red-600">{patient.allergies.length}</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-gray-500">Medications</p>
                <p className="text-lg font-bold text-purple-600">{patient.currentMedications.length}</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-gray-500">Conditions</p>
                <p className="text-lg font-bold text-amber-600">{patient.chronicConditions.length}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Analytics View
function AnalyticsView({ data }: any) {
  return (
    <div className="space-y-6 animate-slide-in">
      {/* Header */}
      <div className="medical-card bg-gradient-to-r from-cyan-500 to-blue-600 text-white">
        <h2 className="text-3xl font-bold flex items-center">
          <TrendingUp className="h-8 w-8 mr-3" />
          Healthcare Analytics Dashboard
        </h2>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="medical-card bg-gradient-to-br from-cyan-50 to-blue-50 border-4 border-cyan-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-cyan-600 uppercase tracking-wide">Total Patients</p>
              <p className="text-6xl font-bold text-gray-900 mt-2">{data.totalPatients}</p>
            </div>
            <Users className="h-16 w-16 text-cyan-500" />
          </div>
        </div>

        <div className="medical-card bg-gradient-to-br from-red-50 to-rose-50 border-4 border-red-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-red-600 uppercase tracking-wide">Critical Cases</p>
              <p className="text-6xl font-bold text-gray-900 mt-2">{data.criticalPatients}</p>
            </div>
            <AlertCircle className="h-16 w-16 text-red-500" />
          </div>
        </div>

        <div className="medical-card bg-gradient-to-br from-emerald-50 to-green-50 border-4 border-emerald-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-emerald-600 uppercase tracking-wide">Appointments</p>
              <p className="text-6xl font-bold text-gray-900 mt-2">{data.appointments}</p>
            </div>
            <Calendar className="h-16 w-16 text-emerald-500" />
          </div>
        </div>

        <div className="medical-card bg-gradient-to-br from-purple-50 to-violet-50 border-4 border-purple-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-purple-600 uppercase tracking-wide">Prescriptions</p>
              <p className="text-6xl font-bold text-gray-900 mt-2">{data.prescriptions}</p>
            </div>
            <Pill className="h-16 w-16 text-purple-500" />
          </div>
        </div>
      </div>
    </div>
  );
}
