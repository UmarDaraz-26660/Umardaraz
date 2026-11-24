import CaseStudyLayout from "../components/CaseStudyLayout.jsx";

const data = {
  name: "Quran Learn",
  type: "Role-Based Quran Learning Management System",
  stack: ["React.js", "Node.js", "Express.js", "MySQL", "Tailwind CSS", "JWT Authentication"],
  live: null,
  github: "https://github.com/UmarDaraz-26660/Quran-Learn-Web-Application",
  image: "/images/QLD.webp",
  heroTagline:
    "A full-stack learning management system for online Quran education, with dedicated dashboards for Admins, Teachers, Students, and Parents.",
  sections: [
    {
      heading: "The problem",
      body: "Online Quran learning involves several distinct stakeholders — administrators managing the institution, teachers running classes, students attending and progressing, and parents who need visibility into their child's attendance and results. Most small learning platforms either give everyone the same flat access or require separate systems per role. Quran Learn was built to handle all four roles in a single system, with each seeing only what's relevant to them.",
    },
    {
      heading: "My role",
      body: "I built this as a full-stack solo project — designing the MySQL schema for a multi-role system, building the Express REST API, implementing authentication and authorization, and building the React frontend with role-specific dashboards.",
    },
    {
      heading: "Key features",
      points: [
        "Secure role-based access control for four distinct roles: Admins, Teachers, Students, and Parents.",
        "JWT authentication with bcrypt password encryption for secure credential handling.",
        "Role-based authorization middleware ensuring each user can only reach the routes and data relevant to their role.",
        "Attendance tracking, class scheduling, and Parent-Teacher Meeting (PTM) coordination.",
        "Results and student progress tracking dashboards.",
        "Fee verification workflows and teacher approval flows for admin oversight.",
      ],
    },
    {
      heading: "Technical decisions",
      body: "MySQL fit naturally here given the clearly relational structure between users, roles, classes, attendance records, and results. JWT plus bcrypt was chosen for authentication so the system could stay self-contained without depending on a third-party auth provider, while still keeping passwords and sessions secure. The frontend was built with reusable React components so that dashboards for different roles could share layout and UI patterns without duplicating code.",
    },
    {
      heading: "Challenges",
      body: "The main challenge was designing authorization correctly across four roles with different permissions and views into overlapping data — for example, a parent needs to see their child's attendance and results, but not other students' data, while a teacher needs to see their own class roster but not the full admin view. Getting the role-based authorization logic right at the API layer, not just hidden in the UI, was essential for real security.",
    },
    {
      heading: "Result",
      body: "Quran Learn shipped as a complete role-based LMS with working dashboards for all four user types. The full source is available on GitHub.",
    },
  ],
};

export default function QuranLearn() {
  return <CaseStudyLayout data={data} />;
}