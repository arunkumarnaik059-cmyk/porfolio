import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  meta,
  starbucks,
  codelayer,
  nitLogo,
  tesla,
  shopify,
  carrent,
  jobit,
  tripguide,
  threejs,
  aiChatbox,
  emp,
  interview,
  doc_to_ppt,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "AI Engineer 🤖",
    icon: web,
  },
  {
    title: "Full Stack Developer 💻",
    icon: mobile,
  },
  {
    title: "Backend Systems Builder ⚙️",
    icon: backend,
  },
  {
    title: "Problem Solver 🚀",
    icon: creator,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "docker",
    icon: docker,
  },
];

const experiences = [
  {
    title: "AI-Powered Code Reviewer Intern",
    company_name: "CodeLayer Labs",
    icon: codelayer,
    iconBg: "#383E56",
    date: "March 2025 – April 2025",
    points: [
      "Developing and maintaining web applications using React.js and other related technologies.",
      "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
      "Participating in code reviews and providing constructive feedback to other developers.",
    ],
  },
  {
    title: "Machine Learning Intern",
    company_name: "NIT Trichy",
    icon: nitLogo,
    iconBg: "#E6DEDD",
    date: "May 2025 – July 2025",
    points: [
      "Developed an Email Spam Detection System using machine learning algorithms like Naïve Bayes, Logistic Regression, Decision Tree, and Random Forest.",
      "Performed data preprocessing and feature extraction using techniques such as tokenization, stop-word removal, and TF-IDF.",
      "Achieved up to 98.7% accuracy with Multinomial Naïve Bayes through model training and evaluation.",
      "Utilized Python libraries including scikit-learn, pandas, and nltk for implementation.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: "Car Rent",
    description:
      "Web-based platform that allows users to search, book, and manage car rentals from various providers, providing a convenient and efficient solution for transportation needs.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: carrent,
    source_code_link: "https://github.com/",
  },
  {
    name: "Job IT",
    description:
      "Web application that enables users to search for job openings, view estimated salary ranges for positions, and locate available jobs based on their current location.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "restapi",
        color: "green-text-gradient",
      },
      {
        name: "scss",
        color: "pink-text-gradient",
      },
    ],
    image: jobit,
    source_code_link: "https://github.com/",
  },
  {
    name: "Trip Guide",
    description:
      "A comprehensive travel booking platform that allows users to book flights, hotels, and rental cars, and offers curated recommendations for popular destinations.",
    tags: [
      {
        name: "nextjs",
        color: "blue-text-gradient",
      },
      {
        name: "supabase",
        color: "green-text-gradient",
      },
      {
        name: "css",
        color: "pink-text-gradient",
      },
    ],
    image: tripguide,
    source_code_link: "https://github.com/",
  },
];

const education = [
  {
    name: "High School (10th)",
    icon: nitLogo,
    school: "Kendriya Vidyalaya",
    board: "CBSE",
    year: "2020",
    description:
      "Excelled in Mathematics and Science, secured top rank in school.",
  },
  {
    name: "Higher Secondary (12th)",
    icon: nitLogo,
    school: "Kendriya Vidyalaya",
    board: "CBSE",
    year: "2022",
    stream: "MPC",
    description:
      "Focused on Physics, Chemistry, Mathematics; prepared foundation for engineering.",
  },
  {
    name: "Bachelor of Technology (B.Tech)",
    icon: nitLogo,
    university: "National Institute of Technology, Trichy",
    stream: "CSE",
    degree: "Computer Science & Engineering",
    year: "2026",
    description:
      "Pursuing advanced studies in AI/ML, Software Engineering, Data Structures.",
  },
];

const internships = [
  {
    title: "AI Customer Support Chatbot",
    company_name: "Personal Project",
    icon: aiChatbox,
    iconBg: "#383E56",
    date: "Jan 2026",
    points: [
      "Built an embeddable AI-powered chatbot using Next.js, MongoDB, Scalekit, and Vercel for seamless website integration.",
      "Implemented authentication and multi-tenant support, enabling secure and customizable chatbot experiences for different organizations.",
      "Integrated LLM APIs for context-aware responses and maintained conversation history for session continuity.",
    ],
  },
  {
    title: "Mock Interview AI Agent",
    company_name: "Personal Project",
    icon: interview,
    iconBg: "#383E56",
    date: "Dec 2025",
    points: [
      "Developed an AI-powered platform simulating multi-round interviews (HR, Technical, Managerial, General).",
      "Implemented resume-based question generation and real-time interaction using speech technologies.",
      "Designed an evaluation system to analyze responses and provide structured feedback.",
    ],
  },
  {
    title: "Employee Management System",
    company_name: "Personal Project",
    icon: emp,
    iconBg: "#E6DEDD",
    date: "Aug 2025",
    points: [
      "Developed a full-stack web application using MongoDB, Express.js, React.js, and Node.js (MERN).",
      "Implemented role-based authentication with separate dashboards for admins and employees.",
      "Built features for employee management including CRUD operations, leave tracking, and salary management.",
    ],
  },
  {
    title: "AI-Powered Document to Presentation Agent",
    company_name: "Personal Project",
    icon: doc_to_ppt,
    iconBg: "#383E56",
    date: "Dec 2025",
    points: [
      "Built an AI system that converts documents (PDF, DOCX, TXT, CSV) into structured PowerPoint presentations.",
      "Implemented content extraction and slide generation using LLMs and python-pptx for automated presentation creation.",
      "Developed a FastAPI backend with a Streamlit interface for seamless interaction and reliable processing.",
    ],
  },
];

export {
  services,
  technologies,
  experiences,
  internships,
  projects,
  education,
};
