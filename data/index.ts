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
    title: "5+ years in product teams across Berlin and the US",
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
    // Placeholder: replace with the real repo URL when it exists.
    link: "https://github.com/zohaibshahzadkhan/docmind",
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
    title: "Founding Full-Stack Engineer",
    company: "Thea Care",
    employment: "Full-time",
    dates: "Sep 2025 – Nov 2025",
    duration: "3 months",
    location: "Berlin, Germany",
    workplace: "Hybrid",
    desc: "Founding engineer working closely with the CEO and CTO to shape the product vision in the skincare domain. Role ended when the company's funding application covering the position was not approved.",
    technologies: ["Next.js", "Python", "AWS", "AWS CDK", "AWS Amplify", "PostHog"],
    thumbnail: "/exp3.svg",
  },
  {
    id: 3,
    title: "Career Break – Professional Development",
    dates: "Feb 2024 – Aug 2024",
    duration: "7 months",
    location: "Berlin, Germany",
    isCareerBreak: true,
    desc: "Earned a Diploma in Full Stack Software Development (Advanced Front End) from Code Institute. Additionally, I expanded my expertise in AWS Cloud services, including IAM, RDS, CloudWatch, S3, VPC, and EC2.",
    thumbnail: "/exp2.svg",
  },
  {
    id: 4,
    title: "Edge Case Research",
    employment: "Full-time",
    dates: "Jun 2020 – Jan 2024",
    location: "Berlin, Germany",
    workplace: "Remote",
    timeline: [
      {
        title: "Software Engineer II",
        dates: "Mar 2022 – Jan 2024",
        duration: "1 year 11 months",
        desc: "Developed user interfaces with Vue.js, Vuetify, and React, enhancing user experience. Worked with design and backend teams to translate concepts into functional solutions using HTML, CSS, and JavaScript (ES6). Optimized performance and resolved technical challenges to boost user satisfaction.",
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
    location: "Berlin, Germany",
    workplace: "Remote",
    desc: "Led the frontend of TerraLabel, a React application, across design, implementation and testing. Worked closely with design teams to integrate UI/UX elements, boosting user engagement and satisfaction. Ensured component reliability through thorough testing.",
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