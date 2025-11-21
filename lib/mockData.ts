// Comprehensive Mock Medical Data
import { subDays, subMonths, format } from "date-fns";

export type VitalReading = {
  date: string;
  bloodPressureSystolic: number;
  bloodPressureDiastolic: number;
  heartRate: number;
  temperature: number;
  weight: number;
  glucose?: number;
  oxygenSaturation: number;
};

export type MedicalHistoryEntry = {
  id: string;
  date: string;
  type: "visit" | "diagnosis" | "procedure" | "lab" | "medication" | "emergency";
  title: string;
  description: string;
  doctor?: string;
  notes?: string;
};

export type LabResult = {
  id: string;
  date: string;
  testName: string;
  value: number;
  unit: string;
  normalRange: string;
  status: "normal" | "high" | "low" | "critical";
};

export type Patient = {
  id: string;
  name: string;
  age: number;
  gender: string;
  bloodType: string;
  condition: string;
  lastVisit: string;
  status: "stable" | "critical" | "recovering";
  email: string;
  phone: string;
  address: string;
  emergencyContact: {
    name: string;
    relationship: string;
    phone: string;
  };
  allergies: string[];
  chronicConditions: string[];
  currentMedications: string[];
  vitals: VitalReading[];
  medicalHistory: MedicalHistoryEntry[];
  labResults: LabResult[];
  insuranceProvider?: string;
  insuranceId?: string;
};


// Generate realistic vital readings over time
const generateVitals = (
  baselineBP: number,
  baselineHR: number,
  condition: string,
  months: number = 6
): VitalReading[] => {
  const vitals: VitalReading[] = [];
  const days = months * 30;
  
  for (let i = days; i >= 0; i -= 7) {
    const date = format(subDays(new Date(), i), "yyyy-MM-dd");
    const variation = Math.random() * 10 - 5;
    
    let systolic = baselineBP + variation;
    let diastolic = (baselineBP - 40) + variation;
    let heartRate = baselineHR + (Math.random() * 10 - 5);
    let glucose = condition.includes("Diabetes") ? 120 + Math.random() * 60 : undefined;
    
    // Add condition-specific variations
    if (condition.includes("Hypertension")) {
      systolic += 10;
      diastolic += 5;
    }
    
    vitals.push({
      date,
      bloodPressureSystolic: Math.round(systolic),
      bloodPressureDiastolic: Math.round(diastolic),
      heartRate: Math.round(heartRate),
      temperature: 36.5 + Math.random() * 1,
      weight: 70 + Math.random() * 5,
      glucose: glucose ? Math.round(glucose) : undefined,
      oxygenSaturation: 95 + Math.random() * 5,
    });
  }
  
  return vitals;
};

// Mock Patients Data
export const mockPatients: Patient[] = [
  {
    id: "P001",
    name: "John Doe",
    age: 45,
    gender: "Male",
    bloodType: "O+",
    condition: "Hypertension",
    lastVisit: format(subDays(new Date(), 7), "yyyy-MM-dd"),
    status: "stable",
    email: "john.doe@email.com",
    phone: "+1 (555) 123-4567",
    address: "123 Main St, New York, NY 10001",
    emergencyContact: {
      name: "Jane Doe",
      relationship: "Spouse",
      phone: "+1 (555) 123-4568",
    },
    allergies: ["Penicillin", "Peanuts"],
    chronicConditions: ["Hypertension", "High Cholesterol"],
    currentMedications: ["Lisinopril 10mg", "Atorvastatin 20mg"],
    vitals: generateVitals(145, 78, "Hypertension", 6),
    medicalHistory: [
      {
        id: "H001",
        date: format(subDays(new Date(), 7), "yyyy-MM-dd"),
        type: "visit",
        title: "Routine Checkup",
        description: "Blood pressure monitoring and medication review",
        doctor: "Dr. Sarah Johnson",
        notes: "BP slightly elevated. Continue current medication.",
      },
      {
        id: "H002",
        date: format(subMonths(new Date(), 2), "yyyy-MM-dd"),
        type: "lab",
        title: "Blood Work",
        description: "Complete metabolic panel and lipid profile",
        doctor: "Dr. Sarah Johnson",
        notes: "Cholesterol levels improving with medication.",
      },
      {
        id: "H003",
        date: format(subMonths(new Date(), 6), "yyyy-MM-dd"),
        type: "diagnosis",
        title: "Hypertension Diagnosis",
        description: "Diagnosed with Stage 1 Hypertension",
        doctor: "Dr. Sarah Johnson",
        notes: "Started on Lisinopril 10mg daily.",
      },
    ],
    labResults: [
      {
        id: "L001",
        date: format(subMonths(new Date(), 2), "yyyy-MM-dd"),
        testName: "Total Cholesterol",
        value: 195,
        unit: "mg/dL",
        normalRange: "<200",
        status: "normal",
      },
      {
        id: "L002",
        date: format(subMonths(new Date(), 2), "yyyy-MM-dd"),
        testName: "LDL Cholesterol",
        value: 115,
        unit: "mg/dL",
        normalRange: "<100",
        status: "high",
      },
      {
        id: "L003",
        date: format(subMonths(new Date(), 2), "yyyy-MM-dd"),
        testName: "HDL Cholesterol",
        value: 55,
        unit: "mg/dL",
        normalRange: ">40",
        status: "normal",
      },
    ],
    insuranceProvider: "Blue Cross Blue Shield",
    insuranceId: "BCBS-123456789",
  },
  {
    id: "P002",
    name: "Jane Smith",
    age: 32,
    gender: "Female",
    bloodType: "A+",
    condition: "Diabetes Type 2",
    lastVisit: format(subDays(new Date(), 3), "yyyy-MM-dd"),
    status: "recovering",
    email: "jane.smith@email.com",
    phone: "+1 (555) 234-5678",
    address: "456 Oak Ave, Los Angeles, CA 90001",
    emergencyContact: {
      name: "Robert Smith",
      relationship: "Father",
      phone: "+1 (555) 234-5679",
    },
    allergies: ["Sulfa drugs"],
    chronicConditions: ["Diabetes Type 2", "Obesity"],
    currentMedications: ["Metformin 500mg", "Insulin Glargine"],
    vitals: generateVitals(125, 72, "Diabetes Type 2", 6),
    medicalHistory: [
      {
        id: "H004",
        date: format(subDays(new Date(), 3), "yyyy-MM-dd"),
        type: "visit",
        title: "Diabetes Management",
        description: "Blood glucose monitoring and insulin adjustment",
        doctor: "Dr. Michael Chen",
        notes: "Glucose levels improving. Continue current regimen.",
      },
      {
        id: "H005",
        date: format(subMonths(new Date(), 1), "yyyy-MM-dd"),
        type: "lab",
        title: "HbA1c Test",
        description: "3-month average blood sugar test",
        doctor: "Dr. Michael Chen",
        notes: "HbA1c at 7.2%, showing improvement.",
      },
    ],
    labResults: [
      {
        id: "L004",
        date: format(subMonths(new Date(), 1), "yyyy-MM-dd"),
        testName: "HbA1c",
        value: 7.2,
        unit: "%",
        normalRange: "<5.7",
        status: "high",
      },
      {
        id: "L005",
        date: format(subMonths(new Date(), 1), "yyyy-MM-dd"),
        testName: "Fasting Glucose",
        value: 135,
        unit: "mg/dL",
        normalRange: "70-100",
        status: "high",
      },
    ],
    insuranceProvider: "Aetna",
    insuranceId: "AET-987654321",
  },

  {
    id: "P003",
    name: "Michael Brown",
    age: 58,
    gender: "Male",
    bloodType: "B+",
    condition: "Cardiac Arrhythmia",
    lastVisit: format(subDays(new Date(), 1), "yyyy-MM-dd"),
    status: "critical",
    email: "michael.brown@email.com",
    phone: "+1 (555) 345-6789",
    address: "789 Pine Rd, Chicago, IL 60601",
    emergencyContact: {
      name: "Lisa Brown",
      relationship: "Wife",
      phone: "+1 (555) 345-6790",
    },
    allergies: ["Aspirin", "Latex"],
    chronicConditions: ["Cardiac Arrhythmia", "Coronary Artery Disease"],
    currentMedications: ["Warfarin 5mg", "Metoprolol 50mg", "Aspirin 81mg"],
    vitals: generateVitals(135, 95, "Cardiac Arrhythmia", 6),
    medicalHistory: [
      {
        id: "H006",
        date: format(subDays(new Date(), 1), "yyyy-MM-dd"),
        type: "emergency",
        title: "Irregular Heartbeat Episode",
        description: "Patient experienced palpitations and dizziness",
        doctor: "Dr. Emily Rodriguez",
        notes: "ECG shows atrial fibrillation. Admitted for observation.",
      },
      {
        id: "H007",
        date: format(subMonths(new Date(), 3), "yyyy-MM-dd"),
        type: "procedure",
        title: "Cardiac Catheterization",
        description: "Diagnostic procedure to examine heart vessels",
        doctor: "Dr. Emily Rodriguez",
        notes: "Moderate blockage found. Medical management recommended.",
      },
    ],
    labResults: [
      {
        id: "L006",
        date: format(subDays(new Date(), 1), "yyyy-MM-dd"),
        testName: "Troponin",
        value: 0.08,
        unit: "ng/mL",
        normalRange: "<0.04",
        status: "high",
      },
      {
        id: "L007",
        date: format(subDays(new Date(), 1), "yyyy-MM-dd"),
        testName: "BNP",
        value: 450,
        unit: "pg/mL",
        normalRange: "<100",
        status: "critical",
      },
    ],
    insuranceProvider: "UnitedHealthcare",
    insuranceId: "UHC-456789123",
  },
  {
    id: "P004",
    name: "Sarah Johnson",
    age: 28,
    gender: "Female",
    bloodType: "AB-",
    condition: "Asthma",
    lastVisit: format(subDays(new Date(), 14), "yyyy-MM-dd"),
    status: "stable",
    email: "sarah.johnson@email.com",
    phone: "+1 (555) 456-7890",
    address: "321 Elm St, Boston, MA 02101",
    emergencyContact: {
      name: "David Johnson",
      relationship: "Brother",
      phone: "+1 (555) 456-7891",
    },
    allergies: ["Dust mites", "Pollen", "Pet dander"],
    chronicConditions: ["Asthma", "Seasonal Allergies"],
    currentMedications: ["Albuterol Inhaler", "Fluticasone Inhaler", "Montelukast 10mg"],
    vitals: generateVitals(118, 68, "Asthma", 6),
    medicalHistory: [
      {
        id: "H008",
        date: format(subDays(new Date(), 14), "yyyy-MM-dd"),
        type: "visit",
        title: "Asthma Control Assessment",
        description: "Routine asthma management and inhaler technique review",
        doctor: "Dr. Amanda Lee",
        notes: "Well controlled. Continue current medications.",
      },
    ],
    labResults: [
      {
        id: "L008",
        date: format(subMonths(new Date(), 3), "yyyy-MM-dd"),
        testName: "Peak Flow",
        value: 420,
        unit: "L/min",
        normalRange: "400-500",
        status: "normal",
      },
    ],
    insuranceProvider: "Cigna",
    insuranceId: "CIG-789123456",
  },
  {
    id: "P005",
    name: "Robert Wilson",
    age: 65,
    gender: "Male",
    bloodType: "O-",
    condition: "Chronic Kidney Disease",
    lastVisit: format(subDays(new Date(), 5), "yyyy-MM-dd"),
    status: "recovering",
    email: "robert.wilson@email.com",
    phone: "+1 (555) 567-8901",
    address: "654 Maple Dr, Houston, TX 77001",
    emergencyContact: {
      name: "Mary Wilson",
      relationship: "Wife",
      phone: "+1 (555) 567-8902",
    },
    allergies: ["Iodine contrast"],
    chronicConditions: ["Chronic Kidney Disease Stage 3", "Hypertension", "Diabetes Type 2"],
    currentMedications: ["Lisinopril 20mg", "Metformin 1000mg", "Furosemide 40mg"],
    vitals: generateVitals(140, 75, "Chronic Kidney Disease", 6),
    medicalHistory: [
      {
        id: "H009",
        date: format(subDays(new Date(), 5), "yyyy-MM-dd"),
        type: "visit",
        title: "Nephrology Follow-up",
        description: "Kidney function monitoring and medication adjustment",
        doctor: "Dr. James Park",
        notes: "eGFR stable at 45. Continue current treatment.",
      },
    ],
    labResults: [
      {
        id: "L009",
        date: format(subDays(new Date(), 5), "yyyy-MM-dd"),
        testName: "Creatinine",
        value: 1.8,
        unit: "mg/dL",
        normalRange: "0.7-1.3",
        status: "high",
      },
      {
        id: "L010",
        date: format(subDays(new Date(), 5), "yyyy-MM-dd"),
        testName: "eGFR",
        value: 45,
        unit: "mL/min/1.73m²",
        normalRange: ">60",
        status: "low",
      },
    ],
    insuranceProvider: "Medicare",
    insuranceId: "MED-321654987",
  },
];

// Mock Appointments
export const mockAppointments = [
  {
    id: "A001",
    patientId: "P001",
    patientName: "John Doe",
    date: format(new Date(), "yyyy-MM-dd"),
    time: "10:00 AM",
    type: "Follow-up",
    status: "scheduled" as const,
    doctor: "Dr. Sarah Johnson",
    reason: "Blood pressure check",
  },
  {
    id: "A002",
    patientId: "P002",
    patientName: "Jane Smith",
    date: format(new Date(), "yyyy-MM-dd"),
    time: "2:30 PM",
    type: "Consultation",
    status: "scheduled" as const,
    doctor: "Dr. Michael Chen",
    reason: "Diabetes management",
  },
  {
    id: "A003",
    patientId: "P004",
    patientName: "Sarah Johnson",
    date: format(subDays(new Date(), -2), "yyyy-MM-dd"),
    time: "11:00 AM",
    type: "Follow-up",
    status: "scheduled" as const,
    doctor: "Dr. Amanda Lee",
    reason: "Asthma control",
  },
];

// Mock Prescriptions
export const mockPrescriptions = [
  {
    id: "RX001",
    patientId: "P001",
    patientName: "John Doe",
    medication: "Lisinopril",
    dosage: "10mg",
    frequency: "Once daily",
    duration: "90 days",
    prescribedDate: format(subMonths(new Date(), 3), "yyyy-MM-dd"),
    doctor: "Dr. Sarah Johnson",
  },
  {
    id: "RX002",
    patientId: "P002",
    patientName: "Jane Smith",
    medication: "Metformin",
    dosage: "500mg",
    frequency: "Twice daily",
    duration: "90 days",
    prescribedDate: format(subMonths(new Date(), 2), "yyyy-MM-dd"),
    doctor: "Dr. Michael Chen",
  },
  {
    id: "RX003",
    patientId: "P003",
    patientName: "Michael Brown",
    medication: "Warfarin",
    dosage: "5mg",
    frequency: "Once daily",
    duration: "Ongoing",
    prescribedDate: format(subMonths(new Date(), 6), "yyyy-MM-dd"),
    doctor: "Dr. Emily Rodriguez",
  },
];
