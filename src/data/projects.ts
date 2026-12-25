export interface Project {
  id: string
  name: string
  problem: string
  overview: string
  features: string[]
  tech: string[]
  outcome?: string
  /** Fill in to show a "My contribution" line on the card. */
  contribution?: string
  repo: string
  live?: string
  image?: { src: string; alt: string }
  /** Used when there is no screenshot: the processing steps, drawn as a diagram. */
  pipeline?: string[]
}

export const projects: Project[] = [
  {
    id: 'pothole',
    name: 'Road Pothole Detection Hub',
    problem: 'Manual road inspection is slow, inconsistent and hard to scale.',
    overview: 'A Streamlit dashboard that uses YOLOv8 to find potholes in road images and video, then helps rank which ones to repair first.',
    features: [
      'Detection on images and .mp4 video with an adjustable confidence threshold',
      'Estimated surface area from camera calibration, and a heuristic depth estimate',
      'Severity level, 0–100 risk score and repair priority for each pothole',
      'Annotated image and JSON inspection report downloads',
    ],
    tech: ['Python', 'YOLOv8', 'OpenCV', 'Streamlit', 'NumPy'],
    outcome: 'Deployed on Render. Area and depth are estimates, not survey measurements.',
    repo: 'https://github.com/Anu01-tech/PotHole-Detection',
    live: 'https://pothole-detection-hub.onrender.com',
    image: { src: 'projects/dashboard_severity_classification.jpg', alt: 'Dashboard showing one pothole marked critical, with area, depth and risk score' },
  },
  {
    id: 'occupancy',
    name: 'AI Occupancy Monitoring',
    problem: 'Box-based detectors struggle to count people in crowded, overlapping indoor scenes.',
    overview: 'Crowd counting by density-map regression with a CSRNet model in PyTorch, set up for the CUHK Mall dataset, with a live dashboard.',
    features: [
      'CSRNet with a VGG-16 front end and dilated convolutions',
      'Perspective-aware Gaussian density maps',
      'Block-sum downsampling that preserves the total person count',
      'FastAPI stream with heatmap overlay and a watchdog that recovers from faults',
    ],
    tech: ['Python', 'PyTorch', 'CSRNet', 'OpenCV', 'FastAPI'],
    repo: 'https://github.com/Anu01-tech/AI-Occupancy-Monitoring-System',
    pipeline: ['Camera frame', 'VGG-16 features', 'Dilated convolutions', 'Density map', 'People count'],
  },
  {
    id: 'churn',
    name: 'Telco Customer Churn Prediction',
    problem: 'Subscription businesses lose revenue when they cannot tell which customers are about to leave.',
    overview: 'An end-to-end pipeline on the IBM Telco dataset that cleans data, engineers features and compares three classifiers.',
    features: [
      'Custom scikit-learn transformer for engineered features',
      'Class-imbalance handling and stratified 5-fold cross-validation',
      'Logistic Regression, Random Forest and XGBoost comparison',
      'Saved preprocessing pipeline and model for scoring new customers',
    ],
    tech: ['Python', 'scikit-learn', 'XGBoost', 'pandas', 'Matplotlib'],
    repo: 'https://github.com/Anu01-tech/Customer-Churn-Prediction',
    image: { src: 'projects/evaluation_curves.png', alt: 'ROC and precision-recall curves comparing the three churn models' },
  },
  {
    id: 'explainer',
    name: 'AI Code Explainer',
    problem: 'Beginners often cannot tell what an unfamiliar piece of code does or why it fails.',
    overview: 'A Flask web app that sends code to a large language model through the Groq API and returns a structured, beginner-friendly explanation.',
    features: [
      'Structured prompt covering purpose, step-by-step logic and errors',
      'Checks that the input looks like source code',
      'Request size limit and sanitised HTML output',
      'API key kept in environment variables',
    ],
    tech: ['Python', 'Flask', 'Groq API', 'Bleach', 'Gunicorn'],
    outcome: 'Deployed on Render.',
    repo: 'https://github.com/Anu01-tech/Code_Explainer',
    live: 'https://code-explainer-nq4j.onrender.com',
    image: { src: 'projects/code_explainer.png', alt: 'Code Explainer input screen with a binary search function pasted in' },
  },
]

// Update this as the work progresses. Move finished items from "next" into "current".
export const ongoing = {
  name: 'Predictive Maintenance: Remaining Useful Life Prediction',
  status: 'In Progress',
  objective: 'Estimate the Remaining Useful Life of turbofan engines from sensor readings using machine learning.',
  dataset: 'NASA C-MAPSS FD001',
  current: [
    'Exploratory data analysis',
    'RUL label generation',
    'Feature engineering, including rolling statistical features',
    'Baseline model development and evaluation',
  ],
  models: ['Linear Regression', 'Random Forest'],
  tech: ['Python', 'pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'scikit-learn'],
}
