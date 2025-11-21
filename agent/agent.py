"""
Medical AI Agent with Google Gemini
Handles patient management, appointments, prescriptions, and medical queries
"""

from typing import Any, List
from typing_extensions import Literal
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.messages import SystemMessage, BaseMessage
from langchain_core.runnables import RunnableConfig
from langchain.tools import tool
from langgraph.graph import StateGraph, END
from langgraph.types import Command
from langgraph.graph import MessagesState
from langgraph.prebuilt import ToolNode


class AgentState(MessagesState):
    """Medical agent state"""
    tools: List[Any] = []
    analytics: dict = {}


# Medical Knowledge Base Tools
@tool
def diagnose_symptoms(symptoms: str) -> str:
    """
    Analyze symptoms and provide possible diagnoses.
    This is a simplified version - in production, use real medical databases.
    """
    symptom_database = {
        "fever, cough, fatigue": "Possible: Common Cold, Flu, COVID-19. Recommend: Rest, hydration, consult doctor if symptoms worsen.",
        "chest pain, shortness of breath": "Possible: Cardiac issue, Anxiety, Respiratory infection. URGENT: Seek immediate medical attention.",
        "headache, nausea, dizziness": "Possible: Migraine, Dehydration, Inner ear issue. Recommend: Rest, hydration, monitor symptoms.",
        "abdominal pain, bloating": "Possible: Indigestion, IBS, Food intolerance. Recommend: Dietary changes, consult gastroenterologist.",
        "joint pain, stiffness": "Possible: Arthritis, Overuse injury, Autoimmune condition. Recommend: Anti-inflammatory medication, physical therapy.",
    }
    
    symptoms_lower = symptoms.lower()
    for key, diagnosis in symptom_database.items():
        if any(symptom.strip() in symptoms_lower for symptom in key.split(",")):
            return f"Symptom Analysis: {diagnosis}\n\n⚠️ DISCLAIMER: This is AI-generated information. Always consult a licensed healthcare professional for proper diagnosis."
    
    return "Unable to match symptoms. Please consult a healthcare professional for proper evaluation."


@tool
def check_drug_interactions(medications: str) -> str:
    """
    Check for potential drug interactions between medications.
    """
    # Simplified interaction database
    interactions = {
        ("warfarin", "aspirin"): "⚠️ HIGH RISK: Increased bleeding risk. Monitor closely.",
        ("metformin", "alcohol"): "⚠️ MODERATE RISK: May cause lactic acidosis. Limit alcohol intake.",
        ("lisinopril", "potassium"): "⚠️ MODERATE RISK: May cause hyperkalemia. Monitor potassium levels.",
        ("simvastatin", "grapefruit"): "⚠️ MODERATE RISK: Grapefruit increases drug levels. Avoid grapefruit.",
    }
    
    meds_lower = medications.lower()
    found_interactions = []
    
    for (drug1, drug2), warning in interactions.items():
        if drug1 in meds_lower and drug2 in meds_lower:
            found_interactions.append(f"{drug1.title()} + {drug2.title()}: {warning}")
    
    if found_interactions:
        return "Drug Interaction Check:\n\n" + "\n\n".join(found_interactions) + "\n\n⚠️ Always consult your pharmacist or doctor."
    
    return "No known interactions found in database. However, always verify with a pharmacist."


@tool
def calculate_bmi(weight_kg: float, height_cm: float) -> str:
    """
    Calculate Body Mass Index (BMI) and provide health category.
    """
    height_m = height_cm / 100
    bmi = weight_kg / (height_m ** 2)
    
    if bmi < 18.5:
        category = "Underweight"
        advice = "Consider consulting a nutritionist for healthy weight gain."
    elif 18.5 <= bmi < 25:
        category = "Normal weight"
        advice = "Maintain your current healthy lifestyle."
    elif 25 <= bmi < 30:
        category = "Overweight"
        advice = "Consider diet and exercise modifications."
    else:
        category = "Obese"
        advice = "Consult a healthcare provider for weight management plan."
    
    return f"BMI: {bmi:.1f}\nCategory: {category}\nAdvice: {advice}"


@tool
def recommend_tests(condition: str) -> str:
    """
    Recommend medical tests based on condition or symptoms.
    """
    test_recommendations = {
        "diabetes": "Recommended Tests:\n- Fasting Blood Glucose\n- HbA1c (Glycated Hemoglobin)\n- Oral Glucose Tolerance Test\n- Lipid Profile",
        "hypertension": "Recommended Tests:\n- Blood Pressure Monitoring (24-hour)\n- ECG (Electrocardiogram)\n- Echocardiogram\n- Kidney Function Tests\n- Lipid Profile",
        "thyroid": "Recommended Tests:\n- TSH (Thyroid Stimulating Hormone)\n- Free T4\n- Free T3\n- Thyroid Antibodies",
        "anemia": "Recommended Tests:\n- Complete Blood Count (CBC)\n- Iron Studies (Serum Iron, Ferritin, TIBC)\n- Vitamin B12 and Folate levels\n- Reticulocyte Count",
        "heart": "Recommended Tests:\n- ECG\n- Echocardiogram\n- Stress Test\n- Cardiac Enzymes (Troponin)\n- Lipid Profile",
    }
    
    condition_lower = condition.lower()
    for key, tests in test_recommendations.items():
        if key in condition_lower:
            return tests
    
    return "Please specify the condition for test recommendations. Common conditions: diabetes, hypertension, thyroid, anemia, heart."


@tool
def medication_information(drug_name: str) -> str:
    """
    Provide information about a medication including uses, dosage, and side effects.
    """
    medication_db = {
        "metformin": {
            "use": "Type 2 Diabetes management",
            "dosage": "500-2000mg daily, usually with meals",
            "side_effects": "Nausea, diarrhea, stomach upset, metallic taste",
            "warnings": "Avoid alcohol, monitor kidney function"
        },
        "lisinopril": {
            "use": "High blood pressure, heart failure",
            "dosage": "10-40mg once daily",
            "side_effects": "Dry cough, dizziness, headache",
            "warnings": "Monitor potassium levels, avoid in pregnancy"
        },
        "atorvastatin": {
            "use": "High cholesterol",
            "dosage": "10-80mg once daily",
            "side_effects": "Muscle pain, liver enzyme elevation",
            "warnings": "Avoid grapefruit, monitor liver function"
        },
        "omeprazole": {
            "use": "Acid reflux, stomach ulcers",
            "dosage": "20-40mg once daily before meals",
            "side_effects": "Headache, nausea, diarrhea",
            "warnings": "Long-term use may affect bone density"
        },
    }
    
    drug_lower = drug_name.lower()
    for drug, info in medication_db.items():
        if drug in drug_lower:
            return f"""Medication: {drug.title()}

Use: {info['use']}
Typical Dosage: {info['dosage']}
Common Side Effects: {info['side_effects']}
Warnings: {info['warnings']}

⚠️ This is general information. Always follow your doctor's prescription."""
    
    return f"Information for '{drug_name}' not found in database. Please consult a pharmacist or check drug reference guides."


@tool
def calculate_medication_dosage(weight_kg: float, drug: str, dosage_per_kg: float) -> str:
    """
    Calculate medication dosage based on patient weight.
    """
    total_dosage = weight_kg * dosage_per_kg
    return f"Calculated dosage for {drug}: {total_dosage:.2f}mg based on {weight_kg}kg body weight at {dosage_per_kg}mg/kg"


@tool
def emergency_protocol(emergency_type: str) -> str:
    """
    Provide emergency response protocols.
    """
    protocols = {
        "cardiac arrest": """🚨 CARDIAC ARREST PROTOCOL:
1. Call emergency services (911) immediately
2. Start CPR: 30 chest compressions, 2 rescue breaths
3. Use AED if available
4. Continue until help arrives
5. Do NOT leave patient alone""",
        
        "stroke": """🚨 STROKE PROTOCOL (FAST):
F - Face drooping
A - Arm weakness
S - Speech difficulty
T - Time to call 911

IMMEDIATE ACTIONS:
1. Call emergency services
2. Note time symptoms started
3. Keep patient calm and lying down
4. Do NOT give food or water""",
        
        "severe bleeding": """🚨 SEVERE BLEEDING PROTOCOL:
1. Call emergency services
2. Apply direct pressure with clean cloth
3. Elevate injured area above heart
4. Apply pressure bandage
5. Do NOT remove embedded objects""",
        
        "allergic reaction": """🚨 SEVERE ALLERGIC REACTION:
1. Call emergency services
2. Use EpiPen if available (inject into thigh)
3. Have patient lie down with legs elevated
4. Monitor breathing
5. Be prepared for CPR""",
    }
    
    emergency_lower = emergency_type.lower()
    for key, protocol in protocols.items():
        if key in emergency_lower:
            return protocol
    
    return "🚨 GENERAL EMERGENCY: Call emergency services (911) immediately. Stay calm and follow dispatcher instructions."


# Backend tools list
backend_tools = [
    diagnose_symptoms,
    check_drug_interactions,
    calculate_bmi,
    recommend_tests,
    medication_information,
    calculate_medication_dosage,
    emergency_protocol,
]

backend_tool_names = [tool.name for tool in backend_tools]


async def chat_node(state: AgentState, config: RunnableConfig) -> Command[Literal["tool_node", "__end__"]]:
    """
    Main chat node for medical agent.
    """
    
    # Initialize Gemini model
    model = ChatGoogleGenerativeAI(
        model="models/gemini-2.0-flash",
        convert_system_message_to_human=True,
        temperature=0.3,  # Lower temperature for more consistent medical responses
    )
    
    # Bind tools to the model
    model_with_tools = model.bind_tools(
        [
            *state.get("tools", []),  # Frontend tools
            *backend_tools,            # Backend medical tools
        ],
        parallel_tool_calls=False,
    )
    
    # Medical-specific system prompt
    system_message = SystemMessage(
        content="""You are MediCare AI, an advanced medical assistant for healthcare professionals.

Your capabilities:
- Schedule and manage patient appointments
- Search and manage patient records
- Generate medical reports and documentation
- Manage prescriptions and medications
- Analyze symptoms and provide diagnostic suggestions
- Check drug interactions
- Calculate BMI and medication dosages
- Provide emergency protocols
- Recommend medical tests

IMPORTANT GUIDELINES:
1. Always prioritize patient safety
2. Provide disclaimers for medical advice
3. Recommend consulting healthcare professionals for serious conditions
4. Be clear, concise, and professional
5. Handle sensitive medical information with care
6. For emergencies, immediately provide emergency protocols

Current Analytics: {analytics}

Be helpful, accurate, and maintain medical professionalism.""".format(
            analytics=state.get("analytics", {})
        )
    )
    
    # Get response from model
    response = await model_with_tools.ainvoke([
        system_message,
        *state["messages"],
    ], config)
    
    # Route to tool node if needed
    if route_to_tool_node(response):
        return Command(
            goto="tool_node",
            update={"messages": [response]}
        )
    
    # End conversation
    return Command(
        goto=END,
        update={"messages": [response]}
    )


def route_to_tool_node(response: BaseMessage):
    """Check if we need to execute backend tools."""
    tool_calls = getattr(response, "tool_calls", None)
    if not tool_calls:
        return False
    
    for tool_call in tool_calls:
        if tool_call.get("name") in backend_tool_names:
            return True
    return False


# Build the workflow graph
workflow = StateGraph(AgentState)
workflow.add_node("chat_node", chat_node)
workflow.add_node("tool_node", ToolNode(tools=backend_tools))
workflow.add_edge("tool_node", "chat_node")
workflow.set_entry_point("chat_node")

# Compile the graph
graph = workflow.compile()
