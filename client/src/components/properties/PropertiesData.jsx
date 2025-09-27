const properties = [
  // 1. 4BHK Luxury Apartment (Buy/Featured)
  {
    id: 1,
    title: "The Grandeur - 4BHK Apartment",
    location: "Koregaon Park, Pune",
    images: [
      "https://cf.bstatic.com/xdata/images/hotel/max1024x768/573877290.jpg?k=62b9c71914baf5bf14757f768f4d4db01c5ab48e98a90d4bb5ef641bc2a6ca5d&o=&hp=1",
      "https://cf.bstatic.com/xdata/images/hotel/max1024x768/573877246.jpg?k=bbf04a6845ee907b4181a933c54ab50af9e84203ed64d001864a0dd6fcb72be1&o=&hp=1",
      "https://images.unsplash.com/photo-1556912176-ed1678f14227?w=800&auto=format&fit=crop",
    ],
    overview: {
      description:
        "An opulent 4BHK residence in Pune's most exclusive locality. Features smart home technology, private elevator access, and a terrace garden.",
    },
    details: {
      type: "Apartment",
      floor: "7 of 12",
      furnishing: "Semi-Furnished",
      facing: "East",
      overlooking: "Garden, City Skyline",
      superArea: "3800 sq.ft",
      carpetArea: "3200 sq.ft",
      status: "Ready to Move",
      possession: "Immediate",
      transactionType: "Resale",
      bhk: 4,
      baths: 4.5,
      size: "3800 sq.ft",
      loanAmount: 25000000,
      interestRate: 8.7,
      loanTenure: 15,
      monthlyEMI: 247650, // Calculated value (approx)
      totalInterestPayable: 19577000, // Calculated value (approx)
    },
    agent: {
      name: "Ravi Kumar",
      email: "ravi.k@spaceswala.com",
      phone: "9876543210",
      rating: 4.5,
      reviews: 22,
      specialTag: "Certified Agent",
    },
    price: "₹3.5 Cr",
    purpose: "Buy",
    tags: ["Featured", "For Sale"],
  },

  // 2. 3BHK Apartment (Buy - Matches Screenshot Styling)
  {
    id: 9, // Using 9 for continuity with the previous example
    title: "Sea View Luxury 3BHK",
    location: "Bandra West, Mumbai",
    images: [
      "https://i.imgur.com/W2dJb63.png", // Main exterior (Card view)
      "https://i.imgur.com/K72G27C.png", // Interior image 1
      "https://i.imgur.com/vHqJ92C.png", // Interior image 2
    ],
    overview: {
      description:
        "An exquisite 3BHK luxury apartment offering unparalleled city and sea views. Located on Carter Road, it provides high-end finishes and world-class amenities.",
    },
    details: {
      type: "Apartment",
      floor: "15 of 20",
      furnishing: "Semi-Furnished",
      facing: "West",
      overlooking: "Sea View, Bandra Worli Sealink",
      superArea: "2800 sq.ft",
      carpetArea: "2200 sq.ft",
      status: "Ready to Move",
      possession: "Immediate",
      transactionType: "Resale",
      bhk: 3,
      baths: 3,
      size: "2800 sq.ft",
      loanAmount: 95000000,
      interestRate: 8.5,
      loanTenure: 20,
      monthlyEMI: 827284,
      totalInterestPayable: 103548175,
    },
    agent: {
      name: "Amit Kapoor",
      email: "amit@spaceswala.com",
      phone: "9876543210",
      rating: 4.9,
      reviews: 42,
      specialTag: "spaceswala.com Agent",
    },
    price: "₹9,50,00,000",
    purpose: "Buy",
    tags: ["Featured", "For Sale"],
  },

  // 3. Residential Plot (Buy)
  {
    id: 2,
    title: "Prime Corner Plot",
    location: "Hinjewadi Phase 3, Pune",
    images: [
      "https://images.unsplash.com/photo-1572120360610-d971b9d7767c?auto=format&fit=crop&w=1200&q=80",
    ],
    overview: {
      description:
        "A premium, corner-facing residential plot in the rapidly developing area of Hinjewadi Phase 3. Ready for construction with all clearances.",
    },
    details: {
      type: "Plot (Residential)",
      floor: "N/A",
      furnishing: "N/A",
      facing: "North-East",
      overlooking: "Park, Main Road",
      superArea: "2500 sq.ft",
      carpetArea: "2500 sq.ft (Built-up area possible)",
      status: "New Property",
      possession: "Immediate",
      transactionType: "New Booking",
      bhk: null,
      baths: null,
      size: "2500 sq.ft",
      // Plot/Land typically doesn't use the same calculator
      loanAmount: null, 
    },
    agent: {
      name: "Sunita Deshmukh",
      email: "sunita@spaceswala.com",
      phone: "9876501234",
      rating: 4.7,
      reviews: 30,
      specialTag: "Certified Agent",
    },
    price: "₹75 Lakh",
    purpose: "Buy",
    tags: ["New"],
  },

  // 4. PG Accommodation (Rent/Featured)
  {
    id: 3,
    title: "The Urban Nest - Luxury PG",
    location: "Viman Nagar, Pune",
    images: [
      "https://content.jdmagicbox.com/v2/comp/pune/r2/020pxx20.xx20.250129153024.t5r2/catalogue/go17wb63qzc7ftr-ccpjp5wb1e.jpg",
      "https://content.jdmagicbox.com/v2/comp/pune/r2/020pxx20.xx20.250129153024.t5r2/catalogue/go17wb63qzc7ftr-ccpjp5wb1e.jpg"
    ],
    overview: {
      description:
        "High-end PG accommodation for students and professionals. Includes food, laundry, fast WiFi, and private/shared room options.",
    },
    details: {
      type: "PG / Co-living",
      floor: "2 of 4",
      furnishing: "Fully Furnished",
      facing: "West",
      overlooking: "Street",
      superArea: "150 sq.ft (Per bed/room)",
      carpetArea: "150 sq.ft",
      status: "Available",
      possession: "Immediate",
      transactionType: "Rent (Monthly)",
      bhk: 1, // Represents one bed/room space
      baths: 1, // Shared/Attached
      size: "Shared Room",
      loanAmount: null,
    },
    agent: {
      name: "Rahul Mehta",
      email: "rahul@spaceswala.com",
      phone: "9876512345",
      rating: 4.6,
      reviews: 18,
      specialTag: "PG Specialist",
    },
    price: "₹12,000 /month",
    purpose: "Rent",
    tags: ["Featured", "For Rent"],
  },

  // 5. 2BHK Apartment (Rent)
  {
    id: 10,
    title: "Modern 2BHK for Rent",
    location: "Whitefield, Bengaluru",
    images: [
      "https://website-data-pluckwalk.s3-ap-south-1.amazonaws.com/test/9ufezN4BkyR5cTy4bmo3EP.jpeg",
      "https://website-data-pluckwalk.s3-ap-south-1.amazonaws.com/test/9ufezN4BkyR5cTy4bmo3EP.jpeg",
      "https://website-data-pluckwalk.s3-ap-south-1.amazonaws.com/test/9ufezN4BkyR5cTy4bmo3EP.jpeg",
    ],
    overview: {
      description:
        "A spacious and modern 2BHK apartment in a gated community in Whitefield. Excellent amenities, ideal for families or working professionals.",
    },
    details: {
      type: "Apartment",
      floor: "5 of 8",
      furnishing: "Semi-Furnished",
      facing: "North",
      overlooking: "Pool, Garden",
      superArea: "1250 sq.ft",
      carpetArea: "1050 sq.ft",
      status: "Available",
      possession: "From Dec 2024",
      transactionType: "Rent (Yearly Lease)",
      bhk: 2,
      baths: 2,
      size: "1250 sq.ft",
      loanAmount: null,
    },
    agent: {
      name: "Neha Sharma",
      email: "neha@spaceswala.com",
      phone: "9876523456",
      rating: 4.8,
      reviews: 25,
      specialTag: "Certified Agent",
    },
    price: "₹35,000 /month",
    purpose: "Rent",
    tags: ["New", "For Rent"],
  },

  // 6. 3BHK Rowhouse (Buy)
  {
    id: 5,
    title: "Premium 3BHK Rowhouse",
    location: "Sholinganallur, Chennai",
    images: [
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1200&q=80",
    ],
    overview: {
      description:
        "A stylish 3BHK independent rowhouse with a private terrace and two dedicated parking spaces. Located near IT corridors.",
    },
    details: {
      type: "Rowhouse / Villa",
      floor: "G+1",
      furnishing: "Semi-Furnished",
      facing: "South",
      overlooking: "Street",
      superArea: "1900 sq.ft",
      carpetArea: "1750 sq.ft",
      status: "Ready to Move",
      possession: "Immediate",
      transactionType: "Resale",
      bhk: 3,
      baths: 2,
      size: "1900 sq.ft",
      loanAmount: 12000000,
      interestRate: 8.9,
      loanTenure: 25,
      monthlyEMI: 100418,
      totalInterestPayable: 18125435,
    },
    agent: {
      name: "Suresh Menon",
      email: "suresh@spaceswala.com",
      phone: "9876534567",
      rating: 4.5,
      reviews: 20,
      specialTag: "Certified Agent",
    },
    price: "₹1.8 Cr",
    purpose: "Buy",
    tags: ["Discount"],
  },

  // 7. PG Accommodation (Rent - Budget-friendly)
  {
    id: 8,
    title: "Budget PG for Professionals",
    location: "Andheri East, Mumbai",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    ],
    overview: {
      description:
        "A budget-friendly PG near the Andheri metro station. Suitable for working professionals. Shared rooms with basic amenities.",
    },
    details: {
      type: "PG / Co-living",
      floor: "3 of 6",
      furnishing: "Fully Furnished (Basic)",
      facing: "East",
      overlooking: "City",
      superArea: "200 sq.ft (Per bed)",
      carpetArea: "200 sq.ft",
      status: "Available",
      possession: "Immediate",
      transactionType: "Rent (Monthly)",
      bhk: 1, // Represents one bed/room space
      baths: 1, // Shared/Common
      size: "Triple Sharing",
      loanAmount: null,
    },
    agent: {
      name: "Anjali Nair",
      email: "anjali@spaceswala.com",
      phone: "9876567890",
      rating: 4.8,
      reviews: 22,
      specialTag: "PG Manager",
    },
    price: "₹8,500 /month",
    purpose: "Rent",
    tags: ["Discount", "For Rent"],
  },

  // 8. 2BHK Apartment (Buy - Mid-range)
  {
    id: 7,
    title: "Spacious 2BHK Near Tech Park",
    location: "Gachibowli, Hyderabad",
    images: [
      "https://images.unsplash.com/photo-1599423300746-b62533397364?auto=format&fit=crop&w=1200&q=80",
    ],
    overview: {
      description:
        "A spacious, well-maintained 2BHK apartment ideal for families working in the nearby IT hubs. Excellent community and security.",
    },
    details: {
      type: "Apartment",
      floor: "4 of 10",
      furnishing: "Unfurnished",
      facing: "North",
      overlooking: "Park",
      superArea: "1400 sq.ft",
      carpetArea: "1150 sq.ft",
      status: "Ready to Move",
      possession: "Immediate",
      transactionType: "Resale",
      bhk: 2,
      baths: 2,
      size: "1400 sq.ft",
      loanAmount: 8500000,
      interestRate: 8.8,
      loanTenure: 20,
      monthlyEMI: 74640,
      totalInterestPayable: 9387490,
    },
    agent: {
      name: "Vikas Patil",
      email: "vikas@spaceswala.com",
      phone: "9876556789",
      rating: 4.7,
      reviews: 28,
      specialTag: "Certified Agent",
    },
    price: "₹85 Lakh",
    purpose: "Buy",
    tags: ["Featured", "For Sale"],
  },
];

export default properties;