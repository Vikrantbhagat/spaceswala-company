const housekeepingData = [
  {
    id: 1,
    title: "Regular Home Cleaning",
    image: "https://i.pinimg.com/736x/b0/8b/18/b08b180a3803956fd8fdc900c858a76d.jpg",
    description:
      "Keep your home fresh and tidy with our daily or weekly cleaning service. Includes dusting, sweeping, mopping, and bathroom/kitchen cleaning.",
    price: 899,
    duration: "2-3 hours",
    type: "Basic",
    features: [
      "Dusting and vacuuming",
      "Mopping and sweeping floors",
      "Bathroom and kitchen cleaning",
      "Changing bed linens",
    ],
    scopeOfWork: [
      { title: "Dusting", details: "All furniture, decor, and fixtures are thoroughly dusted." },
      { title: "Sweeping & Mopping", details: "Entire floor area swept and mopped with disinfectants." },
      { title: "Bathroom Cleaning", details: "Toilets, sinks, and tiles cleaned and sanitized." },
      { title: "Kitchen Cleaning", details: "Countertops, shelves, and exterior of appliances wiped clean." },
    ],
    benefits: [
      "Maintains hygiene and freshness daily",
      "Reduces allergens and bacteria",
      "Improves indoor air quality",
      "Saves time and effort",
    ],
    howItWorks: [
      "Book your slot online or via call.",
      "Team arrives on time with cleaning equipment.",
      "Full cleaning as per your checklist.",
      "Final inspection and feedback collection.",
    ],
  },
  {
    id: 2,
    title: "Floor Cleaning",
    image: "https://i.pinimg.com/736x/01/9a/c6/019ac62856a312b75c2697a723db116c.jpg",
    description:
      "A complete deep cleaning of your floors using scrubbing and polishing machines to make them spotless and shiny.",
    price: 2499,
    duration: "5-6 hours",
    type: "Premium",
    features: [
      "Deep scrubbing and mopping",
      "Polishing for marble/tile floors",
      "Stain and dirt removal",
      "Disinfectant treatment",
    ],
    scopeOfWork: [
      { title: "Dry Vacuuming", details: "Loose dust and debris removed from all surfaces." },
      { title: "Scrubbing", details: "High-speed machines used for deep stain removal." },
      { title: "Polishing", details: "Floor finish restored using marble/tile polishers." },
      { title: "Disinfection", details: "Sanitizing agents applied for bacteria removal." },
    ],
    benefits: [
      "Restores natural floor shine",
      "Removes tough stains and grime",
      "Eliminates germs and odor",
      "Prolongs floor life",
    ],
    howItWorks: [
      "Inspect floor type and stains.",
      "Apply cleaning agent and scrub thoroughly.",
      "Polish and disinfect as per surface type.",
      "Final rinse and dry.",
    ],
  },
  {
    id: 3,
    title: "Office Cleaning",
    image: "https://i.pinimg.com/736x/46/50/c7/4650c795e4c0e73b8c72f7c154a448b8.jpg",
    description:
      "Professional cleaning for corporate spaces ensuring a spotless and germ-free environment.",
    price: 3999,
    duration: "4-5 hours",
    type: "Commercial",
    features: [
      "Workstation and desk cleaning",
      "Restroom and pantry sanitization",
      "Glass and surface polishing",
      "Garbage segregation and disposal",
    ],
    scopeOfWork: [
      { title: "Desk & Workstation Cleaning", details: "Sanitization of desks, chairs, and electronics." },
      { title: "Pantry Cleaning", details: "Wipe counters, mop floors, and clean appliances." },
      { title: "Washroom Sanitization", details: "Thorough cleaning with anti-bacterial agents." },
      { title: "Waste Management", details: "Segregation and proper disposal of garbage." },
    ],
    benefits: [
      "Enhances employee productivity",
      "Promotes hygiene and well-being",
      "Positive impression on clients",
      "Custom schedules available",
    ],
    howItWorks: [
      "Book convenient slot (during off-hours if needed).",
      "Cleaning team performs scheduled service.",
      "Complete sanitization of work zones.",
      "Final check with admin or client representative.",
    ],
  },
  {
    id: 4,
    title: "Sofa & Chair Shampooing",
    image: "https://i.pinimg.com/736x/c1/a0/aa/c1a0aab5761dcf39ea18f29e7436acf6.jpg",
    description:
      "Restore your sofa and chairs with deep shampooing, vacuuming, and steaming to remove stains and germs.",
    price: 1499,
    duration: "2-4 hours",
    type: "Add-on",
    features: [
      "Vacuum and steam cleaning",
      "Fabric-safe shampoo treatment",
      "Stain and odor removal",
      "Quick drying process",
    ],
    scopeOfWork: [
      { title: "Dry Vacuuming", details: "Eliminates dust and dirt from sofa and chair surfaces." },
      { title: "Shampooing & Scrubbing", details: "Removes stains and spots with safe chemicals." },
      { title: "Foam Extraction", details: "High-pressure vacuum removes residue and moisture." },
      { title: "Steaming", details: "Kills germs and allergens with high temperature steam." },
    ],
    benefits: [
      "Removes odor and bacteria",
      "Renews upholstery look",
      "Prolongs furniture lifespan",
      "Improves hygiene indoors",
    ],
    howItWorks: [
      "Inspect furniture type and fabric.",
      "Perform vacuuming and pre-treatment.",
      "Shampoo and scrub the upholstery.",
      "Steam clean and let dry for 3-4 hours.",
    ],
  },
  {
    id: 5,
    title: "Carpet Cleaning",
    image: "https://i.pinimg.com/1200x/7d/d1/fa/7dd1faa7c6c84f07e8655536591a4c55.jpg",
    description:
      "Deep clean your carpets with shampooing and steam extraction for a fresh, hygienic environment.",
    price: 1299,
    duration: "2-3 hours",
    type: "Add-on",
    features: [
      "Deep vacuuming",
      "Stain and odor removal",
      "Steam sanitization",
      "Quick drying process",
    ],
    scopeOfWork: [
      { title: "Inspection", details: "Identify stains and assess carpet material." },
      { title: "Vacuuming", details: "Remove dust and dirt with high-suction vacuum." },
      { title: "Shampooing", details: "Apply safe shampoo and scrub to remove stains." },
      { title: "Drying", details: "Air-dried or blower dried within 2-3 hours." },
    ],
    benefits: [
      "Restores carpet softness",
      "Removes allergens and bacteria",
      "Enhances room appearance",
      "Increases carpet lifespan",
    ],
    howItWorks: [
      "Inspect and pre-treat stains.",
      "Deep clean using vacuum and shampoo.",
      "Steam sanitize and dry.",
      "Final quality check.",
    ],
  },
  {
    id: 6,
    title: "Bathroom Deep Cleaning",
    image: "https://i.pinimg.com/1200x/31/85/28/31852852fff489dc3ca439c0bf9fe5ef.jpg",
    description:
      "Deep cleaning for bathrooms including stain removal, odor control, and complete sanitization.",
    price: 999,
    duration: "1-2 hours",
    type: "Essential",
    features: [
      "Tile scrubbing and polishing",
      "Toilet and sink sanitization",
      "Hard water stain removal",
      "Odor control treatment",
    ],
    scopeOfWork: [
      { title: "Dust & Cobweb Removal", details: "Ceilings and vents cleaned thoroughly." },
      { title: "Tile & Grout Scrubbing", details: "Removes stains, soap scum, and fungus buildup." },
      { title: "Toilet & Sink Cleaning", details: "Sanitized using disinfectant chemicals." },
      { title: "Polishing & Finishing", details: "Mirrors, taps, and fittings polished to shine." },
    ],
    benefits: [
      "Removes stains and odor",
      "Kills 99.9% bacteria",
      "Restores shine and freshness",
      "Improves hygiene and look",
    ],
    howItWorks: [
      "Inspect and identify problem areas.",
      "Apply cleaners and scrub all surfaces.",
      "Rinse, disinfect, and polish.",
      "Perform final hygiene check.",
    ],
  },
];



export default housekeepingData;
