import { JobRequisition, Candidate } from '../types';

export const PRESET_JOBS: JobRequisition[] = [
  {
    id: 'job-ibm-01',
    title: 'Senior AI / Machine Learning Engineer',
    department: 'IBM Watson & Cognitive Systems',
    location: 'Bangalore / San Jose (Hybrid)',
    employmentType: 'Full-time',
    experienceLevel: 'Senior',
    minExperienceYears: 4,
    description: `We are seeking an experienced AI/ML Engineer to design, fine-tune, and deploy scalable Large Language Models (LLMs), NLP pipelines, and generative AI microservices on cloud infrastructure. You will work with enterprise knowledge graphs, vector databases, and retrieval-augmented generation (RAG) frameworks to power mission-critical automated decision systems.`,
    mustHaveSkills: [
      'Python',
      'PyTorch / TensorFlow',
      'Large Language Models (LLMs)',
      'LangChain / LlamaIndex',
      'Vector Databases (Milvus / Pinecone / Qdrant)',
      'Docker & Kubernetes',
      'REST APIs & Microservices'
    ],
    goodToHaveSkills: [
      'IBM Watsonx / Cloud Pak for Data',
      'MLOps (MLflow, Kubeflow)',
      'TypeScript / React',
      'CUDA Optimization',
      'Distributed Training (DeepSpeed)'
    ],
    weightingMatrix: {
      skills: 40,
      experience: 25,
      education: 15,
      projects: 10,
      softSkills: 10,
    },
    targetSalaryRange: '$145,000 - $185,000 / ₹32L - ₹48L',
    openPositions: 3,
    createdDate: '2026-08-10',
  },
  {
    id: 'job-ibm-02',
    title: 'Senior Cloud Solutions Architect (Hybrid Cloud & RedHat OpenShift)',
    department: 'IBM Cloud Platform Solutions',
    location: 'Remote / Armonk, NY / Hyderabad',
    employmentType: 'Full-time',
    experienceLevel: 'Senior',
    minExperienceYears: 5,
    description: `Join the IBM Cloud architecture team to architect enterprise-grade hybrid cloud infrastructure. Lead enterprise migrations, implement zero-trust Kubernetes topologies on RedHat OpenShift, and automate CI/CD multi-region deployments with Terraform and Ansible.`,
    mustHaveSkills: [
      'Kubernetes & RedHat OpenShift',
      'Terraform & Infrastructure as Code (IaC)',
      'Cloud Architecture (AWS / IBM Cloud / Azure)',
      'CI/CD Pipelines (GitLab / GitHub Actions / ArgoCD)',
      'Linux Kernel & Networking',
      'Microservices Security'
    ],
    goodToHaveSkills: [
      'Go / Golang',
      'Python scripting',
      'Istio Service Mesh',
      'FinOps & Cost Optimization',
      'IBM Cloud Certified Architect'
    ],
    weightingMatrix: {
      skills: 45,
      experience: 30,
      education: 10,
      projects: 10,
      softSkills: 5,
    },
    targetSalaryRange: '$160,000 - $210,000 / ₹38L - ₹55L',
    openPositions: 2,
    createdDate: '2026-08-12',
  },
  {
    id: 'job-ibm-03',
    title: 'Full Stack Software Engineer (React + Node.js + Microservices)',
    department: 'Enterprise Application Modernization',
    location: 'Austin, TX / Pune / Remote',
    employmentType: 'Full-time',
    experienceLevel: 'Mid-Level',
    minExperienceYears: 3,
    description: `Develop high-throughput full stack enterprise applications using modern React, TypeScript, Node.js, and PostgreSQL/MongoDB. Build modular UI design systems, real-time WebSocket integrations, and high-performance serverless endpoints.`,
    mustHaveSkills: [
      'React & Modern Frontend (TypeScript)',
      'Node.js / Express',
      'PostgreSQL / Relational Databases',
      'RESTful API Design & GraphQL',
      'Git Version Control & CI/CD',
      'Unit & Integration Testing (Jest / Vitest)'
    ],
    goodToHaveSkills: [
      'Tailwind CSS & Design Systems',
      'Docker & Containerization',
      'Redis Caching',
      'AWS / Cloud Deployments',
      'Kafka / RabbitMQ'
    ],
    weightingMatrix: {
      skills: 35,
      experience: 25,
      education: 15,
      projects: 15,
      softSkills: 10,
    },
    targetSalaryRange: '$110,000 - $145,000 / ₹22L - ₹34L',
    openPositions: 4,
    createdDate: '2026-08-15',
  },
  {
    id: 'job-ibm-04',
    title: 'Cybersecurity Threat Intelligence Analyst',
    department: 'IBM X-Force Security Operations',
    location: 'Cambridge, MA / Bengaluru',
    employmentType: 'Full-time',
    experienceLevel: 'Mid-Level',
    minExperienceYears: 3,
    description: `Proactively monitor, identify, and mitigate complex cyber attack vectors using SIEM tools (IBM QRadar, Splunk), MITRE ATT&CK framework, forensic malware analysis, and threat hunting automation scripts.`,
    mustHaveSkills: [
      'SIEM Tools (IBM QRadar / Splunk)',
      'MITRE ATT&CK Framework',
      'Incident Response & Forensic Analysis',
      'Network Protocols (TCP/IP, DNS, SSL/TLS)',
      'Python & Bash Scripting for SecOps',
      'Vulnerability Management'
    ],
    goodToHaveSkills: [
      'CISSP / CEH / CompTIA Security+',
      'SOAR Automation',
      'Reverse Engineering (Ghidra / IDA Pro)',
      'Cloud Security Posture Management (CSPM)'
    ],
    weightingMatrix: {
      skills: 40,
      experience: 25,
      education: 20,
      projects: 10,
      softSkills: 5,
    },
    targetSalaryRange: '$120,000 - $160,000 / ₹24L - ₹36L',
    openPositions: 2,
    createdDate: '2026-08-14',
  }
];

export const PRESET_CANDIDATES: Candidate[] = [
  {
    id: 'cand-01',
    name: 'Aarav Sharma',
    email: 'aarav.sharma@example.com',
    phone: '+91 98765 43210',
    location: 'Bangalore, India',
    currentTitle: 'Senior AI Engineer & GenAI Lead',
    yearsOfExperience: 5.5,
    overallScore: 94,
    scores: {
      skillsScore: 96,
      experienceScore: 94,
      educationScore: 92,
      projectsScore: 95,
      softSkillsScore: 90,
    },
    matchedSkills: [
      'Python',
      'PyTorch / TensorFlow',
      'Large Language Models (LLMs)',
      'LangChain / LlamaIndex',
      'Vector Databases (Milvus / Pinecone / Qdrant)',
      'Docker & Kubernetes',
      'REST APIs & Microservices',
      'IBM Watsonx / Cloud Pak for Data',
      'MLOps (MLflow, Kubeflow)',
      'Distributed Training (DeepSpeed)'
    ],
    missingSkills: [],
    strengths: [
      'Outstanding 5+ years building production-grade RAG and fine-tuned LLM architectures',
      'Hands-on experience with IBM Watsonx and enterprise vector search (Milvus, Pinecone)',
      'Published 2 research papers in IEEE on low-rank adaptation (LoRA) efficiency',
      'Demonstrated leadership guiding junior AI engineers across multi-cloud deployments'
    ],
    areasOfConcern: [
      'High current compensation expectation given competitive GenAI market demand'
    ],
    aiSummary: 'Top-tier candidate matching 100% of must-have skills and 4 key good-to-have competencies. Demonstrated deep expertise in LLM fine-tuning, vector pipelines, and containerized MLOps. Exceptional match for Senior AI Engineer role.',
    recommendation: 'Strongly Recommend',
    status: 'Shortlisted',
    avatarColor: 'from-blue-600 to-indigo-600',
    extractedData: {
      skills: ['Python', 'PyTorch', 'TensorFlow', 'LangChain', 'LlamaIndex', 'Milvus', 'Pinecone', 'Docker', 'Kubernetes', 'FastAPI', 'MLflow', 'DeepSpeed', 'Hugging Face', 'Git'],
      experience: [
        {
          title: 'Lead GenAI Engineer',
          company: 'Cognitive Nexus Systems',
          duration: '2023 - Present (2 yrs)',
          description: 'Architected enterprise RAG platform reducing document search latency by 65%. Fine-tuned 70B parameter open models using QLoRA for domain-specific contract analysis.',
          technologies: ['Python', 'LangChain', 'Milvus', 'PyTorch', 'Kubernetes']
        },
        {
          title: 'Senior Machine Learning Specialist',
          company: 'DataFlow Technologies',
          duration: '2021 - 2023 (2.5 yrs)',
          description: 'Built distributed NLP classification models handling 4M+ daily queries. Implemented MLOps CI/CD pipelines using MLflow and Docker.',
          technologies: ['Python', 'TensorFlow', 'Docker', 'FastAPI', 'AWS']
        },
        {
          title: 'ML Engineer',
          company: 'Analytics Matrix Corp',
          duration: '2019 - 2021 (2 yrs)',
          description: 'Developed predictive recommendation engines and automated data ingestion ETL workflows.',
          technologies: ['Python', 'Scikit-Learn', 'Pandas', 'PostgreSQL']
        }
      ],
      education: [
        {
          degree: 'M.Tech in Artificial Intelligence & Data Science',
          institution: 'Indian Institute of Technology (IIT) Madras',
          year: '2019',
          gpaOrHonors: 'CGPA 9.2 / 10'
        },
        {
          degree: 'B.Tech in Computer Science & Engineering',
          institution: 'NIT Karnataka',
          year: '2017',
          gpaOrHonors: 'First Class with Distinction'
        }
      ],
      certifications: [
        'IBM Certified Specialist - Watsonx AI Foundations',
        'DeepLearning.AI Generative AI for LLM Lifecycle',
        'AWS Certified Machine Learning - Specialty'
      ],
      projects: [
        {
          name: 'Enterprise Agentic Knowledge Mesh',
          techStack: 'LangGraph, FastAPI, Milvus, Docker, React',
          description: 'Autonomous multi-agent research assistant for financial filings with real-time source citation verification.'
        },
        {
          name: 'High-Throughput Embedding Service',
          techStack: 'Python, ONNX Runtime, CUDA, Triton Inference Server',
          description: 'Engineered embedding microservice supporting 8,500 requests/sec with p99 latency < 18ms.'
        }
      ]
    },
    rawResumeText: `Aarav Sharma - Senior AI Engineer
Email: aarav.sharma@example.com | Phone: +91 98765 43210 | Bangalore, India | linkedin.com/in/aarav-sharma
Summary: Senior AI & Machine Learning Engineer with 5.5+ years of experience specialized in GenAI, LLM fine-tuning, RAG frameworks, and high-throughput vector search engines.
Skills: Python, PyTorch, TensorFlow, LangChain, LlamaIndex, Milvus, Pinecone, Docker, Kubernetes, FastAPI, MLflow, DeepSpeed, IBM Watsonx.
Education: M.Tech in AI (IIT Madras, 2019), B.Tech CSE (NIT Karnataka, 2017).
Experience: Lead GenAI Engineer at Cognitive Nexus Systems (2023-Present), Senior ML Specialist at DataFlow (2021-2023).`
  },
  {
    id: 'cand-02',
    name: 'Elena Rostova',
    email: 'elena.rostova@example.com',
    phone: '+1 (415) 890-1244',
    location: 'San Francisco, CA / Remote',
    currentTitle: 'Cloud Native Architect & SRE Lead',
    yearsOfExperience: 7.0,
    overallScore: 91,
    scores: {
      skillsScore: 94,
      experienceScore: 95,
      educationScore: 88,
      projectsScore: 92,
      softSkillsScore: 86,
    },
    matchedSkills: [
      'Kubernetes & RedHat OpenShift',
      'Terraform & Infrastructure as Code (IaC)',
      'Cloud Architecture (AWS / IBM Cloud / Azure)',
      'CI/CD Pipelines (GitLab / GitHub Actions / ArgoCD)',
      'Linux Kernel & Networking',
      'Microservices Security',
      'Go / Golang',
      'Python scripting',
      'Istio Service Mesh'
    ],
    missingSkills: [],
    strengths: [
      'Extensive 7 years experience designing multi-region hybrid Kubernetes and OpenShift topologies',
      'Authored production GitOps pipelines using ArgoCD and Terraform across 120+ microservices',
      'Certified Kubernetes Administrator (CKA) and Red Hat Certified Architect',
      'Reduced enterprise infrastructure spend by $420K/yr through automated FinOps policies'
    ],
    areasOfConcern: [
      'Primarily AWS & Azure background; will need brief ramp-up on IBM Cloud proprietary tooling'
    ],
    aiSummary: 'Veteran Cloud Solutions Architect with exceptional Kubernetes, OpenShift, and Infrastructure-as-Code mastery. Demonstrated capability delivering 99.99% uptime for Fortune 500 financial clients.',
    recommendation: 'Strongly Recommend',
    status: 'Shortlisted',
    avatarColor: 'from-emerald-600 to-teal-600',
    extractedData: {
      skills: ['Kubernetes', 'RedHat OpenShift', 'Terraform', 'ArgoCD', 'AWS', 'Azure', 'Linux', 'Go', 'Python', 'Istio', 'Docker', 'Prometheus', 'Grafana', 'Vault'],
      experience: [
        {
          title: 'Principal Cloud Infrastructure Architect',
          company: 'Stratosphere Cloud Labs',
          duration: '2022 - Present (3.5 yrs)',
          description: 'Led cloud architecture migration to RedHat OpenShift clusters across 3 global regions. Implemented Zero Trust mTLS service mesh with Istio.',
          technologies: ['OpenShift', 'Kubernetes', 'Terraform', 'Istio', 'ArgoCD']
        },
        {
          title: 'Senior DevOps & SRE Engineer',
          company: 'FinVanguard Security',
          duration: '2019 - 2022 (3 yrs)',
          description: 'Managed Kubernetes infrastructure hosting critical transaction banking microservices. Automated disaster recovery runbooks with Terraform.',
          technologies: ['AWS', 'Kubernetes', 'Go', 'Python', 'Terraform']
        }
      ],
      education: [
        {
          degree: 'B.S. in Computer Science',
          institution: 'University of California, Berkeley',
          year: '2018',
          gpaOrHonors: 'Dean’s Honor List'
        }
      ],
      certifications: [
        'Certified Kubernetes Administrator (CKA)',
        'Red Hat Certified Specialist in OpenShift Administration',
        'HashiCorp Certified Terraform Associate'
      ],
      projects: [
        {
          name: 'Zero-Downtime Multi-Cluster Failover Engine',
          techStack: 'Go, Kubernetes CRD, CoreDNS, Terraform',
          description: 'Developed custom Kubernetes operator ensuring sub-30 second cross-region automatic failover.'
        }
      ]
    },
    rawResumeText: `Elena Rostova - Cloud Native Architect
San Francisco, CA | elena.rostova@example.com | CKA & Red Hat Certified
7 years architecting resilient hybrid clouds with OpenShift, Kubernetes, Terraform, ArgoCD, and Go.`
  },
  {
    id: 'cand-03',
    name: 'Devin Vance',
    email: 'devin.vance@example.com',
    phone: '+1 (512) 443-8890',
    location: 'Austin, TX',
    currentTitle: 'Senior Full Stack Software Engineer',
    yearsOfExperience: 4.2,
    overallScore: 87,
    scores: {
      skillsScore: 89,
      experienceScore: 86,
      educationScore: 85,
      projectsScore: 90,
      softSkillsScore: 88,
    },
    matchedSkills: [
      'React & Modern Frontend (TypeScript)',
      'Node.js / Express',
      'PostgreSQL / Relational Databases',
      'RESTful API Design & GraphQL',
      'Git Version Control & CI/CD',
      'Unit & Integration Testing (Jest / Vitest)',
      'Tailwind CSS & Design Systems',
      'Docker & Containerization',
      'Redis Caching'
    ],
    missingSkills: [],
    strengths: [
      'Deep mastery of TypeScript, modern React hooks/concurrency, and scalable Node.js microservices',
      'Created reusable enterprise UI component library used across 14 internal engineering squads',
      'Proven expertise in database optimization, index tuning, and Redis caching architectures'
    ],
    areasOfConcern: [
      'Less exposure to event streaming architectures (Kafka / RabbitMQ)'
    ],
    aiSummary: 'Solid Full Stack Engineer who excels across frontend design systems, TypeScript rigor, and backend RESTful architectures. Excellent communication and project delivery track record.',
    recommendation: 'Recommend for Screening',
    status: 'Technical Round',
    avatarColor: 'from-purple-600 to-pink-600',
    extractedData: {
      skills: ['TypeScript', 'React', 'Node.js', 'Express', 'PostgreSQL', 'GraphQL', 'Tailwind CSS', 'Docker', 'Redis', 'Jest', 'Git'],
      experience: [
        {
          title: 'Senior Frontend & Full Stack Developer',
          company: 'OmniGrid Enterprise',
          duration: '2022 - Present (3 yrs)',
          description: 'Engineered analytics dashboard rendering 100k+ dynamic datapoints with 60 FPS performance using React and Web Workers.',
          technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind']
        },
        {
          title: 'Full Stack Engineer',
          company: 'Apex CodeWorks',
          duration: '2020 - 2022 (2 yrs)',
          description: 'Built REST APIs and customer checkout portal handling $12M monthly billing.',
          technologies: ['Node.js', 'Express', 'React', 'MongoDB']
        }
      ],
      education: [
        {
          degree: 'B.S. in Software Engineering',
          institution: 'University of Texas at Austin',
          year: '2020'
        }
      ],
      certifications: ['Meta Certified Front-End Developer', 'AWS Certified Developer Associate'],
      projects: [
        {
          name: 'Real-time Collaborative Canvas',
          techStack: 'React, WebSockets, Redis, Node.js',
          description: 'Multiplayer diagramming tool with operational transformation conflict resolution.'
        }
      ]
    },
    rawResumeText: `Devin Vance - Full Stack Engineer (React/Node.js/TypeScript)
Austin, TX | devin.vance@example.com | 4+ years building high-scale React/Node applications.`
  },
  {
    id: 'cand-04',
    name: 'Priya Nambiar',
    email: 'priya.nambiar@example.com',
    phone: '+91 99887 76655',
    location: 'Hyderabad, India',
    currentTitle: 'Cyber Threat Intelligence & SIEM Analyst',
    yearsOfExperience: 3.8,
    overallScore: 89,
    scores: {
      skillsScore: 92,
      experienceScore: 88,
      educationScore: 90,
      projectsScore: 86,
      softSkillsScore: 88,
    },
    matchedSkills: [
      'SIEM Tools (IBM QRadar / Splunk)',
      'MITRE ATT&CK Framework',
      'Incident Response & Forensic Analysis',
      'Network Protocols (TCP/IP, DNS, SSL/TLS)',
      'Python & Bash Scripting for SecOps',
      'Vulnerability Management',
      'CISSP / CEH / CompTIA Security+'
    ],
    missingSkills: [],
    strengths: [
      'Direct hands-on experience tuning IBM QRadar SIEM correlation rules and Splunk dashboards',
      'Successfully led investigations for 140+ Tier 2/3 security incidents without breach escalation',
      'Certified Ethical Hacker (CEH v12) and CompTIA Security+ certified',
      'Authored automated Python SOAR scripts cutting mean time to detect (MTTD) by 45%'
    ],
    areasOfConcern: [
      'Relatively limited hands-on reverse engineering of obfuscated binary malware'
    ],
    aiSummary: 'Strong Threat Intelligence Analyst with direct IBM QRadar and MITRE ATT&CK operational credentials. Highly disciplined, analytical, and process-driven candidate for enterprise SecOps.',
    recommendation: 'Strongly Recommend',
    status: 'Shortlisted',
    avatarColor: 'from-amber-600 to-orange-600',
    extractedData: {
      skills: ['IBM QRadar', 'Splunk', 'MITRE ATT&CK', 'Python', 'Wireshark', 'Bash', 'Linux', 'Vulnerability Assessment', 'Nessus', 'Incident Response'],
      experience: [
        {
          title: 'SOC Analyst II (Threat Hunting)',
          company: 'CyberShield Global SOC',
          duration: '2022 - Present (2.5 yrs)',
          description: 'Configured custom QRadar log source integrations and threat intelligence feeds. Triaged advanced persistent threat (APT) indicators.',
          technologies: ['IBM QRadar', 'Splunk', 'Python', 'Wireshark']
        },
        {
          title: 'Associate Security Analyst',
          company: 'DefendEdge Technologies',
          duration: '2020 - 2022 (2 yrs)',
          description: 'Monitored firewall alerts, conducted vulnerability scans using Nessus, and drafted client incident summaries.',
          technologies: ['Nessus', 'TCP/IP', 'Linux', 'Bash']
        }
      ],
      education: [
        {
          degree: 'B.Tech in Information Technology (Cybersecurity Specialization)',
          institution: 'Vellore Institute of Technology (VIT)',
          year: '2020',
          gpaOrHonors: 'CGPA 8.9 / 10'
        }
      ],
      certifications: [
        'Certified Ethical Hacker (CEH v12)',
        'CompTIA Security+ (SY0-601)',
        'IBM QRadar SIEM Fundamentals Specialist'
      ],
      projects: [
        {
          name: 'Automated Threat Intel Feed Aggregator',
          techStack: 'Python, STIX/TAXII, MISP, Elasticsearch',
          description: 'Ingests threat feeds from AlienVault OTX and CISA, deduplicating IOCs in real-time.'
        }
      ]
    },
    rawResumeText: `Priya Nambiar - Cybersecurity & SOC Analyst
Hyderabad, India | priya.nambiar@example.com | CEH, CompTIA Security+, IBM QRadar Specialist.`
  },
  {
    id: 'cand-05',
    name: 'Marcus Chen',
    email: 'marcus.chen@example.com',
    phone: '+1 (206) 555-7123',
    location: 'Seattle, WA',
    currentTitle: 'Junior Machine Learning Developer',
    yearsOfExperience: 1.5,
    overallScore: 68,
    scores: {
      skillsScore: 72,
      experienceScore: 55,
      educationScore: 88,
      projectsScore: 78,
      softSkillsScore: 80,
    },
    matchedSkills: [
      'Python',
      'PyTorch / TensorFlow',
      'REST APIs & Microservices',
      'Docker & Kubernetes'
    ],
    missingSkills: [
      'Large Language Models (LLMs)',
      'LangChain / LlamaIndex',
      'Vector Databases (Milvus / Pinecone / Qdrant)'
    ],
    strengths: [
      'Strong academic foundation in computer science and statistical machine learning',
      'Proficient in Python, basic PyTorch model training, and Docker containers',
      'Fast learner with high growth trajectory and active GitHub open source contributions'
    ],
    areasOfConcern: [
      'Underqualified for Senior role requirement (1.5 years vs 4+ years required)',
      'Lacks production LLM, LangChain, and enterprise vector database experience'
    ],
    aiSummary: 'Promising junior candidate with solid fundamental Python and ML skills, but does not meet the 4+ years senior leadership threshold or generative AI / LLM pipeline requirements for the Senior role. Consider for Junior/Associate role instead.',
    recommendation: 'Conditional Review',
    status: 'Screened',
    avatarColor: 'from-cyan-600 to-blue-600',
    extractedData: {
      skills: ['Python', 'Scikit-Learn', 'PyTorch', 'Docker', 'FastAPI', 'Git', 'Pandas', 'SQL'],
      experience: [
        {
          title: 'Junior ML Engineer',
          company: 'NextGen Analytics',
          duration: '2023 - Present (1.5 yrs)',
          description: 'Trained supervised tabular classification models and assisted with API containerization in Docker.',
          technologies: ['Python', 'Scikit-Learn', 'FastAPI', 'Docker']
        }
      ],
      education: [
        {
          degree: 'B.S. in Computer Science & Applied Mathematics',
          institution: 'University of Washington',
          year: '2023',
          gpaOrHonors: '3.8 GPA'
        }
      ],
      certifications: ['DeepLearning.AI Deep Learning Specialization'],
      projects: [
        {
          name: 'Image Super-Resolution GAN',
          techStack: 'PyTorch, Flask, OpenCV',
          description: 'Implemented SRGAN architecture upscaling low-res satellite images.'
        }
      ]
    },
    rawResumeText: `Marcus Chen - Junior ML Developer
Seattle, WA | marcus.chen@example.com | 1.5 yrs experience with Python, PyTorch, and Docker.`
  },
  {
    id: 'cand-06',
    name: 'Sarah O’Connor',
    email: 'sarah.oconnor@example.com',
    phone: '+1 (617) 555-3891',
    location: 'Boston, MA',
    currentTitle: 'DevOps & Cloud Automation Engineer',
    yearsOfExperience: 3.5,
    overallScore: 82,
    scores: {
      skillsScore: 84,
      experienceScore: 80,
      educationScore: 82,
      projectsScore: 85,
      softSkillsScore: 84,
    },
    matchedSkills: [
      'Kubernetes & RedHat OpenShift',
      'Terraform & Infrastructure as Code (IaC)',
      'CI/CD Pipelines (GitLab / GitHub Actions / ArgoCD)',
      'Linux Kernel & Networking',
      'Python scripting'
    ],
    missingSkills: [
      'Microservices Security',
      'Istio Service Mesh'
    ],
    strengths: [
      'Good practical experience with Terraform modules and AWS/GCP cloud deployments',
      'Solid understanding of container orchestration and Helm charts',
      'Strong team collaborator with clear documentation habits'
    ],
    areasOfConcern: [
      'Needs mentoring on advanced multi-cluster OpenShift service mesh and security hardening'
    ],
    aiSummary: 'Well-rounded Cloud/DevOps engineer with 3.5 years of solid experience. Capable of handling core cloud automation and CI/CD pipelines effectively.',
    recommendation: 'Recommend for Screening',
    status: 'Screened',
    avatarColor: 'from-violet-600 to-indigo-700',
    extractedData: {
      skills: ['Terraform', 'Kubernetes', 'AWS', 'Docker', 'GitLab CI', 'Python', 'Bash', 'Linux'],
      experience: [
        {
          title: 'Cloud DevOps Engineer',
          company: 'Beacon Cloud Systems',
          duration: '2021 - Present (3.5 yrs)',
          description: 'Automated infrastructure provisioning using Terraform and maintained Kubernetes staging clusters.',
          technologies: ['Terraform', 'Kubernetes', 'AWS', 'Docker']
        }
      ],
      education: [
        {
          degree: 'B.S. in Computer Systems',
          institution: 'Boston University',
          year: '2021'
        }
      ],
      certifications: ['AWS Certified Solutions Architect - Associate'],
      projects: [
        {
          name: 'GitOps Continuous Deployment Pipeline',
          techStack: 'GitLab CI, Helm, Kubernetes',
          description: 'Standardized automated deployment templates across 8 engineering repositories.'
        }
      ]
    },
    rawResumeText: `Sarah O'Connor - Cloud DevOps Engineer
Boston, MA | sarah.oconnor@example.com | 3.5 years DevOps, Terraform, Kubernetes.`
  },
  {
    id: 'cand-07',
    name: 'Karthik Raja',
    email: 'karthik.raja@example.com',
    phone: '+91 94433 22110',
    location: 'Chennai, India',
    currentTitle: 'Digital Marketing & Content Specialist',
    yearsOfExperience: 4.0,
    overallScore: 36,
    scores: {
      skillsScore: 25,
      experienceScore: 30,
      educationScore: 70,
      projectsScore: 35,
      softSkillsScore: 75,
    },
    matchedSkills: ['Git Version Control & CI/CD'],
    missingSkills: [
      'Python',
      'PyTorch / TensorFlow',
      'Large Language Models (LLMs)',
      'LangChain / LlamaIndex',
      'Vector Databases (Milvus / Pinecone / Qdrant)',
      'Docker & Kubernetes'
    ],
    strengths: [
      'Strong communication and content strategy portfolio',
      'Experience managing enterprise brand campaigns and basic WordPress SEO'
    ],
    areasOfConcern: [
      'Complete lack of required technical programming, AI/ML, cloud, or software engineering skills',
      'Irrelevant domain background for technical engineering requisition'
    ],
    aiSummary: 'Mismatched candidate. Background is entirely in digital marketing, copywriting, and SEO. Candidate does not possess the requisite software development, AI, or data engineering skills.',
    recommendation: 'Do Not Proceed',
    status: 'Rejected',
    avatarColor: 'from-rose-600 to-red-600',
    extractedData: {
      skills: ['SEO', 'Content Strategy', 'Google Analytics', 'WordPress', 'Copywriting', 'Social Media'],
      experience: [
        {
          title: 'Senior Content Strategist',
          company: 'MediaBrand Dynamics',
          duration: '2021 - Present (3 yrs)',
          description: 'Managed organic marketing campaigns and technical blogging schedules.',
          technologies: ['SEO', 'WordPress', 'Analytics']
        }
      ],
      education: [
        {
          degree: 'B.A. in English Literature & Communications',
          institution: 'Madras Christian College',
          year: '2020'
        }
      ],
      certifications: ['HubSpot Inbound Marketing Certified'],
      projects: []
    },
    rawResumeText: `Karthik Raja - Digital Marketing Strategist
Chennai, India | Content writer and SEO specialist with 4 years experience in digital growth.`
  },
  {
    id: 'cand-08',
    name: 'Fatima Al-Mansoor',
    email: 'fatima.mansoor@example.com',
    phone: '+971 50 123 4567',
    location: 'Dubai, UAE / Hybrid',
    currentTitle: 'Lead AI Research Engineer & NLP Architect',
    yearsOfExperience: 6.0,
    overallScore: 92,
    scores: {
      skillsScore: 94,
      experienceScore: 92,
      educationScore: 95,
      projectsScore: 90,
      softSkillsScore: 89,
    },
    matchedSkills: [
      'Python',
      'PyTorch / TensorFlow',
      'Large Language Models (LLMs)',
      'LangChain / LlamaIndex',
      'Vector Databases (Milvus / Pinecone / Qdrant)',
      'Docker & Kubernetes',
      'REST APIs & Microservices',
      'IBM Watsonx / Cloud Pak for Data'
    ],
    missingSkills: [],
    strengths: [
      'Published author on Multilingual Arabic-English LLM tokenization & alignment',
      'Demonstrated expertise deploying high-availability RAG pipelines on Kubernetes',
      'Strong international academic and research credentials with Ph.D. in Computer Science',
      'Excellent mentorship track record supervising engineering teams'
    ],
    areasOfConcern: [
      'May require relocation or specialized visa sponsorship if on-site presence is mandated'
    ],
    aiSummary: 'Distinguished AI researcher and engineer with 6 years of deep NLP/LLM production experience. Highly qualified for senior research and LLM platform architecture positions.',
    recommendation: 'Strongly Recommend',
    status: 'Shortlisted',
    avatarColor: 'from-fuchsia-600 to-purple-600',
    extractedData: {
      skills: ['Python', 'PyTorch', 'Transformers', 'LangChain', 'Qdrant', 'Kubernetes', 'Docker', 'FastAPI', 'IBM Watsonx', 'Research'],
      experience: [
        {
          title: 'Lead NLP Research Engineer',
          company: 'Noor AI Innovation Center',
          duration: '2022 - Present (3 yrs)',
          description: 'Built Arabic & English bilingual generative models. Deployed enterprise RAG retrieval systems on Kubernetes.',
          technologies: ['PyTorch', 'HuggingFace', 'Qdrant', 'Kubernetes']
        },
        {
          title: 'Senior NLP Data Scientist',
          company: 'Emirates Data Lab',
          duration: '2019 - 2022 (3 yrs)',
          description: 'Developed sentiment analysis and named entity recognition (NER) pipelines for government data.',
          technologies: ['Python', 'TensorFlow', 'BERT', 'Docker']
        }
      ],
      education: [
        {
          degree: 'Ph.D. in Computer Science (Natural Language Processing)',
          institution: 'Khalifa University & University of Cambridge (Visiting Scholar)',
          year: '2019'
        }
      ],
      certifications: ['IBM Watson Certified NLP Specialist', 'NVIDIA Deep Learning Institute Instructor'],
      projects: [
        {
          name: 'Multilingual Legal Contract Analyzer',
          techStack: 'Python, LangChain, Qdrant, FastAPI',
          description: 'Automated legal compliance audit system parsing bilingual commercial agreements.'
        }
      ]
    },
    rawResumeText: `Dr. Fatima Al-Mansoor - Lead AI Research Engineer
Ph.D. in Computer Science (NLP). 6 years experience in Multilingual LLMs, RAG, PyTorch, and Qdrant.`
  }
];
