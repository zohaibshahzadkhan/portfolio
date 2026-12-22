// The live site address. Used for absolute links such as the Open Graph image.
export const siteUrl = "https://my-portfolio-iota-ten-10.vercel.app";

export const navItems = [
  { name: "About", link: "#about" },
  { name: "Projects", link: "#projects" },
  { name: "Testimonials", link: "#testimonials" },
  { name: "Contact", link: "#contact" },
];

export const gridItems = [
  {
    id: 1,
    title: "5+ years in product teams across Munich and Berlin",
    description: "",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full h-full",
    titleClassName: "justify-end",
    img: "/client.webp",
    spareImg: "",
  },
  {
    id: 2,
    title: "Led frontend at TerraLoupe",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "My tech stack",
    description: "Building docmind in public",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 5,
    title: "Frontend depth, now going full-stack with AI",
    description: "",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/b5.svg",
    spareImg: "/grid.svg",
  },
  {
    id: 6,
    title: "Open to Senior Frontend / Full-Stack roles",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
];

export const projects: {
  id: number;
  title: string;
  des: string;
  details?: string;
  img: string;
  iconLists: string[];
  tags?: string[];
  link?: string;
  status?: string;
  anchor?: string;
  hidden?: boolean;
}[] = [
  {
    id: 1,
    title: "docmind",
    anchor: "docmind",
    // Add the repo link when it is public.
    des: "An AI assistant that helps internationals in Germany understand and answer official letters and contracts.",
    details:
      "docmind helps internationals in Germany make sense of German letters from the Finanzamt, landlords, health insurers (Krankenkasse) and employers. Upload a letter and docmind pulls out who sent it, what they want and the deadline (Frist). You can ask questions and get answers that cite the exact passage, and it drafts a German reply that you approve before anything is sent. 🚧 In active development, building in public.",
    img: "/docmind.svg",
    iconLists: [],
    tags: ["Next.js", "TypeScript", "LLM", "PostgreSQL"],
    status: "In development",
  },
  {
    id: 2,
    title: "SocialVibe",
    des: "A dynamic social media app built with React, offering features for user interaction and content sharing.",
    img: "/socialvibe.png",
    iconLists: ["/re.svg", "/tail.svg", "/py.svg", "/django.svg", "/vite.svg","psql.svg", "cloudinary.svg"],
    link: "https://github.com/zohaibshahzadkhan/SocialVibe-React-App",
    hidden: true,
  },
];

export const testimonials = [
  {
    quote:
      "I rarely come across real talents who stand out like Zohaib Shahzad. I had the pleasure of working with him for 3 years, collaborating on several projects. Zohaib's ability to handle multiple projects was unlike any I’ve seen before and made a dramatic increase in productivity. As a team member or a leader, Zohaib earns my highest recommendation.",
    name: "Engr. M. Mursaleen Javed",
    title: "MS SQL Administrator at Alpha Data",
  },
  {
    quote:
      "Zohaib Shahzad is a highly motivated and talented software engineer with a focus on UX and ReactJS. I've been working with him on a project for the past 2 years and it's been nothing but bliss to have him on the team. He has a good comprehension of complex requirements and great analytical skills. Furthermore, he works very independently. With his support, we've been able to create and launch an amazing product. He is also a very fun and likeable person. I can highly recommend him!",
    name: "Michael Thomas",
    // TODO: replace with Michael's real job title and company
    title: "Visionary Architect",
  },
  {
    quote:
      "Zohaib is an exceptional frontend developer with outstanding skills in React, Vue.js, and JavaScript. Over 2 years, he demonstrated a deep understanding of frontend principles and played a key role in delivering high-quality projects. His eagerness to explore new technologies, especially in cloud computing, shows his commitment to growth. Zohaib is a valuable team player with a positive attitude and strong work ethic. I highly recommend him for any frontend or full stack development position.",
    name: "Adrian Hagerty",
    title: "Engineering Team Lead at VoiceLine",
  },
];



export const companies = [
  {
    id: 1,
    name: "cloudinary",
    img: "/cloud.svg",
    nameImg: "/cloudName.svg",
  },
  {
    id: 2,
    name: "appwrite",
    img: "/app.svg",
    nameImg: "/appName.svg",
  },
  {
    id: 3,
    name: "HOSTINGER",
    img: "/host.svg",
    nameImg: "/hostName.svg",
  },
  {
    id: 4,
    name: "stream",
    img: "/s.svg",
    nameImg: "/streamName.svg",
  },
  {
    id: 5,
    name: "docker.",
    img: "/dock.svg",
    nameImg: "/dockerName.svg",
  },
];

export type WorkExperience = {
  id: number;
  title: string;
  company?: string;
  employment?: string;
  dates: string;
  duration?: string;
  location?: string;
  workplace?: string;
  isCareerBreak?: boolean;
  desc?: string;
  bullets?: string[];
  technologies?: string[];
  timeline?: {
    title: string;
    dates: string;
    duration?: string;
    desc?: string;
  }[];
  thumbnail: string;
};

// Reverse chronological order.
export const workExperience: WorkExperience[] = [
  {
    id: 1,
    title: "Career Break",
    dates: "Dec 2025 – Present",
    isCareerBreak: true,
    desc: "Family emergency, then professional development. Building docmind, an AI assistant for German official letters.",
    thumbnail: "/exp2.svg",
  },
  {
    id: 2,
    title: "Founding Full Stack Engineer",
    company: "Thea Care",
    employment: "Full-time",
    dates: "Sep 2025 – Nov 2025",
    duration: "3 months",
    location: "Berlin, Germany",
    workplace: "Hybrid",
    bullets: [
      "Founding engineer on a Next.js skincare product, working directly with the CEO and CTO on product priorities",
      "Stabilised the existing Next.js frontend, fixing bugs and broken flows that blocked users",
      "Introduced structured state management with Zustand, replacing prop drilling and scattered local state so new features were simpler to add",
      "Configured PostHog product analytics and error tracking, giving the founders their first data on user behaviour",
      "Improved application logging so production issues could be traced and fixed faster",
      "Role ended when the company's funding application covering the position was not approved",
    ],
    technologies: ["Next.js", "Zustand", "PostHog", "Python"],
    thumbnail: "/exp3.svg",
  },
  {
    id: 3,
    title: "Career development and full-stack upskilling",
    dates: "Jan 2024 – Aug 2025",
    duration: "1 year 8 months",
    location: "Berlin, Germany",
    isCareerBreak: true,
    bullets: [
      "Completed the Full Stack Software Development Diploma (Code Institute): Python, Django, Django REST Framework, PostgreSQL, React",
      "Built SocialVibe (Code Institute capstone), a social app with a React frontend and Django REST API, with authentication, posts, comments and likes",
      "Completed a 47-hour AWS Bootcamp (The Cloud Bootcamp) with guided labs on IAM, EC2, RDS, Elastic Beanstalk, DynamoDB, CloudFront and Terraform",
    ],
    thumbnail: "/exp2.svg",
  },
  {
    id: 4,
    title: "Edge Case Research",
    employment: "Full-time",
    dates: "Jun 2020 – Jan 2024",
    duration: "3 years 8 months",
    location: "Munich, Germany",
    workplace: "Remote",
    timeline: [
      {
        title: "Software Engineer II",
        dates: "Mar 2022 – Jan 2024",
        duration: "1 year 11 months",
        desc: "Built and maintained the frontend of nLoop, a safety-case management platform used by autonomous-driving and EV teams, integrating RESTful APIs with backend teams for reliable data flow. Improved frontend performance and accessibility across the application.",
      },
      {
        title: "Software Engineer",
        dates: "Jun 2020 – Mar 2022",
        duration: "1 year 10 months",
      },
    ],
    thumbnail: "/exp1.svg",
  },
  {
    id: 6,
    title: "Software Engineer",
    company: "TerraLoupe",
    employment: "Full-time",
    dates: "Sep 2018 – Jun 2020",
    duration: "1 year 10 months",
    location: "Munich, Germany",
    workplace: "Remote",
    bullets: [
      "Led frontend development of TerraLabel in React, delivering reusable, high-quality UI components",
      "Introduced unit testing with Jest and kept code quality consistent",
      "Designed responsive, user-friendly interfaces with cross-functional teammates",
    ],
    thumbnail: "/exp4.svg",
  },
  {
    id: 7,
    title: "Lab Engineer",
    company: "Bahria University",
    employment: "Full-time",
    dates: "Aug 2016 – Aug 2018",
    duration: "2 years 1 month",
    location: "Pakistan",
    desc: "Served as a Lab Instructor in the Department of Software Engineering.",
    thumbnail: "/exp3.svg",
  },
];

export const socialMedia = [
  {
    id: 1,
    name: "GitHub",
    img: "/git.svg",
    url: "https://github.com/zohaibshahzadkhan"
  },
  {
    id: 3,
    name: "LinkedIn",
    img: "/link.svg",
    url:"https://www.linkedin.com/in/zohaibshahzad00/"
  },
];