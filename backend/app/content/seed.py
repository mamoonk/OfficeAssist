from datetime import datetime, timezone
from sqlalchemy.orm import Session

from app.models.models import (
    Course, Module, Lesson, Question, QuestionOption,
    FlashcardDeck, Flashcard, Simulation,
)


def seed_if_empty(db: Session) -> None:
    if db.query(Course).first():
        return

    now = datetime.now(timezone.utc)

    course = Course(
        slug="moa-foundations",
        title="Medical Office Assistant Foundations",
        summary="Build the core knowledge and practical skills needed for entry-level medical office work and certification preparation.",
        level="Beginner",
        estimated_minutes=180,
        status="published",
        sort_order=1,
        published_at=now,
    )
    db.add(course)
    db.flush()

    # Module 1
    m1 = Module(course_id=course.id, title="Healthcare Foundations", summary="Understand the healthcare setting, office roles, and medical terminology basics.", sort_order=1, status="published")
    m2 = Module(course_id=course.id, title="Communication & Professionalism", summary="Learn patient-centered communication, telephone etiquette, and professional behavior.", sort_order=2, status="published")
    m3 = Module(course_id=course.id, title="Scheduling & Patient Encounters", summary="Handle appointments, registration, and everyday front-desk workflows.", sort_order=3, status="published")
    db.add_all([m1, m2, m3])
    db.flush()

    lessons = [
        Lesson(
            module_id=m1.id, slug="medical-office-role", sort_order=1, estimated_minutes=12,
            title="The Medical Office Assistant Role",
            summary="What an MOA does, where they work, and how they support the care team.",
            learning_objectives=[
                "Describe common responsibilities of a medical office assistant.",
                "Identify healthcare settings where MOAs work.",
                "Explain professional boundaries for administrative staff.",
            ],
            body_json=[
                {"type":"heading","level":2,"text":"What a Medical Office Assistant Does"},
                {"type":"paragraph","text":"A medical office assistant (MOA) supports the daily operations of a healthcare practice. While clinical staff focus on patient care, the MOA helps the office run smoothly by managing information, communication, and administrative workflows."},
                {"type":"list","style":"ul","items":[
                    "Greeting patients and managing check-in/check-out",
                    "Scheduling appointments and coordinating referrals",
                    "Answering phones and routing messages",
                    "Maintaining patient records and filing documents",
                    "Verifying insurance information and collecting payments",
                    "Supporting billing and basic office operations",
                ]},
                {"type":"heading","level":2,"text":"Where MOAs Work"},
                {"type":"paragraph","text":"MOAs work in many settings, including family practices, specialty clinics, urgent care centers, outpatient departments, and community health offices. The exact duties vary by workplace, but the core skills—organization, communication, accuracy, and confidentiality—are consistent."},
                {"type":"callout","variant":"key-term","title":"Professional boundary","text":"An MOA's role is administrative. MOAs should not diagnose conditions, interpret test results, or provide medical treatment advice. When a patient asks for clinical guidance, the MOA should follow office protocol and route the request to the appropriate clinical staff."},
                {"type":"heading","level":2,"text":"Professional Qualities"},
                {"type":"list","style":"ul","items":[
                    "Dependability and punctuality",
                    "Respect for privacy and confidentiality",
                    "Clear, courteous communication",
                    "Attention to detail",
                    "Ability to prioritize tasks in a busy environment",
                ]},
                {"type":"paragraph","text":"These qualities build patient trust and help the healthcare team work safely and efficiently."},
            ],
        ),
        Lesson(
            module_id=m1.id, slug="medical-terminology-basics", sort_order=2, estimated_minutes=15,
            title="Medical Terminology Basics",
            summary="Learn how prefixes, roots, and suffixes help you understand common medical terms.",
            learning_objectives=[
                "Break a medical term into prefix, root, and suffix.",
                "Recognize common prefixes and suffixes used in medical offices.",
                "Use terminology carefully and accurately in administrative tasks.",
            ],
            body_json=[
                {"type":"heading","level":2,"text":"Why Terminology Matters"},
                {"type":"paragraph","text":"Medical offices use specialized terms in schedules, referrals, records, and messages. Understanding common terminology helps you communicate clearly and avoid errors."},
                {"type":"heading","level":2,"text":"Word Parts"},
                {"type":"paragraph","text":"Many medical terms are built from three parts:"},
                {"type":"list","style":"ul","items":[
                    "Prefix: appears at the beginning (example: hyper- = above/excessive)",
                    "Root: the main meaning (example: cardi = heart)",
                    "Suffix: appears at the end (example: -itis = inflammation)",
                ]},
                {"type":"callout","variant":"key-term","title":"Example","text":"Hypertension can be understood by parts: hyper- (high) + tension (pressure) = high blood pressure. Not every term breaks down perfectly, but word parts are a useful starting point."},
                {"type":"heading","level":2,"text":"Common Examples"},
                {"type":"table","headers":["Term/Part","Meaning","Example"],"rows":[
                    ["brady-","slow","bradycardia (slow heart rate)"],
                    ["tachy-","fast","tachycardia (fast heart rate)"],
                    ["-ology","study of","dermatology (study of skin)"],
                    ["-ectomy","surgical removal","appendectomy"],
                    ["pre-","before","prenatal"],
                    ["post-","after","postoperative"],
                ]},
                {"type":"heading","level":2,"text":"Safe Use"},
                {"type":"paragraph","text":"If you are unsure about a term in a message or document, verify it using approved office resources or ask a supervisor. Never guess when accuracy affects patient care or records."},
            ],
        ),
        Lesson(
            module_id=m2.id, slug="telephone-etiquette", sort_order=1, estimated_minutes=12,
            title="Telephone Etiquette and Message Taking",
            summary="Handle calls professionally, gather the right information, and route messages safely.",
            learning_objectives=[
                "Use a professional telephone greeting.",
                "Collect key information when taking a message.",
                "Identify when a call should be escalated urgently per office protocol.",
            ],
            body_json=[
                {"type":"heading","level":2,"text":"First Impressions"},
                {"type":"paragraph","text":"The telephone is often a patient's first contact with the practice. A calm, clear, and courteous approach builds confidence and reduces confusion."},
                {"type":"heading","level":2,"text":"Professional Call Structure"},
                {"type":"list","style":"ol","items":[
                    "Answer promptly and identify the practice and yourself.",
                    "Listen carefully without interrupting.",
                    "Confirm the caller's identity using office-approved verification steps.",
                    "Document the reason for the call and key details.",
                    "Explain next steps and close politely.",
                ]},
                {"type":"callout","variant":"key-term","title":"Example greeting","text":"\"Good morning, Northview Family Clinic, this is Alex speaking. How may I help you?\""},
                {"type":"heading","level":2,"text":"Taking a Complete Message"},
                {"type":"list","style":"ul","items":[
                    "Caller's full name and callback number",
                    "Date and time of call",
                    "Who the message is for",
                    "Clear summary of the request",
                    "Any relevant appointment or account reference (using approved identifiers)",
                    "Your name/initials",
                ]},
                {"type":"heading","level":2,"text":"Urgent Calls"},
                {"type":"paragraph","text":"Follow office protocol for urgent or emergency situations. If a caller describes a medical emergency, follow the practice's emergency procedure immediately. Do not guess or provide clinical advice."},
            ],
        ),
        Lesson(
            module_id=m3.id, slug="appointment-scheduling", sort_order=1, estimated_minutes=14,
            title="Appointment Scheduling Basics",
            summary="Schedule, confirm, and manage appointments accurately and respectfully.",
            learning_objectives=[
                "Identify common appointment types.",
                "Collect the information needed to schedule an appointment.",
                "Handle rescheduling and cancellations professionally.",
            ],
            body_json=[
                {"type":"heading","level":2,"text":"Scheduling Matters"},
                {"type":"paragraph","text":"Accurate scheduling keeps the clinic flow organized, reduces wait times, and helps patients get the care they need. Errors can lead to delays, missed visits, and frustration."},
                {"type":"heading","level":2,"text":"Information to Collect"},
                {"type":"list","style":"ul","items":[
                    "Patient name (and preferred name if applicable)",
                    "Date of birth or approved identifier for verification",
                    "Contact number",
                    "Reason for visit (as appropriate to collect)",
                    "Provider or service requested",
                    "Scheduling preferences and availability",
                ]},
                {"type":"heading","level":2,"text":"Common Appointment Types"},
                {"type":"table","headers":["Type","Description"],"rows":[
                    ["New patient","First visit; usually needs extra time and registration"],
                    ["Follow-up","Return visit for ongoing care"],
                    ["Same-day/urgent","Needs prompt attention per office policy"],
                    ["Telehealth","Virtual visit; confirm technology/access needs"],
                    ["Procedure","May require preparation instructions from clinical staff"],
                ]},
                {"type":"callout","variant":"key-term","title":"Good practice","text":"Repeat the appointment date, time, provider, and location back to the patient before ending the call or visit. This simple step prevents many scheduling errors."},
                {"type":"heading","level":2,"text":"Cancellations and No-Shows"},
                {"type":"paragraph","text":"Document cancellations according to policy, offer to reschedule, and use approved reminder procedures. Be respectful—patients may have valid barriers to attendance."},
            ],
        ),
    ]
    db.add_all(lessons)
    db.flush()

    # Questions
    def add_question(module, lesson, topic, difficulty, stem, options, correct, explanation, objective):
        q = Question(
            module_id=module.id, lesson_id=lesson.id if lesson else None, topic=topic,
            difficulty=difficulty, stem=stem, correct_answer_key=correct,
            explanation=explanation, learning_objective=objective, status="published", content_version=1,
        )
        db.add(q)
        db.flush()
        for i, (key, text) in enumerate(options):
            db.add(QuestionOption(question_id=q.id, option_key=key, option_text=text, sort_order=i))
        return q

    add_question(m1, lessons[0], "MOA Role", "introductory",
        "Which task is most appropriate for a medical office assistant?",
        [("A","Diagnosing a patient's condition based on symptoms"),("B","Scheduling a follow-up appointment and verifying contact information"),("C","Interpreting laboratory results for a patient"),("D","Changing a patient's medication dose")],
        "B","Scheduling and verifying patient information are core administrative MOA responsibilities. Diagnosis, test interpretation, and medication changes are clinical tasks outside the MOA role.",
        "Identify appropriate administrative responsibilities for an MOA.")

    add_question(m1, lessons[0], "MOA Role", "introductory",
        "A patient asks the front desk to explain what their lab results mean. What is the best response?",
        [("A","Give your best interpretation so the patient feels reassured"),("B","Tell the patient results are never shared"),("C","Follow office protocol and route the question to the appropriate clinical staff"),("D","Ignore the request and move to the next patient")],
        "C","MOAs should not interpret clinical results. The safest and most professional action is to follow office protocol and connect the patient with clinical staff who can address the results.",
        "Apply professional boundaries in patient interactions.")

    add_question(m1, lessons[1], "Medical Terminology", "introductory",
        "In the term 'bradycardia,' the prefix 'brady-' means:",
        [("A","Fast"),("B","Slow"),("C","Heart"),("D","Inflammation")],
        "B","The prefix brady- means slow. Bradycardia refers to a slower-than-expected heart rate.",
        "Recognize common medical prefixes.")

    add_question(m1, lessons[1], "Medical Terminology", "introductory",
        "Which word part usually appears at the end of a medical term and modifies its meaning?",
        [("A","Root"),("B","Prefix"),("C","Suffix"),("D","Abbreviation")],
        "C","A suffix appears at the end of a term and modifies meaning, such as -itis (inflammation) or -ectomy (surgical removal).",
        "Identify the parts of a medical term.")

    add_question(m1, lessons[1], "Medical Terminology", "intermediate",
        "A schedule note says 'postoperative follow-up.' What does 'postoperative' most nearly mean?",
        [("A","Before an operation"),("B","During an operation"),("C","After an operation"),("D","Instead of an operation")],
        "C","The prefix post- means after, so postoperative means after an operation/surgery.",
        "Use prefixes to interpret common medical terms.")

    add_question(m2, lessons[2], "Telephone Etiquette", "introductory",
        "What is the best way to begin a professional call at a medical office?",
        [("A","Answer with 'Hello, please hold.'"),("B","Answer promptly and identify the practice and yourself"),("C","Wait for the caller to speak first"),("D","Answer with only your first name")],
        "B","A professional greeting identifies the practice and the staff member, which helps the caller know they reached the right place.",
        "Use a professional telephone greeting.")

    add_question(m2, lessons[2], "Telephone Etiquette", "introductory",
        "When taking a phone message, which information is MOST important to include?",
        [("A","The caller's favorite contact method only"),("B","A guess about the diagnosis"),("C","Caller name, callback number, date/time, and message summary"),("D","Only the caller's first name")],
        "C","A complete message includes who called, how to reach them, when they called, and a clear summary so staff can respond appropriately.",
        "Document complete and accurate telephone messages.")

    add_question(m2, lessons[2], "Telephone Etiquette", "intermediate",
        "A caller sounds upset and says they have been waiting for a callback. What should the MOA do first?",
        [("A","Argue that the office is very busy"),("B","Listen calmly, acknowledge the concern, and explain the next step per policy"),("C","Transfer the caller repeatedly until they hang up"),("D","Promise a specific callback time without checking")],
        "B","Calm listening and clear next steps de-escalate frustration. Promising an unconfirmed time or arguing can worsen the situation.",
        "Demonstrate professional communication during difficult calls.")

    add_question(m3, lessons[3], "Scheduling", "introductory",
        "Which detail should be repeated back to the patient before ending a scheduling call?",
        [("A","Only the provider's name"),("B","Appointment date, time, provider, and location"),("C","Only the patient's phone number"),("D","The clinic's full staff directory")],
        "B","Repeating key appointment details confirms accuracy and reduces no-shows and scheduling errors.",
        "Confirm appointment details accurately.")

    add_question(m3, lessons[3], "Scheduling", "introductory",
        "A new patient needs extra time for forms and registration. Which appointment type is MOST appropriate?",
        [("A","New patient visit"),("B","Routine follow-up with no intake"),("C","Lab pickup"),("D","Billing reminder call")],
        "A","New patient appointments usually require additional time for registration, history, and orientation to the practice.",
        "Select an appropriate appointment type.")

    add_question(m3, lessons[3], "Scheduling", "intermediate",
        "A patient calls to cancel an appointment for tomorrow. What should the MOA do?",
        [("A","Delete the appointment with no record"),("B","Document the cancellation per policy and offer to reschedule"),("C","Tell the patient they cannot cancel"),("D","Share the open slot with other patients by name")],
        "B","Cancellations should be documented according to policy and the patient should be offered a new appointment. Patient details must not be shared inappropriately.",
        "Handle cancellations and rescheduling professionally.")

    add_question(m2, lessons[2], "Privacy & Communication", "intermediate",
        "While confirming a caller's identity, what is the BEST practice?",
        [("A","Ask for full personal details loudly in the waiting room"),("B","Use office-approved verification steps and protect privacy"),("C","Skip verification if the caller sounds familiar"),("D","Post the caller's information on a shared note board")],
        "B","Identity verification should follow approved procedures while protecting confidentiality and avoiding unnecessary disclosure.",
        "Protect patient privacy during communication.")

    # Flashcards
    deck = FlashcardDeck(title="MOA Foundations", description="Key terms and concepts from Healthcare Foundations and front-office basics.", module_id=m1.id, status="published")
    db.add(deck)
    db.flush()
    cards = [
        ("MOA (Medical Office Assistant)", "An administrative professional who supports healthcare office operations such as scheduling, communication, records, and billing workflows."),
        ("Professional boundary", "The limit of an MOA's role; administrative staff should not diagnose, interpret clinical results, or provide treatment advice."),
        ("Prefix", "A word part at the beginning of a medical term that modifies meaning (e.g., brady- = slow)."),
        ("Suffix", "A word part at the end of a medical term that modifies meaning (e.g., -itis = inflammation)."),
        ("Root", "The main part of a medical term that carries its core meaning (e.g., cardi = heart)."),
        ("New patient appointment", "A first visit that often requires extra time for registration and intake."),
        ("Complete phone message", "A message that includes caller name, callback number, date/time, recipient, and a clear summary."),
        ("Verification", "Using office-approved steps to confirm identity before sharing or discussing protected information."),
    ]
    for front, back in cards:
        db.add(Flashcard(deck_id=deck.id, front_text=front, back_text=back, status="published"))

    # Simulation
    sim = Simulation(
        title="Appointment Scheduling Call",
        category="Scheduling",
        description="Practice handling a patient call to schedule a new appointment using professional communication.",
        status="published",
        scenario_json={
            "setting": "You are an MOA at Northview Family Clinic (fictional). A caller wants to schedule a first appointment.",
            "patient": {"name": "Jordan Lee (fictional)", "dob": "1990-04-12", "phone": "555-0134"},
            "steps": [
                {
                    "id": "s1",
                    "prompt": "The phone rings. What is the best opening?",
                    "options": [
                        {"id":"a","text":"Hello?"},
                        {"id":"b","text":"Good morning, Northview Family Clinic, this is Alex. How may I help you?"},
                        {"id":"c","text":"Clinic. Hold please."},
                        {"id":"d","text":"What's your problem?"}
                    ]
                },
                {
                    "id": "s2",
                    "prompt": "Jordan says, 'I need to see a doctor next week, I'm new.' What should you collect first?",
                    "options": [
                        {"id":"a","text":"Only their favorite appointment time"},
                        {"id":"b","text":"Their diagnosis and treatment history in detail"},
                        {"id":"c","text":"Their full name, contact info, and approved identifier for verification/scheduling"},
                        {"id":"d","text":"Ask them to call back after choosing a provider themselves"}
                    ]
                },
                {
                    "id": "s3",
                    "prompt": "You find an opening Tuesday at 9:30 AM with Dr. Patel. What is the best next step?",
                    "options": [
                        {"id":"a","text":"Book it silently and hang up"},
                        {"id":"b","text":"Repeat the date, time, provider, and location, then confirm the patient wants the appointment"},
                        {"id":"c","text":"Tell Jordan to arrive sometime Tuesday morning"},
                        {"id":"d","text":"Give another patient's appointment details as an example"}
                    ]
                },
                {
                    "id": "s4",
                    "prompt": "Before ending the call, what should you do?",
                    "options": [
                        {"id":"a","text":"Ask if they need anything else and provide any approved new-patient instructions"},
                        {"id":"b","text":"End the call immediately"},
                        {"id":"c","text":"Discuss other patients' schedules"},
                        {"id":"d","text":"Guess which insurance forms they will need without checking policy"}
                    ]
                }
            ]
        },
        rubric_json={
            "expected": {"s1":"b","s2":"c","s3":"b","s4":"a"},
            "feedback": {
                "s1": {"b":"Professional greeting identifies the practice and you.", "_default":"A clear, professional greeting builds trust and avoids confusion."},
                "s2": {"c":"Collecting identity/contact details is necessary for accurate scheduling.", "_default":"Start with key scheduling/verification details; avoid unnecessary clinical probing."},
                "s3": {"b":"Read-back confirms details and prevents errors.", "_default":"Always repeat appointment details before ending the interaction."},
                "s4": {"a":"Closing clearly and offering approved instructions supports a good patient experience.", "_default":"End with a clear summary and offer appropriate next-step help."}
            }
        },
    )
    db.add(sim)

    db.commit()
