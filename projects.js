// Ordered slides and approved links. Paths are relative to index.html.
const projects = [
  {
    "slug": "smart-monitoring",
    "title": "Smart Monitoring Platform for Solar Panel Cleaning",
    "cover": "assets/smart-monitoring-01-overview.png",
    "summary": "A cloud dashboard connects readings from three sensors with cleaning events. Operators can review a cleaning cycle and use AI summaries to interpret changes.",
    "tags": [
      "ESP32",
      "FastAPI",
      "React",
      "LLM"
    ],
    "video": "assets/smart-monitoring-demo.mp4",
    "launch": {
      "label": "Try this project ↗",
      "url": "https://platforminterfaces-production.up.railway.app/dashboard"
    },
    "slides": [
      {
        "image": "assets/slides/smart-monitoring/01.png",
        "alt": "Smart Monitoring Platform",
        "transcript": "KFUPM senior capstone · IoT and cloud analytics Smart Monitoring Platform A cloud dashboard for monitoring a waterless solar-panel cleaning system. ESP32 / FastAPI / React / LLM MONITORING FLOW Sensor readings Cleaning events Historical trends RAWAN ASIRI 01 / 04"
      },
      {
        "image": "assets/slides/smart-monitoring/02.png",
        "alt": "What happened before and after a cleaning cycle?",
        "transcript": "THE CHALLENGE What happened before and after a cleaning cycle? Dust buildup can reduce solar-panel output. Our team built a waterless cleaning system and needed a way to see operating conditions, power readings and cleaning events together. • Conditions Monitor dust, temperature and humidity. • Cleaning activity See when the cleaning system runs. • Power output Inspect readings alongside cleaning activity. RAWAN ASIRI 02 / 04"
      },
      {
        "image": "assets/slides/smart-monitoring/03.png",
        "alt": "Live readings and historical context",
        "transcript": "THE EXPERIENCE Live readings and historical context The dashboard brings sensor readings, power output and cleaning activity into one view. Historical charts help users compare changes over time, and an LLM insight module summarizes trends. Historical data view from my portfolio RAWAN ASIRI 03 / 04"
      },
      {
        "image": "assets/slides/smart-monitoring/04.png",
        "alt": "I built the monitoring software",
        "transcript": "MY CONTRIBUTION I built the monitoring software I built the cloud monitoring workflow and dashboard for our interdisciplinary capstone. I also integrated an LLM module to summarize sensor trends and operational events. 01 Capture Collect environmental readings with ESP32-based sensing. 02 Visualize Show current values and historical trends in the dashboard. 03 Summarize Turn sensor and event patterns into short operational insights. RAWAN ASIRI 04 / 04"
      }
    ]
  },
  {
    "slug": "ziyarati",
    "title": "Ziyarati",
    "cover": "assets/ziyarati-01.jpg",
    "summary": "I worked with Corporate Protocol stakeholders to turn visit-coordination needs into functional requirements and workflows. I built a live agenda so guides could share schedule changes with drivers and venue teams.",
    "tags": [
      "Flutter",
      "FastAPI",
      "MySQL"
    ],
    "slides": [
      {
        "image": "assets/slides/ziyarati/01.png",
        "alt": "Ziyarati",
        "transcript": "SAIL internship project · Mobile application Ziyarati A shared live agenda for coordinating delegation visits as plans change on the ground. Flutter / FastAPI / MySQL LIVE VISIT AGENDA Guide updates stop Team sees new timing Venue prepares RAWAN ASIRI 01 / 04"
      },
      {
        "image": "assets/slides/ziyarati/02.png",
        "alt": "A schedule changed. Who needed to know?",
        "transcript": "THE CHALLENGE A schedule changed. Who needed to know? A delegation visit can involve guides, venue staff, drivers and observers. When one stop runs late, the people preparing the next stop need the revised plan and the reason for the change. Guide Updates the timing of an agenda item. Venue staff Check the next stop and prepare for arrival. Drivers and observers Follow the current agenda. RAWAN ASIRI 02 / 04"
      },
      {
        "image": "assets/slides/ziyarati/03.png",
        "alt": "From a timing change to a shared plan",
        "transcript": "THE EXPERIENCE From a timing change to a shared plan In the live agenda, a guide can update a stop and record a reason. Participants can see the revised schedule and use the tracking map for location context. App screens from my portfolio RAWAN ASIRI 03 / 04"
      },
      {
        "image": "assets/slides/ziyarati/04.png",
        "alt": "I built the Flutter live agenda",
        "transcript": "MY CONTRIBUTION I built the Flutter live agenda During my Saudi Aramco SAIL internship, I built the live agenda screen and connected it to FastAPI. I also worked on venue checks and on views for drivers and observers. Live agenda UI Displayed visit stops and their current status. API integration Connected the mobile workflow to the backend. Role-specific views Supported the people checking venues and following the visit. RAWAN ASIRI 04 / 04"
      }
    ]
  },
  {
    "slug": "insurance-fraud",
    "title": "Insurance Claim Fraud Detection & Action Recommendation System",
    "cover": "assets/slides/insurance-fraud/03.png",
    "summary": "I compared fraud detection models and evaluated them using precision–recall AUC. Our team paired risk scores with TreeSHAP explanations and suggested next steps to help reviewers prioritize vehicle claims.",
    "tags": [
      "Python",
      "XGBoost",
      "TreeSHAP",
      "Gradio"
    ],
    "launch": {
      "label": "Try this project ↗",
      "url": "https://huggingface.co/spaces/lele22e/insurance-fraud-detection-demo"
    },
    "slides": [
      {
        "image": "assets/slides/insurance-fraud/01.png",
        "alt": "Insurance Claim Fraud Detection",
        "transcript": "Samsung Innovation Campus · Team capstone Insurance Claim Fraud Detection A decision-support demo that ranks vehicle insurance claims for human review. Python / XGBoost / TreeSHAP / Gradio CLAIM REVIEW WORKFLOW Risk score Triage a claim Key contributing factors Inspect the explanation Human review Use a review brief RAWAN ASIRI 01 / 04"
      },
      {
        "image": "assets/slides/insurance-fraud/02.png",
        "alt": "Which claims warrant a closer look?",
        "transcript": "THE CHALLENGE Which claims warrant a closer look? The historical dataset contains 15,420 claims. Only 923 were labeled fraudulent, so we used precision–recall AUC to compare how well models surfaced rare fraud cases. • 15,420 Historical vehicle insurance claims • 923 Claims labeled fraudulent • 5.99% Fraud rate in the source dataset RAWAN ASIRI 02 / 04"
      },
      {
        "image": "assets/slides/insurance-fraud/03.png",
        "alt": "From claim details to an investigation brief",
        "transcript": "THE BUILD From claim details to an investigation brief I worked on the model comparisons. Our team selected class-weighted XGBoost with isotonic calibration, then paired its risk score with an explanation in the Gradio demo. 01 Score Assign a calibrated risk score and a review tier. 02 Explain Show which inputs contributed to the score using TreeSHAP. 03 Review Turn those factors into a brief with Qwen2.5 for a human reviewer. RAWAN ASIRI 03 / 04"
      },
      {
        "image": "assets/slides/insurance-fraud/04.png",
        "alt": "Flagged claims contained more confirmed fraud",
        "transcript": "THE EVALUATION Flagged claims contained more confirmed fraud On the held-out test set, the high-risk tier flagged 176 of 2,313 claims. Of those 176 flagged claims, 40 were labeled fraudulent. Share of claims labeled fraudulent All held-out claims 5.97% High-risk flagged claims 22.73% Held-out PR-AUC: 0.195 · High-risk threshold: 0.15 RAWAN ASIRI 04 / 04"
      }
    ]
  },
  {
    "slug": "internatlas",
    "title": "InternAtlas",
    "cover": "assets/internatlas-overview.png",
    "summary": "Students can search for internships, read anonymous employer reviews, and follow each application from one workspace.",
    "tags": [
      "React",
      "Node.js",
      "MongoDB"
    ],
    "video": "assets/internatlas-demo.mp4",
    "launch": {
      "label": "Try this project ↗",
      "url": "https://internatlas-1.onrender.com/"
    },
    "slides": [
      {
        "image": "assets/slides/internatlas/01.png",
        "alt": "InternAtlas",
        "transcript": "Full-stack web project · Internship discovery InternAtlas One place for students to find internships, research employers and track applications. React / Node.js / MongoDB INTERNSHIP SEARCH 01 Find a placement 02 Read employer reviews 03 Track applications RAWAN ASIRI 01 / 04"
      },
      {
        "image": "assets/slides/internatlas/02.png",
        "alt": "An internship search spans several tools",
        "transcript": "THE CHALLENGE An internship search spans several tools Students often find listings in one place, look for employer feedback elsewhere and keep a separate list of applications. It becomes harder to tell what to apply for and when to follow up. 01 Discover Filter opportunities to build a shortlist. 02 Research Read anonymous employer reviews. 03 Track Record application progress and plan follow-ups. RAWAN ASIRI 02 / 04"
      },
      {
        "image": "assets/slides/internatlas/03.png",
        "alt": "From shortlist to follow-up",
        "transcript": "THE EXPERIENCE From shortlist to follow-up A student can browse opportunities, read employer reviews for context, then track the applications they submit. The project brings these steps together in a single interface. Project overview from my portfolio RAWAN ASIRI 03 / 04"
      },
      {
        "image": "assets/slides/internatlas/04.png",
        "alt": "I helped build the app and its data model",
        "transcript": "MY CONTRIBUTION I helped build the app and its data model I contributed to the React and Node.js application and designed MongoDB collections for employer reviews and application tracking. • React Student-facing discovery and tracking experience. • Node.js Application backend. • MongoDB Collections for reviews and application progress. RAWAN ASIRI 04 / 04"
      }
    ]
  },
  {
    "slug": "customer-churn",
    "title": "Customer Churn Analytics",
    "cover": "assets/churn-start-here.png",
    "summary": "Which customer groups leave at the highest rate, and which account for the most losses? The Tableau dashboard helps retention teams investigate both questions by tenure, product category, and complaint history.",
    "tags": [
      "Python",
      "Pandas",
      "Tableau"
    ],
    "launch": {
      "label": "Explore the dashboard ↗",
      "url": "https://public.tableau.com/app/profile/rawan.asiri1839/viz/CustomerRetentionandChurnAnalytics/StartHere"
    },
    "slides": [
      {
        "image": "assets/slides/customer-churn/01.png",
        "alt": "Customer Churn Analytics",
        "transcript": "E-COMMERCE RETENTION / BUSINESS INTELLIGENCE RAWAN ASIRI 01 / 04 Customer Churn Analytics A Pandas data pipeline and Tableau dashboard for exploring where customer churn is concentrated. PYTHON / PANDAS / TABLEAU DATASET AT A GLANCE 5,630 Customer records 948 Labeled churned 16.8% Overall churn rate"
      },
      {
        "image": "assets/slides/customer-churn/02.png",
        "alt": "From workbook to dashboard-ready segments",
        "transcript": "THE DATA PIPELINE RAWAN ASIRI 02 / 04 From workbook to dashboard-ready segments I used Python and Pandas to prepare customer-level e-commerce records for comparison in Tableau. The dashboard lets viewers explore tenure, complaint status and preferred product category. 1 Clean Validate customer IDs and churn labels, deduplicate records and standardize category names. 2 Aggregate Group customers by tenure, category, complaint status and churn outcome. 3 Explore Compare segment churn rates and use order activity, app usage and satisfaction for context."
      },
      {
        "image": "assets/slides/customer-churn/03.png",
        "alt": "Churn peaks in the first 3 months",
        "transcript": "CHURN BY TENURE RAWAN ASIRI 03 / 04 Churn peaks in the first 3 months 653 of 1,560 customers with 0–3 months of tenure were labeled churned, a rate of 41.9%. TENURE (MONTHS) CHURN RATE 0–3 41.9% 4–12 6.2% 13–24 6.5% 25+ 0.0% Unknown 30.7% Churn rate is the share of customers labeled churned in each tenure group."
      },
      {
        "image": "assets/slides/customer-churn/04.png",
        "alt": "Complaints identify a group worth investigating",
        "transcript": "A RETENTION QUESTION RAWAN ASIRI 04 / 04 Complaints identify a group worth investigating The complaint group showed higher churn. A retention team could compare complaint histories within the same tenure band before deciding where to focus outreach. Complaint 31.7% 508 of 1,604 churned No complaint 10.9% 440 of 4,026 churned These group differences show an association in the dataset. Data: E-Commerce Customer Churn, Ankit Verma on Kaggle (CC BY-NC-SA 4.0)"
      }
    ]
  },
  {
    "slug": "railway-compass",
    "title": "Railway Compass",
    "cover": "assets/railway-compass-overview.png",
    "summary": "Passengers can find a train, select an available seat, and review their booking. Each reservation links a seat to a specific service.",
    "tags": [
      "Python",
      "SQLite"
    ],
    "video": "assets/railway-compass-demo.mp4",
    "slides": [
      {
        "image": "assets/slides/railway-compass/01.png",
        "alt": "Railway Compass",
        "transcript": "Database design project · Passenger reservations Railway Compass A train reservation portal that connects route search, seat selection and booking review. Python / SQLite / Relational database design PASSENGER JOURNEY Find route Choose seat Review booking RAWAN ASIRI 01 / 04"
      },
      {
        "image": "assets/slides/railway-compass/02.png",
        "alt": "Passengers need to know what they’re booking",
        "transcript": "THE PROBLEM Passengers need to know what they’re booking Before committing to a trip, a passenger needs to compare trains for the selected route, see which seats are free and review what the reservation includes. Find a train Compare the options for a selected route. Select a seat Use the seat layout to check availability. Review booking Check luggage choices and reservation details. RAWAN ASIRI 02 / 04"
      },
      {
        "image": "assets/slides/railway-compass/03.png",
        "alt": "From train search to booking review",
        "transcript": "THE EXPERIENCE From train search to booking review The portal presents available trains, a visual seat selection layout, luggage options and a booking review before the payment step. Reservation portal overview from my portfolio RAWAN ASIRI 03 / 04"
      },
      {
        "image": "assets/slides/railway-compass/04.png",
        "alt": "I worked on the booking data model",
        "transcript": "MY CONTRIBUTION I worked on the booking data model I worked on the relational database behind the portal. Linking each reservation to a specific train and seat lets the application distinguish booked seats from seats still available for that trip. Train Identifies the selected service. Reservation Connects the passenger’s booking to the train and seat. Seat Identifies the position associated with the reservation. RAWAN ASIRI 04 / 04"
      }
    ]
  },
  {
    "slug": "sleep-disorder-analytics",
    "title": "Sleep Disorder Analytics",
    "cover": "assets/SleepDisorderAnalytics.png",
    "summary": "An exploratory study of sleep and lifestyle records compares how classification models distinguish insomnia, sleep apnea, and no recorded disorder.",
    "tags": [
      "Python",
      "Pandas",
      "Scikit-learn",
      "Matplotlib"
    ],
    "slides": [
      {
        "image": "assets/slides/sleep-disorder-analytics/01.png",
        "alt": "Sleep Disorder Analytics",
        "transcript": "Academic project · Exploratory analysis and classification Sleep Disorder Analytics An analysis of sleep and lifestyle records, with a comparison of models for three sleep-disorder labels. Python / Pandas / scikit-learn / Matplotlib RECORDED SLEEP LABELS No disorder Insomnia Sleep apnea RAWAN ASIRI 01 / 04"
      },
      {
        "image": "assets/slides/sleep-disorder-analytics/02.png",
        "alt": "What patterns appear in sleep and lifestyle data?",
        "transcript": "THE QUESTION What patterns appear in sleep and lifestyle data? I explored how sleep and lifestyle features relate to three recorded labels. I used the resulting feature comparisons to frame a multiclass classification task. No disorder Records without a labeled sleep disorder. Insomnia Records labeled as insomnia. Sleep apnea Records labeled as sleep apnea. RAWAN ASIRI 02 / 04"
      },
      {
        "image": "assets/slides/sleep-disorder-analytics/03.png",
        "alt": "From raw records to interpretable results",
        "transcript": "MY CONTRIBUTION From raw records to interpretable results I cleaned the dataset, visualized relationships among features, compared classification models and summarized the findings in a dashboard. Prepare Clean and organize the sleep and lifestyle records. Explore Visualize feature relationships and compare labeled groups. Evaluate Compare classifiers and report model accuracy. RAWAN ASIRI 03 / 04"
      },
      {
        "image": "assets/slides/sleep-disorder-analytics/04.png",
        "alt": "Decision Tree led the model comparison",
        "transcript": "THE RESULT Decision Tree led the model comparison Decision Tree achieved the highest reported accuracy in this project. The figure describes performance on the project data and has no clinical validation. 91.15% Classification accuracy Highest reported result among models compared RAWAN ASIRI 04 / 04"
      }
    ]
  }
];
