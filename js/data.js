/**
 * Clark Construction — US Portal Data & Configuration
 * Uses official PCL website photography with local fallbacks.
 */

window.SITE_DATA = {
  brand: {
    name: "Clark Construction",
    shortName: "CLARK",
    logo: "logo.png",
    tagline: "Building a Better Future, Together.",
    regionLabel: "United States (EN)",
    ownershipBadge: "100% Employee-Owned",
    email: "contact@clarkgrouppartners.com",
    phone: "+1 (800) 555-0194",
    hq: "Bethesda & Denver — U.S. National Operations"
  },

  regions: [
    { code: "us-en", label: "United States (EN)", flag: "US", active: true },
    { code: "ca-en", label: "Canada (EN)", flag: "CA", active: false },
    { code: "ca-fr", label: "Canada (FR)", flag: "CA", active: false },
    { code: "au-en", label: "Australia (EN)", flag: "AU", active: false },
    { code: "cb-en", label: "Caribbean (EN)", flag: "CB", active: false }
  ],

  heroSlides: [
    {
      id: "slide-future",
      tabNumber: "01",
      tabLabel: "Our Culture",
      tabTitle: "Building a Better Future, Together",
      eyebrow: "100% EMPLOYEE-OWNED CONSTRUCTION LEADER",
      title: "Building a Better Future, Together.",
      subtitle:
        "From iconic skylines and mission-critical healthcare to next-generation clean energy, our employee-owners deliver certainty at every scale.",
      primaryCta: { label: "Read Story", href: "who-we-are.html" },
      secondaryCta: { label: "Explore Our Work", href: "our-work.html" },
      video: "https://www.pcl.com/content/dam/header-videos/LA-Night.mp4",
      image: "assets/images/pcl/nisku-mod-yard.jpg",
      remoteImage: "https://www.pcl.com/content/dam/people-working/PCL%20-%20Nisku%20Mod%20Yard%20-%20June%2010,%202016-57-min.jpg",
      fallback: "assets/images/hero-skyline.jpg",
      statBadge: { value: "$11.4B", label: "Annual U.S. & North American Volume" }
    },
    {
      id: "slide-civil",
      tabNumber: "02",
      tabLabel: "U.S. Infrastructure",
      tabTitle: "Engineering Connections Across America",
      eyebrow: "CIVIL INFRASTRUCTURE & WATER",
      title: "Engineering Connections That Move Communities.",
      subtitle:
        "Complex bridges, airport concourses, dam replacements, and municipal water systems built with precision and zero-incident safety discipline.",
      primaryCta: { label: "Read Story", href: "our-work.html?sector=Civil" },
      secondaryCta: { label: "Civil Capabilities", href: "what-we-do.html#civil" },
      video: "https://www.pcl.com/content/dam/videos/American%20Flag%20Video%20(2).mp4",
      image: "assets/images/pcl/tempe-town-lake.jpg",
      remoteImage: "https://www.pcl.com/content/dam/pcl-projects/project-main-photos/Tempe%20Town%20Lake%20Dam%20Replacement%20(2)-min.jpg",
      fallback: "assets/images/hero-civil.jpg",
      statBadge: { value: "450+", label: "Active Heavy Civil & Transit Builds" }
    },
    {
      id: "slide-industrial",
      tabNumber: "03",
      tabLabel: "Sustainability",
      tabTitle: "Building Water & Clean Energy Resilience",
      eyebrow: "SMART CONSTRUCTION & RENEWABLE ENERGY",
      title: "Data-Driven Delivery for a Greener Future.",
      subtitle:
        "Combining modular prefabrication, 5D BIM digital twins, and renewable infrastructure to decarbonize the built environment.",
      primaryCta: { label: "Read Story", href: "what-we-do.html#innovation" },
      secondaryCta: { label: "Partner With Us", href: "contact.html" },
      video: "https://www.pcl.com/content/dam/videos/Sustainability%20Header.mp4",
      image: "assets/images/pcl/renewable-solar.jpg",
      remoteImage: "https://www.pcl.com/content/dam/pcl-projects/project-main-photos/Renewable%20Energy%20Solar%20Stock%202.jpg",
      fallback: "assets/images/sector-industrial.jpg",
      statBadge: { value: "0.42", label: "Industry-Leading Safety TRIR" }
    }
  ],

  metrics: [
    { target: 11.4, prefix: "$", suffix: "B+", decimals: 1, label: "Annual Construction Volume" },
    { target: 100, prefix: "", suffix: "%", decimals: 0, label: "Employee-Owned Enterprise" },
    { target: 1250, prefix: "", suffix: "+", decimals: 0, label: "Projects Delivered Yearly" },
    { target: 98, prefix: "", suffix: "%", decimals: 0, label: "Client Repeat Partnership Rate" }
  ],

  sectors: [
    {
      id: "buildings",
      name: "Buildings",
      headline: "Landmark Commercial, Healthcare, Aviation & Civic Spaces",
      description:
        "We partner with visionary developers, health systems, universities, and municipalities to deliver high-performing buildings—from multi-tower urban mixed-use districts to LEED Platinum hospitals and international airport terminals.",
      image: "assets/images/pcl/bch-mica-dorms.jpg",
      remoteImage: "https://www.pcl.com/content/dam/project-profiles-2025/BCH%20Mica%20Dorms%204.jpg",
      fallback: "assets/images/sector-buildings.jpg",
      stats: [
        { label: "Markets Served", value: "Aviation, Healthcare, Higher Ed, Hospitality, Commercial" },
        { label: "Delivery Methods", value: "CMAR, Design-Build, P3, Integrated Project Delivery (IPD)" }
      ],
      capabilities: [
        "Preconstruction & Target Value Design",
        "Mass Timber & Low-Carbon Structural Delivery",
        "Occupied Campus & Healthcare Phasing",
        "Virtual Design & Construction (VDC / 5D BIM)"
      ],
      featuredProjectId: "denver-concourse"
    },
    {
      id: "civil",
      name: "Civil Infrastructure",
      headline: "Resilient Bridges, Dams, Transit Corridors & Water Systems",
      description:
        "Our heavy civil teams self-perform complex foundations, long-span bridges, dam replacements, subterranean transit stations, and advanced water/wastewater treatment facilities engineered for century-long public service.",
      image: "assets/images/pcl/tempe-town-lake.jpg",
      remoteImage: "https://www.pcl.com/content/dam/pcl-projects/project-main-photos/Tempe%20Town%20Lake%20Dam%20Replacement%20(2)-min.jpg",
      fallback: "assets/images/hero-civil.jpg",
      stats: [
        { label: "Core Focus", value: "Bridges, Dams, Highways, Rail/Transit, Water & Wastewater" },
        { label: "Delivery Methods", value: "Design-Build, Progressive DB, CM/GC, P3" }
      ],
      capabilities: [
        "Accelerated Bridge Construction (ABC)",
        "Water & Wastewater Plant Modernization",
        "Complex Marine & Deep Foundation Systems",
        "Emergency Infrastructure Response & Rehab"
      ],
      featuredProjectId: "lake-tillery-bridge"
    },
    {
      id: "industrial",
      name: "Industrial & Energy",
      headline: "Clean Energy, Manufacturing & Precision Fabrication",
      description:
        "From utility-scale solar and renewable natural gas to semiconductor facilities and industrial turnarounds, our integrated engineering and modular fabrication shops drive schedule certainty in mission-critical environments.",
      image: "assets/images/pcl/renewable-solar.jpg",
      remoteImage: "https://www.pcl.com/content/dam/pcl-projects/project-main-photos/Renewable%20Energy%20Solar%20Stock%202.jpg",
      fallback: "assets/images/sector-industrial.jpg",
      stats: [
        { label: "Core Focus", value: "Renewables, Solar, Hydrogen/RNG, Advanced Manufacturing" },
        { label: "Delivery Methods", value: "EPC, Modular Offsite Fabrication, Turnaround Services" }
      ],
      capabilities: [
        "Offsite Modular Skids & Pipe Rack Fabrication",
        "Utility-Scale Solar, BESS & Grid Tie-Ins",
        "Plant Maintenance & Zero-Downtime Turnarounds",
        "Direct-Hire Craft Workforce Management"
      ],
      featuredProjectId: "calbio-rng"
    },
    {
      id: "special",
      name: "Special Projects",
      headline: "Agile, Fast-Track Solutions for Complex Active Spaces",
      description:
        "Our Special Projects Division delivers rapid-turnaround renovations, laboratory upgrades, tenant interiors, and structural retrofits from $100K to $25M—bringing Tier-1 safety and precision to tight schedules.",
      image: "assets/images/pcl/buckeye-central.jpg",
      remoteImage: "https://www.pcl.com/content/dam/special-projects/Buckeye%20Central%203%20(1)-min.jpg",
      fallback: "assets/images/project-civic.jpg",
      stats: [
        { label: "Project Scale", value: "$100K – $25M Fast-Track & Occupied Builds" },
        { label: "Response Model", value: "Dedicated Local Crews & Rapid Mobilization" }
      ],
      capabilities: [
        "Occupied Hospital & Airport Concourse Fit-Outs",
        "Cleanroom, Lab & Data Hall Modernization",
        "Historic Facade Restoration & Seismic Retrofits",
        "Multi-Site Retail & Corporate Rollouts"
      ],
      featuredProjectId: "gulf-water-plant"
    }
  ],

  projects: [
    {
      id: "denver-concourse",
      title: "Mile High International Concourse & Campus Build",
      sector: "Buildings",
      region: "West",
      location: "Denver, CO",
      value: "$680M",
      delivery: "CMAR / Design-Assist",
      completion: "2025",
      certification: "LEED Gold",
      image: "assets/images/pcl/bch-mica-dorms.jpg",
      remoteImage: "https://www.pcl.com/content/dam/project-profiles-2025/BCH%20Mica%20Dorms%204.jpg",
      fallback: "assets/images/sector-buildings.jpg",
      summary:
        "A 520,000 sq. ft. airside terminal expansion and high-performance structural build featuring long-span steel canopies, smart building automation, and uninterrupted facility operations.",
      highlights: [
        "Zero unscheduled operational closures over 38 months of active work",
        "100% digital twin clash detection eliminating 1,400+ field RFIs",
        "32% embodied carbon reduction via low-carbon concrete mixes"
      ]
    },
    {
      id: "lake-tillery-bridge",
      title: "Tempe Town Lake Dam & Civil Crossing Modernization",
      sector: "Civil",
      region: "West",
      location: "Tempe, AZ",
      value: "$415M",
      delivery: "Progressive Design-Build",
      completion: "2026",
      certification: "Envision Platinum",
      image: "assets/images/pcl/tempe-town-lake.jpg",
      remoteImage: "https://www.pcl.com/content/dam/pcl-projects/project-main-photos/Tempe%20Town%20Lake%20Dam%20Replacement%20(2)-min.jpg",
      fallback: "assets/images/hero-civil.jpg",
      summary:
        "A signature hydraulically operated crest-gate dam and multi-modal civil infrastructure crossing engineered for seismic resilience, flood control, and century-long durability.",
      highlights: [
        "Self-performed heavy marine caissons and precision steel gate installation",
        "Real-time structural strain telemetry integrated into hydraulic piers",
        "14,000 tons of recycled regional structural steel"
      ]
    },
    {
      id: "calbio-rng",
      title: "SunValley Utility-Scale Solar & Clean Energy Hub",
      sector: "Industrial",
      region: "West",
      location: "Bakersfield, CA",
      value: "$290M",
      delivery: "EPC & Modular Fabrication",
      completion: "2025",
      certification: "Net-Zero Operational Target",
      image: "assets/images/pcl/renewable-solar.jpg",
      remoteImage: "https://www.pcl.com/content/dam/pcl-projects/project-main-photos/Renewable%20Energy%20Solar%20Stock%202.jpg",
      fallback: "assets/images/sector-industrial.jpg",
      summary:
        "Turnkey engineering, procurement, and modular construction of a utility-scale solar array, battery energy storage system, and high-voltage substation.",
      highlights: [
        "68% of substation skids assembled offsite in climate-controlled shops",
        "Delivered 6 weeks ahead of commercial operation date",
        "1.8 million safe work hours with zero recordable incidents"
      ]
    },
    {
      id: "civic-courthouse",
      title: "Regional Civic Justice & Community Infrastructure",
      sector: "Buildings",
      region: "Midwest",
      location: "Minneapolis, MN",
      value: "$310M",
      delivery: "Public-Private Partnership (P3)",
      completion: "2025",
      certification: "LEED Platinum & Zero Energy Ready",
      image: "assets/images/pcl/wanipigow.jpg",
      remoteImage: "https://www.pcl.com/content/dam/project-profiles-2025/wanipigow-3.jpg",
      fallback: "assets/images/project-civic.jpg",
      summary:
        "A 257,000 sq. ft. civic campus and landscaped public plaza showcasing regional mass timber, daylight-harvesting curtain walls, and resilient civic architecture.",
      highlights: [
        "100% regionally sourced FSC-certified mass timber structural framing",
        "44% annual energy reduction compared to ASHRAE baseline",
        "30% diverse & local small-business trade participation"
      ]
    },
    {
      id: "midtown-tower",
      title: "Horseshoe Reservoir Valve & Heavy Civil Intake",
      sector: "Civil",
      region: "South",
      location: "Phoenix / Southwest",
      value: "$540M",
      delivery: "Construction Management at Risk",
      completion: "2026",
      certification: "Envision Gold",
      image: "assets/images/pcl/horseshoe-valve.jpg",
      remoteImage: "https://www.pcl.com/content/dam/pcl-projects/project-supplementary-photos/Horseshoe%20Dam%20Phase%202%20valve-min.jpg",
      fallback: "assets/images/hero-skyline.jpg",
      summary:
        "Precision fabrication, heavy valve replacement, and subterranean civil upgrades safeguarding municipal water security across rapidly growing metropolitan corridors.",
      highlights: [
        "Precision underwater & cofferdam structural rehabilitation",
        "Zero service interruption across peak regional demand windows",
        "Full digital commissioning & smart flow-monitoring integration"
      ]
    },
    {
      id: "gulf-water-plant",
      title: "Buckeye Central Special Projects & Urban Fit-Out",
      sector: "Special Projects",
      region: "South",
      location: "Orlando, FL",
      value: "$24M",
      delivery: "CMAR Fast-Track",
      completion: "2025",
      certification: "LEED Silver",
      image: "assets/images/pcl/buckeye-central.jpg",
      remoteImage: "https://www.pcl.com/content/dam/special-projects/Buckeye%20Central%203%20(1)-min.jpg",
      fallback: "assets/images/project-civic.jpg",
      summary:
        "Fast-track adaptive reuse, MEP modernization, and architectural interior transformation delivered under an aggressive occupied-facility schedule.",
      highlights: [
        "Completed in 18 weeks with zero disruption to adjacent tenants",
        "Drone & laser scan verification tracking weekly progress",
        "$1.4M returned in shared savings via early value engineering"
      ]
    }
  ],

  pillars: [
    {
      code: "01",
      title: "Safety: A Way of Life",
      subtitle: "Zero-Incident Culture",
      description:
        "Every employee-owner holds Stop Work Authority. Predictive hazard analytics, wearable site alerts, and daily pre-task planning keep our TRIR less than one-third of the national average."
    },
    {
      code: "02",
      title: "100% Employee-Owned",
      subtitle: "Personal Accountability",
      description:
        "When every superintendent, engineer, and craft leader is an owner, pride shows up in every weld, pour, and schedule commitment."
    },
    {
      code: "03",
      title: "Sustainability & ESG",
      subtitle: "Decarbonizing the Built World",
      description:
        "From mass timber structures and electric jobsite equipment to LEED Platinum and Envision certifications, we cut embodied and operational carbon across every asset."
    },
    {
      code: "04",
      title: "Community Stewardship",
      subtitle: "Building Stronger Neighborhoods",
      description:
        "We invest 2%+ of pre-tax profits and thousands of volunteer hours into STEM education, diverse trade mentorship, and local community foundations."
    }
  ],

  innovations: [
    {
      id: "bim",
      title: "5D BIM & Digital Twins",
      tag: "Virtual Construction",
      headline: "Resolve Every Clash Before Breaking Ground",
      description:
        "We unite architectural, structural, and MEP models with real-time cost and 4D schedule simulations—giving owners crystal-clear transparency from preconstruction through facility handover.",
      metrics: [
        { label: "Field RFI Reduction", value: "64%" },
        { label: "Model-to-Field Tolerance", value: "±2 mm" },
        { label: "Asset Handover Format", value: "COBie / Live Twin" }
      ]
    },
    {
      id: "iot",
      title: "Job Site Solutions IoT",
      tag: "Live Telemetry",
      headline: "Smart Sensors Protecting Schedule & Quality",
      description:
        "Embedded wireless concrete maturity sensors, automated microclimate controls, and smart crane telematics stream live jobsite health into one unified cloud dashboard.",
      metrics: [
        { label: "Concrete Cure Savings", value: "Up to 35%" },
        { label: "Connected Sensors Active", value: "18,400+" },
        { label: "Water/Freeze Alerting", value: "24/7 Automated" }
      ]
    },
    {
      id: "modular",
      title: "Modular & Offsite Prefab",
      tag: "Industrialized Construction",
      headline: "Factory Precision Meets Jobsite Speed",
      description:
        "Multi-trade MEP racks, hospital headwalls, bathroom pods, and structural steel assemblies are built concurrently in controlled shops while site foundations are poured.",
      metrics: [
        { label: "Schedule Compression", value: "20–30%" },
        { label: "Jobsite Waste Reduction", value: "52%" },
        { label: "Shop Quality Pass Rate", value: "99.4%" }
      ]
    },
    {
      id: "robotics",
      title: "Reality Capture & Robotics",
      tag: "Autonomous Verification",
      headline: "LiDAR Drones & Autonomous Layout",
      description:
        "Autonomous quadruped scanners and UAV photogrammetry compare as-built site conditions against BIM models daily, verifying structural accuracy in minutes instead of days.",
      metrics: [
        { label: "Layout Speed Gain", value: "4.5x Faster" },
        { label: "Weekly Scan Coverage", value: "100% Floorplate" },
        { label: "Rework Avoidance", value: "$18M+ / yr" }
      ]
    }
  ],

  insights: [
    {
      id: "insight-1",
      category: "Innovation",
      date: "November 2026",
      readTime: "5 min read",
      title: "How Digital Twins and Modular MEP Are Cutting Hospital Delivery Timelines by 24%",
      excerpt:
        "Inside our preconstruction playbook for accelerating complex acute-care medical centers without compromising infection control or budget certainty.",
      image: "assets/images/pcl/bch-mica-dorms.jpg",
      remoteImage: "https://www.pcl.com/content/dam/project-profiles-2025/BCH%20Mica%20Dorms%204.jpg",
      fallback: "assets/images/sector-buildings.jpg",
      body: [
        "Healthcare owners face unprecedented pressure to modernize aging facilities while keeping existing clinical wings operating at 100% capacity. Traditional stick-built schedules simply cannot absorb supply-chain volatility or congested urban sites.",
        "By locking in multi-trade MEP corridor racks inside our 5D BIM digital twin six months prior to steel topping-out, Clark Construction project teams fabricate, pressure-test, and commission critical utility assemblies in parallel off-site.",
        "On recent 400-bed hospital expansions, this industrialized approach reduced on-site trade congestion by 38%, cut punch-list defects in half, and delivered patient-ready rooms nearly six months earlier than conventional delivery."
      ]
    },
    {
      id: "insight-2",
      category: "Sustainability",
      date: "October 2026",
      readTime: "4 min read",
      title: "Mass Timber & Low-Carbon Concrete: Decarbonizing Civic Infrastructure at Scale",
      excerpt:
        "Practical procurement and structural lessons from delivering LEED Platinum courthouses and transit hubs across the United States.",
      image: "assets/images/pcl/renewable-solar.jpg",
      remoteImage: "https://www.pcl.com/content/dam/pcl-projects/project-main-photos/Renewable%20Energy%20Solar%20Stock%202.jpg",
      fallback: "assets/images/sector-industrial.jpg",
      body: [
        "Embodied carbon in structural steel and concrete now accounts for the majority of a building's upfront environmental footprint. Early collaboration between general contractors, structural engineers, and concrete ready-mix suppliers is essential.",
        "Across our U.S. district offices, standardized low-carbon concrete specifications using supplementary cementitious materials (SCMs) and Type IL cements have routinely achieved 25% to 35% global warming potential reductions without sacrificing early strength.",
        "Paired with regionally harvested FSC mass timber floorplates, public owners can meet ambitious climate mandates on standard civic budgets."
      ]
    },
    {
      id: "insight-3",
      category: "Culture & Safety",
      date: "September 2026",
      readTime: "6 min read",
      title: "Safety: A Way of Life — How Employee Ownership Powers Zero-Incident Jobsites",
      excerpt:
        "When field craftspeople, project engineers, and executives share equity in the company, accountability transforms every client relationship.",
      image: "assets/images/pcl/nisku-mod-yard.jpg",
      remoteImage: "https://www.pcl.com/content/dam/people-working/PCL%20-%20Nisku%20Mod%20Yard%20-%20June%2010,%202016-57-min.jpg",
      fallback: "assets/images/hero-skyline.jpg",
      body: [
        "Construction is fundamentally a people business. Technology, cranes, and contracts only succeed when the men and women on site are deeply invested in the outcome.",
        "At Clark Construction, Safety: A Way of Life is backed by universal Stop Work Authority and 100% employee ownership—aligning long-term career growth directly with client trust, zero-incident safety performance, and disciplined stewardship."
      ]
    }
  ],

  offices: [
    {
      city: "Bethesda, MD",
      region: "Northeast",
      role: "U.S. Corporate Headquarters & Mid-Atlantic",
      address: "7500 Old Georgetown Rd, Bethesda, MD 20814",
      phone: "(301) 272-8100",
      openRoles: 46
    },
    {
      city: "Denver, CO",
      region: "West",
      role: "Mountain States Buildings & Aviation",
      address: "2000 S. Colorado Blvd, Suite 2-500, Denver, CO 80222",
      phone: "(303) 365-6500",
      openRoles: 42
    },
    {
      city: "Los Angeles, CA",
      region: "West",
      role: "Southern California Buildings & Civil",
      address: "655 N. Central Ave, Suite 1600, Glendale, CA 91203",
      phone: "(818) 246-4848",
      openRoles: 36
    },
    {
      city: "Seattle, WA",
      region: "West",
      role: "Pacific Northwest & Mass Timber Hub",
      address: "13920 SE Eastgate Way, Suite 400, Bellevue, WA 98005",
      phone: "(425) 454-2020",
      openRoles: 29
    },
    {
      city: "Orlando, FL",
      region: "South",
      role: "Southeast Buildings & Entertainment",
      address: "6675 Westwood Blvd, Suite 200, Orlando, FL 32821",
      phone: "(407) 363-0059",
      openRoles: 31
    },
    {
      city: "Houston, TX",
      region: "South",
      role: "U.S. Industrial & Energy Transition",
      address: "1500 Rankin Rd, Suite 200, Houston, TX 77073",
      phone: "(281) 821-8000",
      openRoles: 48
    },
    {
      city: "Minneapolis, MN",
      region: "Midwest",
      role: "Upper Midwest Healthcare & Civic",
      address: "13400 15th Ave N, Plymouth, MN 55441",
      phone: "(763) 416-3000",
      openRoles: 24
    },
    {
      city: "Phoenix, AZ",
      region: "West",
      role: "Southwest Advanced Manufacturing",
      address: "1711 W. Greentree Dr, Suite 201, Tempe, AZ 85284",
      phone: "(480) 829-6333",
      openRoles: 38
    }
  ],

  historyMilestones: [
    { year: "1906", title: "Founded on Craft & Integrity", desc: "Started with general contracting roots built on hard work, precision estimating, and lasting client relationships." },
    { year: "1977", title: "100% Employee Ownership", desc: "Transitioned to broad-based employee ownership—giving every engineer, superintendent, and leader equity in every outcome." },
    { year: "2008", title: "Smart Construction & Virtual Design", desc: "Launched enterprise 5D BIM, laser scanning, and offsite modular fabrication centers across North America." },
    { year: "2026", title: "Net-Zero & Next-Gen Infrastructure", desc: "Delivering $11.4B+ annually across LEED Platinum campuses, clean energy microgrids, and resilient civil crossings." }
  ],

  deliveryMethods: [
    { code: "CMAR", name: "Construction Management at Risk", desc: "Early preconstruction cost certainty, transparent open-book GMP, and collaborative trade buyout." },
    { code: "DB", name: "Design-Build & Progressive DB", desc: "Single point of contractual accountability uniting architecture, engineering, and field execution." },
    { code: "P3", name: "Public-Private Partnerships (P3)", desc: "Long-term civic financing, design, construction, and lifecycle operations for courthouses, transit, and campuses." },
    { code: "EPC", name: "Engineering, Procurement & Construction", desc: "Turnkey industrial and clean-energy delivery integrated with offsite modular fabrication." }
  ],

  careerPathways: [
    {
      tag: "PROFESSIONALS",
      title: "Project Management, Engineering & VDC",
      desc: "Lead landmark commercial, healthcare, civil, and industrial builds with full equity ownership and executive mentorship.",
      perks: ["Employee Stock Ownership Program", "Comprehensive Health & 401(k) Match", "Leadership & PE Licensure Support"]
    },
    {
      tag: "SKILLED TRADES",
      title: "Direct-Hire Craft & Field Supervision",
      desc: "Join union and direct-hire crews protected by Stop Work Authority, industry-leading safety gear, and year-round project pipelines.",
      perks: ["Zero-Incident Safety Culture", "Paid Apprenticeship & Crane Training", "Clear Superintendent Advancement Track"]
    },
    {
      tag: "STUDENTS & VETERANS",
      title: "Internships, Co-Ops & SkillBridge",
      desc: "Hands-on field engineering rotations on active jobsites paired with dedicated military-to-construction career transitions.",
      perks: ["Paid Summer & Co-Op Rotations", "Housing & Relocation Stipends", "92% Full-Time Conversion Rate"]
    }
  ]
};
