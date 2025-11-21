# MediCare AI - Medical Patient Management System

An AI-powered medical patient management system built with CopilotKit and Google Gemini, featuring comprehensive healthcare analytics, patient records, appointments, prescriptions, and intelligent medical assistance.

## 🏥 Features

### Patient Management
- ✅ Add and manage patient records
- ✅ Search patients by name or ID
- ✅ Track patient status (stable, critical, recovering)
- ✅ View patient history and conditions

### Appointment Scheduling
- ✅ Schedule appointments with AI assistance
- ✅ View upcoming appointments
- ✅ Track appointment types (consultation, follow-up, emergency)
- ✅ Appointment status management

### Prescription Management
- ✅ Add and track prescriptions
- ✅ Medication dosage calculations
- ✅ Drug interaction checking
- ✅ Prescription history

### Medical Reports
- ✅ Generate medical reports (lab results, diagnosis, treatment plans)
- ✅ Report history and tracking
- ✅ AI-assisted report generation

### Healthcare Analytics
- ✅ Real-time patient statistics
- ✅ Appointment tracking
- ✅ Critical case monitoring
- ✅ Prescription analytics

### AI Medical Assistant
- ✅ Symptom analysis and diagnosis suggestions
- ✅ Drug interaction checking
- ✅ BMI calculations
- ✅ Medical test recommendations
- ✅ Medication information
- ✅ Emergency protocols
- ✅ Natural language queries

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- Python 3.11+
- Google API Key (for Gemini)

### Installation

1. **Clone or create the project**
```bash
mkdir medical-copilot-app
cd medical-copilot-app
```

2. **Install Node.js dependencies**
```bash
npm install
```

3. **Setup Python environment**
```bash
cd agent
python3.11 -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate
pip install -r requirements.txt
cd ..
```

4. **Configure environment variables**
```bash
# Create .env file in agent directory
echo "GOOGLE_API_KEY=your-google-api-key-here" > agent/.env
```

Get your Google API key from: https://makersuite.google.com/app/apikey

5. **Run the application**
```bash
npm run dev
```

This will start:
- Frontend UI on http://localhost:3000
- Backend Agent on http://localhost:8123

## 📖 Usage

### Using the AI Assistant

The AI assistant can help you with various tasks. Try these commands:

**Schedule Appointments:**
```
"Schedule an appointment for John Doe tomorrow at 2 PM for a follow-up"
"Book Sarah Johnson for a consultation on Nov 25 at 10 AM"
```

**Search Patients:**
```
"Find patient John Doe"
"Search for patient P001"
"Show me all patients with diabetes"
```

**Add New Patients:**
```
"Add a new patient: Sarah Johnson, 28 years old, female, with asthma"
"Register patient Michael Brown, 45, male, hypertension"
```

**Generate Reports:**
```
"Generate a lab results report for Jane Smith showing normal blood work"
"Create a diagnosis report for John Doe"
```

**Manage Prescriptions:**
```
"Add prescription for John Doe: Metformin 500mg twice daily for 30 days"
"Prescribe Lisinopril 10mg once daily for Jane Smith"
```

**Medical Queries:**
```
"What are the symptoms of diabetes?"
"Check drug interactions between Warfarin and Aspirin"
"Calculate BMI for 70kg weight and 175cm height"
"What tests should be done for thyroid issues?"
"Tell me about Metformin medication"
```

**Emergency Protocols:**
```
"What's the protocol for cardiac arrest?"
"Emergency procedure for stroke"
"How to handle severe bleeding?"
```

**Analytics:**
```
"Show me current analytics"
"How many patients do we have?"
"What's the status of appointments today?"
```

## 🏗️ Project Structure

```
medical-copilot-app/
├── app/
│   ├── api/
│   │   └── copilotkit/
│   │       └── route.ts          # CopilotKit API endpoint
│   ├── layout.tsx                 # Root layout with CopilotKit provider
│   ├── page.tsx                   # Main dashboard
│   └── globals.css                # Global styles
├── agent/
│   ├── agent.py                   # Medical AI agent with Gemini
│   ├── requirements.txt           # Python dependencies
│   ├── langgraph.json            # LangGraph configuration
│   └── .env                       # API keys (create this)
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.ts
```

## 🛠️ Technology Stack

### Frontend
- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **CopilotKit** - AI integration
- **Lucide React** - Icons
- **date-fns** - Date formatting

### Backend
- **Python 3.11+** - Runtime
- **LangGraph** - Agent orchestration
- **LangChain** - LLM framework
- **Google Gemini 2.0 Flash** - AI model
- **FastAPI** - API framework

## 🔧 Configuration

### Changing AI Model

Edit `agent/agent.py`:

```python
model = ChatGoogleGenerativeAI(
    model="models/gemini-2.5-pro",  # Change to gemini-2.5-pro for better quality
    convert_system_message_to_human=True,
    temperature=0.3,
)
```

Available models:
- `models/gemini-2.0-flash` - Fast and efficient (default)
- `models/gemini-2.5-pro` - Higher quality, slower
- `models/gemini-2.5-flash` - Balanced performance

### Customizing Medical Tools

Add new medical tools in `agent/agent.py`:

```python
@tool
def your_custom_tool(parameter: str) -> str:
    """Tool description for the AI"""
    # Your logic here
    return "Result"

# Add to backend_tools list
backend_tools = [
    diagnose_symptoms,
    check_drug_interactions,
    your_custom_tool,  # Add here
]
```

### Adding Frontend Actions

Add new actions in `app/page.tsx`:

```typescript
useCopilotAction({
  name: "yourAction",
  description: "What this action does",
  parameters: [
    { name: "param", type: "string", required: true }
  ],
  handler: ({ param }) => {
    // Your logic
  },
});
```

## 🔒 Security & Compliance

### HIPAA Considerations

This is a demo application. For production use with real patient data:

1. **Encryption**: Implement end-to-end encryption for patient data
2. **Authentication**: Add proper user authentication (NextAuth.js, Clerk)
3. **Authorization**: Implement role-based access control
4. **Audit Logs**: Track all data access and modifications
5. **Data Storage**: Use HIPAA-compliant databases (encrypted)
6. **API Security**: Implement rate limiting and API authentication
7. **Compliance**: Consult with legal team for HIPAA compliance

### Data Privacy

- Never store real patient data in development
- Use anonymized test data
- Implement proper data retention policies
- Add consent management

## 📊 Available Medical Tools

### Backend Tools (AI Agent)

1. **diagnose_symptoms** - Analyze symptoms and suggest diagnoses
2. **check_drug_interactions** - Check medication interactions
3. **calculate_bmi** - Calculate Body Mass Index
4. **recommend_tests** - Suggest medical tests for conditions
5. **medication_information** - Get drug information
6. **calculate_medication_dosage** - Calculate dosages by weight
7. **emergency_protocol** - Provide emergency procedures

### Frontend Actions (UI Integration)

1. **scheduleAppointment** - Schedule patient appointments
2. **searchPatient** - Search patient records
3. **addPatient** - Add new patients
4. **generateReport** - Create medical reports
5. **addPrescription** - Add prescriptions
6. **updatePatientStatus** - Update patient status
7. **getAnalytics** - Get system analytics

## 🐛 Troubleshooting

### Agent not connecting

```bash
# Check if agent is running
curl http://localhost:8123/ok

# Should return: {"ok":true}
```

### Python version issues

```bash
# Check Python version
python3.11 --version

# Recreate virtual environment
cd agent
rm -rf .venv
python3.11 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

### Port already in use

```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Kill process on port 8123
lsof -ti:8123 | xargs kill -9
```

### Google API errors

- Verify your API key is correct in `agent/.env`
- Check API quota at https://console.cloud.google.com
- Ensure Gemini API is enabled

## 🚀 Deployment

### Vercel (Frontend) + LangSmith (Agent)

1. **Deploy Frontend:**
```bash
npm install -g vercel
vercel
```

2. **Set environment variables in Vercel:**
- `LANGGRAPH_DEPLOYMENT_URL`
- `GOOGLE_API_KEY`

3. **Deploy Agent to LangSmith:**
```bash
cd agent
langgraph deploy
```

### Docker Deployment

```bash
# Build and run with Docker Compose
docker-compose up -d
```

## 📝 Development Scripts

```bash
# Start both UI and agent
npm run dev

# Start UI only
npm run dev:ui

# Start agent only
npm run dev:agent

# Build for production
npm run build

# Start production server
npm start
```

## 🤝 Contributing

This is a demo project. Feel free to:
- Add more medical tools
- Improve UI/UX
- Add database integration
- Implement authentication
- Add more analytics features

## ⚠️ Disclaimer

**This is a demonstration application for educational purposes only.**

- Not intended for actual medical use
- AI suggestions are not medical advice
- Always consult licensed healthcare professionals
- Do not use with real patient data without proper security measures
- Ensure HIPAA compliance before production use

## 📚 Resources

- [CopilotKit Documentation](https://docs.copilotkit.ai)
- [LangGraph Documentation](https://langchain-ai.github.io/langgraph/)
- [Google Gemini API](https://ai.google.dev/docs)
- [Next.js Documentation](https://nextjs.org/docs)

## 📄 License

MIT License - Feel free to use for learning and development.

---

**Built with ❤️ using CopilotKit + Google Gemini**
