import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting seed database execution...");

  // Clean existing database records
  await prisma.adminUser.deleteMany();
  await prisma.jobApplication.deleteMany();
  await prisma.jobPost.deleteMany();
  await prisma.newsArticle.deleteMany();
  await prisma.roadmapPhase.deleteMany();
  await prisma.project.deleteMany();
  await prisma.leader.deleteMany();
  await prisma.member.deleteMany();
  await prisma.company.deleteMany();

  console.log("🧹 Database cleaned.");

  // 1. Create Companies
  const psl = await prisma.company.create({
    data: {
      name: "Purrfect Software Limited",
      slug: "purrfect-software",
      industry: "Software Development & AI Solutions",
      logo: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80", // Premium geometric logo placeholder
      description: "Pioneering SaaS systems, enterprise cloud architectures, AI automation, and high-performance web/mobile solutions that shape the businesses of tomorrow.",
      foundedYear: 2022,
      mission: "To deliver elite software engineering, simplify business workflows through automation, and implement scalable, state-of-the-art AI systems.",
      vision: "To become a world-class center of software craftsmanship, leading global technological revolutions from the heart of Asia.",
      services: JSON.stringify([
        "Software Development",
        "SaaS Products",
        "Web Applications",
        "Mobile Applications",
        "AI Solutions",
        "Enterprise Systems",
        "Cloud Solutions",
        "Business Automation"
      ]),
      statistics: JSON.stringify({
        "Engineers": "30+",
        "SaaS Products": "4",
        "Clients Served": "100+",
        "Uptime Promise": "99.99%"
      }),
      contactEmail: "info@purrfectsoftware.com",
      websiteUrl: "https://purrfectsoftware.com"
    }
  });

  const mm = await prisma.company.create({
    data: {
      name: "Motion Mechanics",
      slug: "motion-mechanics",
      industry: "Physiotherapy & Healthcare",
      logo: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=150&auto=format&fit=crop&q=80",
      description: "A premium clinical chain offering evidence-based musculoskeletal care, personalized rehabilitation protocols, and innovative health-tech integrations.",
      foundedYear: 2023,
      mission: "To restore functional movement, enhance physical well-being, and drive research-backed patient rehabilitation protocols.",
      vision: "To establish standard-setting physical therapy clinics internationally, powered by telemedicine and intelligent motion diagnostics.",
      services: JSON.stringify([
        "Physiotherapy",
        "Sports Injury Rehabilitation",
        "Healthcare Services",
        "Orthopedic Care",
        "Patient Care Diagnostics",
        "Research and Development"
      ]),
      statistics: JSON.stringify({
        "Clinics": "3",
        "Patients Healed": "5,000+",
        "Specialists": "12",
        "Satisfaction Rate": "98%"
      }),
      contactEmail: "care@motionmechanics.com",
      websiteUrl: "https://motionmechanics.com"
    }
  });

  console.log("🏢 Companies created.");

  // 2. Create Leaders
  // Level 1: Founder
  const founder = await prisma.leader.create({
    data: {
      name: "S. M. Masud Pervez",
      slug: "masud-pervez",
      photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&auto=format&fit=crop&q=80",
      position: "Founder & Chairman",
      hierarchyLevel: 1,
      biography: "An tech visionary and ecosystem builder with over 15 years of industry leadership. Driven by a passion to combine software innovation, healthcare advancements, and community growth into one self-sustaining corporate universe.",
      responsibilities: "Ecosystem strategy, capital investments, key joint-ventures, and setting the overall cultural compass for all sister entities.",
      contribution: "Conceived the Purrfect Universe framework, aligned strategic investments, and successfully scaled first-wave companies PSL and Motion Mechanics.",
      visionStatement: "Building a bridge between present industrial boundaries and future global possibilities through digital empowerment.",
      achievements: JSON.stringify([
        "Ecosystem Architect of the Year 2025",
        "Founded 4 successful ventures across 2 industries",
        "Incubated 50+ young engineering talents"
      ]),
      socialLinks: JSON.stringify({
        linkedin: "https://linkedin.com",
        twitter: "https://twitter.com",
        github: "https://github.com"
      })
    }
  });

  // Level 2: Board Member
  await prisma.leader.create({
    data: {
      name: "Dr. Sarah Chowdhury",
      slug: "sarah-chowdhury",
      photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80",
      position: "Board Director & Healthcare Strategy Head",
      hierarchyLevel: 2,
      biography: "A clinical rehabilitation specialist holding a PhD in Musculoskeletal Science. Advises the board on all medical expansion strategies, clinical compliance standards, and health-tech integrations.",
      responsibilities: "Healthcare portfolio growth, quality governance across clinic chains, and medical-academic partnerships.",
      contribution: "Designed standard operating procedures for Motion Mechanics, cutting patient recovery timelines by 15% via tech integration.",
      visionStatement: "Standardizing physical therapy into an accessible, evidence-led, digitally monitored therapeutic discipline.",
      achievements: JSON.stringify([
        "Published 12 clinical papers in international journals",
        "Keynote speaker at Global Health Tech 2024",
        "Clinical Excellence Award 2024"
      ]),
      socialLinks: JSON.stringify({
        linkedin: "https://linkedin.com",
        researchgate: "https://researchgate.net"
      })
    }
  });

  // Level 3: CEOs
  const ceoPSL = await prisma.leader.create({
    data: {
      name: "Kazi Arafat",
      slug: "kazi-arafat",
      photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&auto=format&fit=crop&q=80",
      position: "Chief Executive Officer, PSL",
      hierarchyLevel: 4,
      companyId: psl.id,
      biography: "A seasoned technology manager and systems architect. Over a decade of experience scaling enterprise applications and managing high-performing agile engineering cohorts.",
      responsibilities: "Strategic software operations, client partnerships, P&L management, and architectural oversight for major SaaS deliverables.",
      contribution: "Led the development of the Purrfect Core enterprise system, onboarding 5 Fortune-500 client companies in 18 months.",
      visionStatement: "Enforcing clean architecture, rigorous type-safety, and developer autonomy to build world-class products.",
      achievements: JSON.stringify([
        "Scaled engineering department from 5 to 30+ specialists",
        "Pioneered serverless automation frameworks reducing cloud costs by 40%",
        "Top Technical Manager of the Year 2024"
      ]),
      socialLinks: JSON.stringify({
        linkedin: "https://linkedin.com",
        github: "https://github.com"
      })
    }
  });

  const ceoMM = await prisma.leader.create({
    data: {
      name: "Tashfia Rahman",
      slug: "tashfia-rahman",
      photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80",
      position: "Chief Operating Officer & Clinic Director, MM",
      hierarchyLevel: 4,
      companyId: mm.id,
      biography: "A physiotherapist and healthcare manager who has managed national sports teams. Specializes in clinic expansion and patient lifecycle experience optimization.",
      responsibilities: "Operations control, clinician hiring, franchise expansion, and patient service standards validation.",
      contribution: "Spearheaded the launch of MM's second and third major clinical hubs, turning them cash-flow positive within 3 months.",
      visionStatement: "Providing patient care where human warmth and advanced diagnostics intersect.",
      achievements: JSON.stringify([
        "Managed clinical care for 500+ national athletes",
        "Turnaround strategist for 3 healthcare clinics",
        "Best Young Healthcare Entrepreneur 2025"
      ]),
      socialLinks: JSON.stringify({
        linkedin: "https://linkedin.com"
      })
    }
  });

  console.log("👑 Leaders created.");

  // 3. Create Universe Members
  const member1 = await prisma.member.create({
    data: {
      name: "Tariqul Islam",
      username: "tariqul",
      photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80",
      designation: "Lead Frontend Engineer",
      department: "Engineering",
      companyId: psl.id,
      skills: JSON.stringify(["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Three.js"]),
      bio: "A frontend enthusiast passionate about user experience, CSS animations, and building fast, accessible web applications.",
      journey: "Joined as a Junior Developer in 2022, rose to Lead Frontend Engineer by successfully deploying our core design system and refactoring the enterprise portal.",
      contactEmail: "tariqul@purrfectsoftware.com",
      socialLinks: JSON.stringify({
        linkedin: "https://linkedin.com",
        github: "https://github.com/tariqul"
      })
    }
  });

  const member2 = await prisma.member.create({
    data: {
      name: "Farhana Alam",
      username: "farhana",
      photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&auto=format&fit=crop&q=80",
      designation: "Senior Backend Architect",
      department: "Engineering",
      companyId: psl.id,
      skills: JSON.stringify(["Node.js", "NestJS", "PostgreSQL", "Prisma", "Redis", "Docker", "AWS"]),
      bio: "Scalability focused backend engineer. Specializes in microservices, database optimizations, and serverless compute models.",
      journey: "Joined in 2023 to design the architecture of our high-volume real-time messaging pipeline, managing up to 10k messages per second.",
      contactEmail: "farhana@purrfectsoftware.com",
      socialLinks: JSON.stringify({
        linkedin: "https://linkedin.com",
        github: "https://github.com/farhana"
      })
    }
  });

  const member3 = await prisma.member.create({
    data: {
      name: "Asif Zaman",
      username: "asif",
      photo: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=300&auto=format&fit=crop&q=80",
      designation: "Senior Physiotherapist",
      department: "Healthcare",
      companyId: mm.id,
      skills: JSON.stringify(["Manual Therapy", "Dry Needling", "Kinesiology", "Exercise Prescription", "Stroke Rehab"]),
      bio: "Dedicated physical therapist focused on orthopedic cases and dry needling applications. Believes in patient-centered education.",
      journey: "Joined in early 2023 as clinician, now guiding junior therapists and leading MM's community rehab sessions.",
      contactEmail: "asif@motionmechanics.com",
      socialLinks: JSON.stringify({
        linkedin: "https://linkedin.com"
      })
    }
  });

  const member4 = await prisma.member.create({
    data: {
      name: "Zerin Tasnim",
      username: "zerin",
      photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&auto=format&fit=crop&q=80",
      designation: "Lead UX Designer",
      department: "Creative",
      companyId: psl.id,
      skills: JSON.stringify(["Figma", "UI/UX Design", "Wireframing", "User Research", "Interaction Design"]),
      bio: "Believer in visual clarity, interactive feedback, and clean layouts. Drives brand consistency and designs state-of-the-art admin panels.",
      journey: "Headed the visual redesign of PSL products, creating the unified design library which boosted client satisfaction scores by 35%.",
      contactEmail: "zerin@purrfectsoftware.com",
      socialLinks: JSON.stringify({
        linkedin: "https://linkedin.com",
        dribbble: "https://dribbble.com"
      })
    }
  });

  console.log("👥 Members created.");

  // 4. Create Projects
  await prisma.project.create({
    data: {
      name: "Purrfect Core Enterprise",
      slug: "purrfect-core",
      category: "Software Products",
      status: "Live",
      description: "An automated cloud ERP and business automation workspace built for corporate ecosystems, facilitating real-time data coordination across group companies.",
      problem: "Ecosystem businesses struggle to share core client profiles, financial compliance records, and resource pipelines securely due to disconnected third-party tools.",
      solution: "We designed a multi-tenant workspace with centralized role management, encrypted client directories, and direct accounting sync hooks.",
      technology: JSON.stringify(["Next.js", "TypeScript", "tRPC", "Prisma", "PostgreSQL", "Tailwind CSS", "Redis"]),
      timeline: "12 Months (2024)",
      results: "Improved administrative throughput by 50% and slashed license costs by $15,000 annually.",
      companyId: psl.id
    }
  });

  await prisma.project.create({
    data: {
      name: "Rehab Track Health Portal",
      slug: "rehab-track",
      category: "Healthcare Projects",
      status: "In Development",
      description: "A joint tech-health venture between PSL and MM. Offers patients digital exercise tracking, video posture guidance, and direct messaging with clinicians.",
      problem: "Physical therapy patients have a 70% drop-out rate in home exercises because they lack guidance, visual metrics, and instant clinical feedback.",
      solution: "A mobile application utilizing motion detection algorithms to check posture and trigger reminders, integrated into MM's patient management system.",
      technology: JSON.stringify(["React Native", "Expo", "FastAPI", "Python", "OpenCV", "SQLite"]),
      timeline: "Active (Scheduled launch Q4 2026)",
      results: "Initial pilot program showed exercise adherence rates jumped from 30% to 75% in a cohort of 100 knee-rehab patients.",
      companyId: mm.id
    }
  });

  console.log("🚀 Projects created.");

  // 5. Create Roadmap Phases
  await prisma.roadmapPhase.create({
    data: {
      phase: 1,
      year: "2022 - 2023",
      title: "Foundation Phase",
      description: "Establishing the parent company governance, setting up first-wave offices, building core engineering teams at PSL, and launching the first MM clinical center.",
      status: "Completed"
    }
  });

  await prisma.roadmapPhase.create({
    data: {
      phase: 2,
      year: "2024 - 2025",
      title: "Ecosystem Expansion",
      description: "Securing local enterprise clients, launching the second clinical facility for MM, establishing the shared admin pipeline, and building product prototypes.",
      status: "Completed"
    }
  });

  await prisma.roadmapPhase.create({
    data: {
      phase: 3,
      year: "2026",
      title: "Automation & Innovation",
      description: "Launching joint health-tech platforms, deploying AI workflows in core systems, expanding engineering staff, and standardizing our custom design library.",
      status: "In Progress"
    }
  });

  await prisma.roadmapPhase.create({
    data: {
      phase: 4,
      year: "2030",
      title: "Global Venture Reach",
      description: "Setting up cross-border operations, exporting health-tech SaaS tools, developing global investment channels, and entering international healthcare spaces.",
      status: "Planned"
    }
  });

  console.log("🗺️ Roadmap phases created.");

  // 6. Create Newsroom Articles
  await prisma.newsArticle.create({
    data: {
      title: "Purrfect Universe Unveils Joint Health-Tech Ventures for 2026",
      slug: "joint-health-tech-ventures",
      category: "Product Launch",
      content: "We are excited to announce our upcoming digital rehabilitation platform, Rehab Track. This application bridges PSL's top-tier engineering talent with Motion Mechanics' clinical excellence. Patients will benefit from home posture checking and direct clinician links, reducing physical clinic load and improving accessibility.",
      author: "Group Communications",
      featuredImage: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format&fit=crop&q=80",
      readingTime: "3 min read",
      seoMetadata: JSON.stringify({
        title: "Health-Tech Ventures 2026 | Purrfect Universe",
        description: "Explore the merger of software engineering and clinical healthcare under Purrfect Universe."
      })
    }
  });

  await prisma.newsArticle.create({
    data: {
      title: "Purrfect Software Limited Scaled to 30+ Engineers",
      slug: "psl-engineering-milestone",
      category: "Company News",
      content: "By focus on strict development standards and TypeScript reliability, PSL has grown its primary team size. This enables us to take on complex cloud migrations and next-gen AI automation solutions for global partners.",
      author: "Kazi Arafat",
      featuredImage: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop&q=80",
      readingTime: "2 min read",
      seoMetadata: JSON.stringify({
        title: "PSL Team Expansion Milestone | Purrfect Software",
        description: "Learn about the growth and scaling of our software engineering cohorts."
      })
    }
  });

  console.log("📰 News articles created.");

  // 7. Create Job Posts
  await prisma.jobPost.create({
    data: {
      position: "Frontend Developer (Next.js & Tailwind)",
      department: "Engineering",
      location: "Dhaka, Bangladesh (Hybrid)",
      employmentType: "Full-time",
      experience: "2+ years",
      responsibilities: JSON.stringify([
        "Build, test, and deploy interactive user interfaces using Next.js App Router.",
        "Collaborate with UI/UX designers to translate Figma design libraries to clean, responsive Tailwind code.",
        "Perform runtime optimizations to maintain fast core web vitals."
      ]),
      requirements: JSON.stringify([
        "Strong experience with React, Next.js, TypeScript, and modern CSS tools.",
        "Solid understanding of client vs server components, async data fetching, and state management.",
        "Good communication skills in team environments."
      ]),
      benefits: JSON.stringify([
        "Attractive salary package with performance bonuses.",
        "Two festival bonuses.",
        "Weekly learning sessions and structured mentorship path.",
        "Friendly, collaborative tech culture."
      ]),
      status: "Active",
      companyId: psl.id
    }
  });

  await prisma.jobPost.create({
    data: {
      position: "Clinical Physiotherapist",
      department: "Healthcare",
      location: "Dhaka, Bangladesh",
      employmentType: "Full-time",
      experience: "1+ years",
      responsibilities: JSON.stringify([
        "Perform complete diagnostic examinations on patients with orthopedic or physical motion restrictions.",
        "Formulate and record detailed, custom evidence-based exercise regimens.",
        "Conduct patient progress checkups and integrate with our Rehab Track tracking system."
      ]),
      requirements: JSON.stringify([
        "Bachelor of Science in Physiotherapy from a recognized institution.",
        "Current clinical practice registry license.",
        "Empathy, patience, and excellent interpersonal skills."
      ]),
      benefits: JSON.stringify([
        "Competitive clinical salary.",
        "Academic study sponsorship opportunities.",
        "Annual performance incentives.",
        "Subsidized medical treatments."
      ]),
      status: "Active",
      companyId: mm.id
    }
  });

  console.log("💼 Job posts created.");

  // 8. Create Admin Users with RBAC Roles
  await prisma.adminUser.create({
    data: {
      name: "Ecosystem Root Admin",
      email: "superadmin@purrfect.universe",
      password: "superadmin123", // Pre-configured plain password for direct developer testing
      role: "Super Admin"
    }
  });

  await prisma.adminUser.create({
    data: {
      name: "PSL Admin Manager",
      email: "psladmin@purrfect.universe",
      password: "psladmin123",
      role: "Company Admin",
      companyId: psl.id
    }
  });

  await prisma.adminUser.create({
    data: {
      name: "MM Clinic Manager",
      email: "mmadmin@purrfect.universe",
      password: "mmadmin123",
      role: "Company Admin",
      companyId: mm.id
    }
  });

  await prisma.adminUser.create({
    data: {
      name: "Ecosystem Talent Head",
      email: "hr@purrfect.universe",
      password: "hr123",
      role: "HR Manager"
    }
  });

  await prisma.adminUser.create({
    data: {
      name: "Group Publisher",
      email: "content@purrfect.universe",
      password: "content123",
      role: "Content Manager"
    }
  });

  await prisma.adminUser.create({
    data: {
      name: "General Auditor",
      email: "viewer@purrfect.universe",
      password: "viewer123",
      role: "Viewer"
    }
  });

  console.log("🔒 Admin Users with RBAC configured.");

  console.log("🎉 Database seeding completed successfully!");
}

main()
  .catch((e) => {
    console.error("❌ Seed execution encountered an error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
