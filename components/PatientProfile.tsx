"use client";

import { useState } from "react";
import { 
  X, User, Phone, Mail, MapPin, AlertCircle, Heart, 
  Activity, Pill, FileText, Calendar, TrendingUp, Clock
} from "lucide-react";
import { format } from "date-fns";
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, 
  Legend, ResponsiveContainer, AreaChart, Area 
} from "recharts";
import { Patient } from "@/lib/mockData";

type PatientProfileProps = {
  patient: Patient;
  onClose: () => void;
};

export default function PatientProfile({ patient, onClose }: PatientProfileProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "vitals" | "history" | "labs">("overview");

  // Prepare chart data
  const vitalChartData = patient.vitals.map(v => ({
    date: format(new Date(v.date), "MMM dd"),
    systolic: v.bloodPressureSystolic,
    diastolic: v.bloodPressureDiastolic,
    heartRate: v.heartRate,
    glucose: v.glucose,
  }));

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-3xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden animate-slide-in">
        {/* Header */}
        <div className="bg-gradient-to-r from-cyan-500 to-blue-600 p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 hover:bg-white/20 rounded-xl transition-all"
          >
            <X className="h-6 w-6" />
          </button>
          
          <div className="flex items-center space-x-6">
            <div className="bg-white/20 backdrop-blur-sm p-6 rounded-2xl">
              <User className="h-16 w-16" />
            </div>
            <div>
              <h1 className="text-4xl font-bold mb-2">{patient.name}</h1>
              <div className="flex items-center space-x-4 text-cyan-100">
                <span>{patient.age} years • {patient.gender}</span>
                <span>•</span>
                <span className="flex items-center">
                  <Activity className="h-4 w-4 mr-1" />
                  {patient.bloodType}
                </span>
                <span>•</span>
                <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">
                  {patient.id}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 bg-gray-50">
          <div className="flex space-x-1 p-2">
            {[
              { id: "overview", label: "Overview", icon: User },
              { id: "vitals", label: "Vital Signs", icon: Activity },
              { id: "history", label: "Medical History", icon: FileText },
              { id: "labs", label: "Lab Results", icon: TrendingUp },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg"
                    : "text-gray-600 hover:bg-gray-200"
                }`}
              >
                <tab.icon className="h-5 w-5" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-250px)]">
          {activeTab === "overview" && (
            <div className="space-y-6">
              {/* Status Alert */}
              {patient.status === "critical" && (
                <div className="bg-gradient-to-r from-red-50 to-rose-50 border-2 border-red-200 rounded-2xl p-4 flex items-center space-x-3 animate-pulse">
                  <AlertCircle className="h-6 w-6 text-red-600" />
                  <div>
                    <p className="font-bold text-red-900">Critical Status</p>
                    <p className="text-sm text-red-700">Requires immediate attention</p>
                  </div>
                </div>
              )}

              {/* Contact Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="medical-card">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                    <Phone className="h-5 w-5 mr-2 text-cyan-600" />
                    Contact Information
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <Mail className="h-5 w-5 text-gray-400" />
                      <span className="text-gray-700">{patient.email}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Phone className="h-5 w-5 text-gray-400" />
                      <span className="text-gray-700">{patient.phone}</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <MapPin className="h-5 w-5 text-gray-400 mt-1" />
                      <span className="text-gray-700">{patient.address}</span>
                    </div>
                  </div>
                </div>

                <div className="medical-card">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                    <AlertCircle className="h-5 w-5 mr-2 text-red-600" />
                    Emergency Contact
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-gray-500">Name</p>
                      <p className="font-semibold text-gray-900">{patient.emergencyContact.name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Relationship</p>
                      <p className="font-semibold text-gray-900">{patient.emergencyContact.relationship}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Phone</p>
                      <p className="font-semibold text-gray-900">{patient.emergencyContact.phone}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Medical Information */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="medical-card bg-gradient-to-br from-red-50 to-rose-50 border-2 border-red-200">
                  <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center">
                    <AlertCircle className="h-5 w-5 mr-2 text-red-600" />
                    Allergies
                  </h3>
                  <div className="space-y-2">
                    {patient.allergies.map((allergy, idx) => (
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
                    {patient.currentMedications.map((med, idx) => (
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
                    {patient.chronicConditions.map((condition, idx) => (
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
                      <p className="font-semibold text-gray-900">{patient.insuranceProvider}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Policy ID</p>
                      <p className="font-semibold text-gray-900">{patient.insuranceId}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === "vitals" && (
            <div className="space-y-6">
              {/* Blood Pressure Chart */}
              <div className="medical-card">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                  <Activity className="h-5 w-5 mr-2 text-cyan-600" />
                  Blood Pressure Trends (6 Months)
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={vitalChartData}>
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
                      strokeWidth={3}
                      name="Systolic"
                      dot={{ fill: '#ef4444', r: 4 }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="diastolic" 
                      stroke="#0891b2" 
                      strokeWidth={3}
                      name="Diastolic"
                      dot={{ fill: '#0891b2', r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Heart Rate Chart */}
              <div className="medical-card">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                  <Heart className="h-5 w-5 mr-2 text-red-600" />
                  Heart Rate Trends
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={vitalChartData}>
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
                      strokeWidth={3}
                      name="Heart Rate (bpm)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Glucose Chart (if diabetic) */}
              {patient.chronicConditions.some(c => c.includes("Diabetes")) && (
                <div className="medical-card">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                    <TrendingUp className="h-5 w-5 mr-2 text-purple-600" />
                    Blood Glucose Levels
                  </h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={vitalChartData.filter(d => d.glucose)}>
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
                        strokeWidth={3}
                        name="Glucose (mg/dL)"
                        dot={{ fill: '#8b5cf6', r: 4 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              )}

              {/* Latest Vitals */}
              <div className="medical-card">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Latest Vital Signs</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {patient.vitals[patient.vitals.length - 1] && (
                    <>
                      <div className="bg-gradient-to-br from-red-50 to-rose-50 p-4 rounded-xl border-2 border-red-200">
                        <p className="text-sm text-gray-600 mb-1">Blood Pressure</p>
                        <p className="text-2xl font-bold text-red-600">
                          {patient.vitals[patient.vitals.length - 1].bloodPressureSystolic}/
                          {patient.vitals[patient.vitals.length - 1].bloodPressureDiastolic}
                        </p>
                        <p className="text-xs text-gray-500">mmHg</p>
                      </div>
                      <div className="bg-gradient-to-br from-pink-50 to-rose-50 p-4 rounded-xl border-2 border-pink-200">
                        <p className="text-sm text-gray-600 mb-1">Heart Rate</p>
                        <p className="text-2xl font-bold text-pink-600">
                          {patient.vitals[patient.vitals.length - 1].heartRate}
                        </p>
                        <p className="text-xs text-gray-500">bpm</p>
                      </div>
                      <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-4 rounded-xl border-2 border-blue-200">
                        <p className="text-sm text-gray-600 mb-1">Temperature</p>
                        <p className="text-2xl font-bold text-blue-600">
                          {patient.vitals[patient.vitals.length - 1].temperature.toFixed(1)}°C
                        </p>
                        <p className="text-xs text-gray-500">Celsius</p>
                      </div>
                      <div className="bg-gradient-to-br from-emerald-50 to-green-50 p-4 rounded-xl border-2 border-emerald-200">
                        <p className="text-sm text-gray-600 mb-1">O2 Saturation</p>
                        <p className="text-2xl font-bold text-emerald-600">
                          {patient.vitals[patient.vitals.length - 1].oxygenSaturation.toFixed(0)}%
                        </p>
                        <p className="text-xs text-gray-500">SpO2</p>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === "history" && (
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <FileText className="h-5 w-5 mr-2 text-cyan-600" />
                Medical Timeline
              </h3>
              
              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500 to-blue-600"></div>
                
                {patient.medicalHistory
                  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                  .map((entry, idx) => (
                    <div key={entry.id} className="relative pl-20 pb-8 animate-slide-in" style={{animationDelay: `${idx * 0.1}s`}}>
                      {/* Timeline dot */}
                      <div className={`absolute left-5 w-6 h-6 rounded-full border-4 border-white shadow-lg ${
                        entry.type === "emergency" ? "bg-red-500" :
                        entry.type === "procedure" ? "bg-purple-500" :
                        entry.type === "diagnosis" ? "bg-amber-500" :
                        entry.type === "lab" ? "bg-blue-500" :
                        entry.type === "medication" ? "bg-pink-500" :
                        "bg-cyan-500"
                      }`}></div>
                      
                      {/* Content */}
                      <div className="medical-card">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <span className={`medical-badge ${
                              entry.type === "emergency" ? "medical-badge-danger" :
                              entry.type === "procedure" ? "medical-badge-purple" :
                              entry.type === "diagnosis" ? "medical-badge-warning" :
                              entry.type === "lab" ? "medical-badge-info" :
                              "medical-badge-success"
                            } text-xs mb-2`}>
                              {entry.type.toUpperCase()}
                            </span>
                            <h4 className="text-lg font-bold text-gray-900">{entry.title}</h4>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-gray-500 flex items-center">
                              <Calendar className="h-4 w-4 mr-1" />
                              {format(new Date(entry.date), "MMM dd, yyyy")}
                            </p>
                          </div>
                        </div>
                        <p className="text-gray-700 mb-2">{entry.description}</p>
                        {entry.doctor && (
                          <p className="text-sm text-cyan-600 font-medium">
                            👨‍⚕️ {entry.doctor}
                          </p>
                        )}
                        {entry.notes && (
                          <div className="mt-3 bg-cyan-50 p-3 rounded-lg border border-cyan-200">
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
          )}

          {activeTab === "labs" && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <TrendingUp className="h-5 w-5 mr-2 text-cyan-600" />
                Laboratory Results
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {patient.labResults
                  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                  .map((lab, idx) => (
                    <div 
                      key={lab.id} 
                      className={`medical-card ${
                        lab.status === "critical" ? "border-2 border-red-500 bg-red-50" :
                        lab.status === "high" || lab.status === "low" ? "border-2 border-amber-500 bg-amber-50" :
                        "border-2 border-emerald-500 bg-emerald-50"
                      } animate-slide-in`}
                      style={{animationDelay: `${idx * 0.1}s`}}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="text-lg font-bold text-gray-900">{lab.testName}</h4>
                          <p className="text-sm text-gray-500 flex items-center mt-1">
                            <Clock className="h-3 w-3 mr-1" />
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
                      
                      <div className="bg-white p-4 rounded-lg border-2 border-gray-200">
                        <div className="flex items-baseline justify-between">
                          <div>
                            <p className="text-3xl font-bold text-gray-900">{lab.value}</p>
                            <p className="text-sm text-gray-500">{lab.unit}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-xs text-gray-500">Normal Range</p>
                            <p className="text-sm font-semibold text-gray-700">{lab.normalRange}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
