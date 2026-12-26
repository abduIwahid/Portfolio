export const profile = {
  name: 'Abdul Wahid', role: 'AI/ML Developer', headline: 'I build machine-learning systems that are easier to inspect, evaluate, and use.',
  location: 'Attock, Punjab, Pakistan', education: 'BS Artificial Intelligence · COMSATS University Islamabad, Attock Campus',
  semester: '5th semester', cgpa: '3.46 / 4.00', expectedGraduation: '2028',
  email: 'contact@abdulwahid.me', secondaryEmail: 'abdulwahid.connects@gmail.com',
  github: 'https://github.com/abduIwahid', linkedin: 'https://www.linkedin.com/in/abdu1wahid', kaggle: 'https://www.kaggle.com/abdulwahid1212', leetcode: 'https://leetcode.com/u/abdu1wahid/',
  instagram: 'https://www.instagram.com/xabdulwahid', medium: 'https://medium.com/@abdu1wahid', huggingface: 'https://huggingface.co/abdu1wahid',
  cvSource: 'https://abdul-wahid-portfolio.vercel.app/CV.pdf', domain: 'https://www.abdulwahid.me',
  summary: 'Artificial Intelligence undergraduate focused on practical machine learning, model evaluation, explainability, and building useful software around data. I enjoy the part where an experiment becomes a system someone else can inspect and use. Alongside my studies I build products of my own: Evently, which finds event guests their photos from one selfie, and TableTap, a QR ordering system for restaurants.',
  focus: ['Machine learning & evaluation', 'Data science workflows', 'Explainable AI', 'Software for AI products'],
  educationHistory: [
    { title: 'BS Artificial Intelligence', organization: 'COMSATS University Islamabad · Attock Campus', period: 'Aug 2024 – 2028', detail: 'CGPA 3.46 / 4.00, current semester stated on public profile: 5th' },
    { title: 'Intermediate in Computer Science (ICS)', organization: 'Fazaia Degree College ARF Kamra', period: '2022 – 2024', detail: '827 / 1100 (75.2%)' }
  ],
  experience: [{ title: 'Machine Learning Intern (Remote)', organization: 'Ezitech Institute (Eziline Software House)', location: 'Islamabad, Pakistan', period: 'Jul – Sep 2026', details: ['Built the WhyRisk (formerly MediSight AI) platform during this internship, across model benchmarking, explainability, and ML operations workflows.', 'Used LightGBM, scikit-learn, SHAP, MLflow, and FastAPI within a broader web application.', 'Trained and benchmarked classifiers across seven de-identified healthcare datasets; the best model (LightGBM) reached 0.83 AUC-ROC.'] }],
  credentials: [
    { title: 'Google AI Essentials', issuer: 'Google Career Certificates · Coursera', period: 'May 2026', verify: 'https://www.coursera.org/account/accomplishments/specialization/ET3L35MRSLBI' },
    { title: 'AI & Machine Learning Developer', issuer: 'Programming Hub', period: 'Feb – Apr 2026', verify: 'https://www.educative.io/verify-certificate/1SX3S0S4GG' }
  ],
  activities: [
    { title: 'Participant — Cloud DevFest 2026', organization: 'Google Developer Group Cloud · Islamabad, Pakistan', period: 'December 2026' },
    { title: 'Team Lead, Team AXIONS: 7th of 20+ teams in Round 1 (88.5/100), 10th in Round 2', organization: 'COMBITS HackSphere \'26 · GDG On Campus CUI Attock', period: 'December 2026' },
    { title: 'Team Lead & Presenter, Team AXIONS', organization: 'MTM Hackathon \'26 (V2) · GDG On Campus CUI Wah', period: 'November 2026', proof: 'https://drive.google.com/file/d/1yhjiMAYIJWojUvCZs7UZu_GNtH4UBVXy/view?usp=share_link' },
    { title: 'Participant', organization: 'DeepBuild Hackathon · SoftTech · COMSATS Attock', period: 'October 2026' },
    { title: 'AI/ML Team Member', organization: 'Google Developer Groups on Campus · COMSATS Attock', period: '2026 – 2027' },
    { title: 'Participant', organization: 'Mind to Machine 2026 AI Hackathon (V1) · COMSATS Wah', period: 'May 2026', proof: 'https://drive.google.com/file/d/1UGs2P9JgDlXth--FgMtQXr_n10pAjnsu/view?usp=sharing' }
  ],
  skills: [
    { group: 'Languages', items: ['Python', 'Java', 'JavaScript', 'TypeScript', 'SQL'] },
    { group: 'ML / Data', items: ['scikit-learn', 'LightGBM', 'SHAP', 'MLflow', 'Pandas', 'NumPy', 'Matplotlib'] },
    { group: 'AI Tools', items: ['FastAPI', 'Groq', 'Gemini API', 'GitHub API'] },
    { group: 'Web', items: ['Next.js', 'React', 'Flask', 'Node.js'] },
    { group: 'Databases', items: ['MySQL', 'PostgreSQL', 'Supabase'] },
    { group: 'DevOps', items: ['Docker', 'Vercel', 'Git'] },
  ]
} as const;
