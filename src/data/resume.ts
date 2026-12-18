// Typed portfolio content sourced directly from `src/assets/me/Mohammad.Momen.Defdaa.-.Resume.pdf`.
import fourierSeriesVideo from "@/assets/me/fourier_series_momen.mp4";

export interface EducationItem {
    degree: string;
    field: string;
    institution: string;
    location: string;
    graduated: string;
    average: string;
    summary: string;
}

export interface ExperienceItem {
    id: string;
    company: string;
    role: string;
    period: string;
    location: string;
    summary: string;
}

export interface ProjectItem {
    id: string;
    name: string;
    role: string;
    status: string;
    summary: string;
    highlights: readonly string[];
    stack: readonly string[];
    // Optional repository/project link rendered in the card footer.
    href?: string;
    // Optional preview clip that loops while its folder card is clicked/focused.
    video?: {
        src: string;
        label: string;
    };
}

export interface ContactItem {
    id: string;
    label: string;
    display: string;
    href: string;
    external?: boolean;
    copyValue?: string;
}

export const SKILLS_OVERVIEW =
    "My focus leans toward systems programming, networking, and cybersecurity, where code meets the OS and the wire. Along the way, I've built across desktop apps, web backends, containerized tooling, and hardware/software diagnostics. Rather than locking into one stack, I keep strong fundamentals across domains so I can pick up any area and go deep when a problem calls for it.";

export const HERO_PUNCHLINE =
    "Building systems from the ground up, mostly to understand how they break.";

export const ABOUT = {
    summary:
        "Computer and Automation Engineering graduate with a strong cross-disciplinary foundation. What started as a hobby in desktop development evolved into web development and broad self-teaching across languages, tools, and system internals. That hands-on breadth kept circling back to one question: how systems actually break, driving a transition into cybersecurity. Now focused on penetration testing, specializing in network and web security.",
} as const;

export const EDUCATION = {
    field: "Computer and Automation Engineering",
    degree: "Bachelor's Degree",
    institution: "Damascus University",
    location: "Damascus, Syria",
    graduated: "2026",
    average: "~74.5%",
    summary:
        "I hold a Bachelor's degree in Computer and Automation Engineering from Damascus University, finishing with a ~74.5% overall average.",
} as const satisfies EducationItem;

export const EXPERIENCE_PUNCHLINE =
    "Not systems or security roles yet, just adjacent hands-on work in hardware and OS diagnostics.";

export const EXPERIENCE = [
    {
        id: "valuelaps",
        company: "ValueLaps",
        role: "Software Troubleshooting & Maintenance Specialist",
        period: "Aug 2025 – Present",
        location: "Damascus, Syria",
        summary:
            "Specialized in software troubleshooting, diagnostics, fixes, and maintenance for laptops.",
    },
    {
        id: "istore",
        company: "iStore Company",
        role: "Technical Support & Sales Specialist",
        period: "Jul 2020 – Apr 2025",
        location: "Damascus, Syria",
        summary:
            "Provided hardware and software troubleshooting and diagnostics for laptops, alongside sales and customer-facing service.",
    },
] as const satisfies readonly ExperienceItem[];

export const PROJECTS_PUNCHLINE =
    "I like doing hobby projects for fun: math, system tools, and low-level stuff.";

export const PROJECTS = [
    {
        id: "eams",
        name: "Employee Activity Monitoring",
        role: "Backend & Desktop",
        status: "2026 · Graduation",
        summary:
            "Privacy-first workstation tracker measuring raw interactivity instead of screenshots, recordings, or camera feeds.",
        highlights: [
            "Scalable microservice web server architecture",
            "NGINX, Apache Kafka event streaming, and Keycloak IAM",
            "Desktop monitoring app in Rust with Slint",
        ],
        stack: ["Rust", "Slint", "Kafka", "NGINX", "Keycloak"],
    },
    {
        id: "div",
        name: "div",
        role: "Creator & Developer",
        status: "In Progress",
        summary:
            "C-based CLI API client built on libcurl with a Git-like interface, optimized for rapid and intuitive request crafting.",
        highlights: [],
        stack: ["C", "libcurl", "CLI"],
    },
    {
        id: "curlone",
        name: "curlone",
        role: "Co-Creator & Backend",
        status: "In Progress",
        summary:
            "Open-source, regexone-style platform teaching curl via short exercises run inside isolated, network-locked Docker sandboxes.",
        highlights: [],
        stack: ["Docker", "Sandbox", "Open Source"],
    },
    {
        id: "fose",
        name: "fose",
        role: "Fourier Series Visualizer",
        status: "Hobby · Math",
        summary: "Look! Here's my name being drawn using a Fourier series.",
        highlights: [],
        stack: [],
        href: "https://github.com/d3fd44/fose",
        video: {
            src: fourierSeriesVideo,
            label: "Fourier series epicycles drawing the name momen",
        },
    },
] as const satisfies readonly ProjectItem[];

export const CONTACT_ITEMS: readonly ContactItem[] = [
    {
        id: "email",
        label: "Email",
        display: "d3fd44@gmail.com",
        href: "mailto:d3fd44@gmail.com",
        copyValue: "d3fd44@gmail.com",
    },
    {
        id: "github",
        label: "GitHub",
        display: "d3fd44",
        href: "https://github.com/d3fd44",
        external: true,
    },
    {
        id: "linkedin",
        label: "LinkedIn",
        display: "Mohammad Momen Defdaa",
        href: "https://linkedin.com/in/mohammad-momen-defdaa-0a18a0258",
        external: true,
    },
    {
        id: "x",
        label: "X",
        display: "@d3fd44",
        href: "https://x.com/d3fd44",
        external: true,
    },
];
