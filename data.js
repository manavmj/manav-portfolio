export const projects = [
  [
    "DTM-cGAN-RL",
    "Latency-aware multimodal image fusion",
    "Python · PyTorch · Conditional GANs · PPO · OpenCV · YOLO",
    "I built RGB–Thermal and RGB–LiDAR fusion paths with modality-specific encoders and adaptive gating. A PPO policy routes inputs through lightweight or deep processing.",
    "I evaluated image quality with PSNR, SSIM and mutual information, inference efficiency with latency and FPS, and downstream YOLO detection with precision, recall and mAP across LLVIP, FLIR ADAS, KITTI-360 and nuScenes.",
    "RGB + Thermal / LiDAR → Encoders → Gated fusion → YOLO",
    "https://github.com/manavmj/DTM-cGAN-RL-Fusion",
    "fusion",
  ],
  [
    "Vayu AI",
    "Generative AI for air quality analysis",
    "Generative AI · Google Gemini · Google AI Studio · Prompt Engineering",
    "I built and deployed an interactive Gemini application in Google AI Studio. It turns messy air quality readings into traceable insights for ward officers and environmental analysts.",
    "I refined the prompts, application logic and code quality to improve usability, reliability and maintainability. Users can investigate gaps, anomalies and hotspot trends before exporting evidence.",
    "Sensor data → Validation → Gemini → Role-based guidance",
    "https://github.com/manavmj/VayuAI_2.0",
    "vayu",
  ],
  [
    "BankEase",
    "Doorstep banking and employment access",
    "JSP · Servlets · HTML · CSS · Advanced Java",
    "I built a Java web app for booking and tracking doorstep banking services. A second workflow supports employment opportunities for army personnel.",
    "I implemented secure login, role-based access and server-side service workflows using JSP and Servlets.",
    "Sign in → Role check → Service booking / Employment portal",
    null,
    "bankease",
  ],
  [
    "DoctorE Clone",
    "Online doctor consultations",
    "Python · Django · HTML · CSS · JavaScript · MongoDB",
    "I built a full-stack consultation platform where patients can find doctors by specialization and availability, then book appointments.",
    "The platform combines registration, authentication, user and doctor profiles, administrative workflows and database-backed appointment management.",
    "Registration → Specialist search → Availability → Booking",
    null,
    "doctore",
  ],
];
export const skills = {
  Programming: "Python|Java|C|C++|SQL",
  "AI / ML":
    "Machine Learning|Deep Learning|PyTorch|scikit-learn|CNNs|GANs|Conditional GANs|NLP|PPO|Generative AI|Google Gemini|Google AI Studio|Prompt Engineering",
  "Computer vision / Analytics":
    "YOLO|OpenCV|Pandas|NumPy|Matplotlib|Exploratory Data Analysis",
  "Software / Web":
    "Django|Spring|HTML|CSS|JavaScript|JSP|Servlets|Advanced Java",
  "Databases / Tools": "MySQL|MongoDB|GitHub|Google Cloud|Google Colab|Kaggle",
};
