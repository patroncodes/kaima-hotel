export const navItems = [
  {
    name: "Home",
    link: "/",
  },
  {
    name: "Facilities",
    link: "/facilities",
  },
  {
    name: "About Us",
    link: "/about",
  },
  {
    name: "Rooms & Suites",
    link: "/rooms",
  },
  {
    name: "Gallery",
    link: "/gallery",
  },
  {
    name: "Contact",
    link: "/contact",
  },
  {
    name: "Make a Reservation",
    link: "/reservation",
  },
];

export const facilities = [
  {
    id: "swimming-pool",
    title: "Swimming Pool",
    description:
      "Our luxurious swimming pool offers a refreshing escape with stunning views of the surrounding landscape.",
    image: "/about-elegant-dining-room.jpg",
    features: [
      "Olympic-sized pool",
      "Heated water",
      "Poolside service",
      "Comfortable loungers",
      "Towel service",
    ],
  },
  {
    id: "spa-wellness",
    title: "Spa & Wellness Center",
    description:
      "Indulge in a range of rejuvenating treatments and therapies at our state-of-the-art spa and wellness center.",
    image: "/about-restaurant-interior-modern-sculptural-design.jpg",
    features: [
      "Massage therapy",
      "Facial treatments",
      "Steam room",
      "Sauna",
      "Yoga classes",
    ],
  },
  {
    id: "fitness-center",
    title: "Fitness Center",
    description:
      "Stay fit during your stay with our fully-equipped fitness center featuring modern exercise equipment.",
    image: "/elegant-restaurant-interior-detail-brass-door-hand.jpg",
    features: [
      "Cardio equipment",
      "Weight training",
      "Personal trainers",
      "Yoga studio",
      "24/7 access",
    ],
  },
  {
    id: "restaurant",
    title: "Fine Dining Restaurant",
    description:
      "Experience exquisite cuisine prepared by our award-winning chefs in an elegant and sophisticated atmosphere.",
    image: "/elegant-restaurant-entrance-with-dark-door-and-min.jpg",
    features: [
      "Gourmet menu",
      "Wine selection",
      "Private dining",
      "Outdoor seating",
      "Breakfast buffet",
    ],
  },
];

export const galleryImages = [
  {
    id: "hotel-exterior",
    title: "Hotel Exterior",
    images: [
      {
        src: "/about-elegant-dining-room.jpg",
        alt: "Hotel Front View",
      },
      {
        src: "/about-restaurant-interior-modern-sculptural-design.jpg",
        alt: "Hotel Entrance",
      },
      {
        src: "/elegant-restaurant-interior-detail-brass-door-hand.jpg",
        alt: "Hotel Garden",
      },
    ],
  },
  {
    id: "rooms-suites",
    title: "Rooms & Suites",
    images: [
      {
        src: "/elegant-restaurant-entrance-with-dark-door-and-min.jpg",
        alt: "Deluxe Room",
      },
      {
        src: "/about-elegant-dining-room.jpg",
        alt: "Executive Suite",
      },
      {
        src: "/about-restaurant-interior-modern-sculptural-design.jpg",
        alt: "Presidential Suite",
      },
    ],
  },
  {
    id: "dining",
    title: "Dining",
    images: [
      {
        src: "/elegant-restaurant-interior-detail-brass-door-hand.jpg",
        alt: "Main Restaurant",
      },
      {
        src: "/elegant-restaurant-entrance-with-dark-door-and-min.jpg",
        alt: "Private Dining",
      },
      {
        src: "/about-elegant-dining-room.jpg",
        alt: "Bar Lounge",
      },
    ],
  },
  {
    id: "amenities",
    title: "Amenities",
    images: [
      {
        src: "/about-restaurant-interior-modern-sculptural-design.jpg",
        alt: "Swimming Pool",
      },
      {
        src: "/elegant-restaurant-interior-detail-brass-door-hand.jpg",
        alt: "Spa",
      },
      {
        src: "/elegant-restaurant-entrance-with-dark-door-and-min.jpg",
        alt: "Fitness Center",
      },
    ],
  },
];

export const reviews = [
  {
    author: "Josiah Dassi",
    review:
      "It’s really a 7-star hotel. Their rooms are beautiful and very comfortable — truly a home away from home.",
    stars: 3.5,
  },
  {
    author: "Kelechi Ali",
    review: "Good customer service and a beautiful environment for relaxing.",
    stars: 4,
  },
  {
    author: "Annie Best",
    review:
      "It was an awesome experience. I enjoyed the comedy show and the lively atmosphere during the event.",
    stars: 4,
  },
  {
    author: "Njideka Francis",
    review: "Good place to be.",
    stars: 4,
  },
  {
    author: "Joy Everest",
    review:
      "The security is good and the space is large enough to host events comfortably.",
    stars: 4,
  },
];

export const rooms = [
  {
    id: "deluxe-room",
    title: "Deluxe Room",
    description:
      "Featuring a king-sized bed, elegant furnishings, and a spacious bathroom with premium amenities.",
    fullDescription:
      "Our deluxe rooms offer a perfect blend of comfort and style. Each room features a king-sized bed, elegant furnishings, and a spacious bathroom with premium amenities. Enjoy city views and modern conveniences including high-speed Wi-Fi and a smart TV. The rooms are designed with a modern aesthetic, featuring warm tones and luxurious textiles that create a welcoming atmosphere for relaxation.",
    price: 150,
    size: 35,
    capacity: "2 Adults",
    bed: "King Size",
    catch:
      "Where the tranquility of the garden meets the finesse of the restaurant",
    services: [
      "Free WiFi",
      "Room Service",
      "Air Conditioning",
      "Flat-screen TV",
      "Mini Bar",
    ],
    image: "/about-elegant-dining-room.jpg",
    gallery: [
      "/about-elegant-dining-room.jpg",
      "/about-restaurant-interior-modern-sculptural-design.jpg",
      "/elegant-restaurant-interior-detail-brass-door-hand.jpg",
    ],
  },
  {
    id: "executive-suite",
    title: "Executive Suite",
    description:
      "Experience luxury in our executive suites, designed for both business and leisure travelers.",
    fullDescription:
      "Experience luxury in our executive suites, designed for both business and leisure travelers. These spacious suites include a separate living area, work desk, king-sized bed, and a luxurious bathroom with a soaking tub and walk-in shower. The suites offer panoramic views of the city and are equipped with all the modern amenities needed for a comfortable stay.",
    price: 250,
    size: 55,
    capacity: "2 Adults",
    bed: "King Size",
    services: [
      "Free WiFi",
      "Room Service",
      "Air Conditioning",
      "Flat-screen TV",
      "Mini Bar",
      "Separate Living Area",
      "Work Desk",
    ],
    image: "/about-restaurant-interior-modern-sculptural-design.jpg",
    gallery: [
      "/about-restaurant-interior-modern-sculptural-design.jpg",
      "/elegant-restaurant-interior-detail-brass-door-hand.jpg",
      "/about-elegant-dining-room.jpg",
    ],
  },
  {
    id: "presidential-suite",
    title: "Presidential Suite",
    description: "Our presidential suite offers unparalleled luxury and space.",
    fullDescription:
      "Our presidential suite offers unparalleled luxury and space. Featuring a master bedroom, separate living and dining areas, a fully equipped kitchen, and a private balcony with panoramic views. Perfect for extended stays or special occasions. The suite is elegantly furnished with high-end furniture and artwork, creating an atmosphere of sophistication and comfort.",
    price: 450,
    size: 90,
    capacity: "4 Adults",
    bed: "King Size + Sofa Bed",
    services: [
      "Free WiFi",
      "Room Service",
      "Air Conditioning",
      "Flat-screen TV",
      "Mini Bar",
      "Separate Living Area",
      "Dining Area",
      "Kitchen",
      "Private Balcony",
    ],
    image: "/elegant-restaurant-interior-detail-brass-door-hand.jpg",
    gallery: [
      "/elegant-restaurant-interior-detail-brass-door-hand.jpg",
      "/about-elegant-dining-room.jpg",
      "/about-restaurant-interior-modern-sculptural-design.jpg",
    ],
  },
  {
    id: "family-room",
    title: "Family Room",
    description:
      "Ideal for families, these rooms offer two queen-sized beds, a spacious seating area, and all the amenities needed for a comfortable stay.",
    fullDescription:
      "Ideal for families, these rooms offer two queen-sized beds, a spacious seating area, and all the amenities needed for a comfortable stay. Additional features include a mini-fridge, microwave, and child-friendly facilities. The rooms are designed to provide comfort and convenience for families, with enough space for everyone to relax and enjoy their stay.",
    price: 200,
    size: 45,
    capacity: "4 Adults",
    bed: "2 Queen Size",
    services: [
      "Free WiFi",
      "Room Service",
      "Air Conditioning",
      "Flat-screen TV",
      "Mini Bar",
      "Microwave",
      "Mini Fridge",
    ],
    image: "/elegant-restaurant-entrance-with-dark-door-and-min.jpg",
    gallery: [
      "/elegant-restaurant-entrance-with-dark-door-and-min.jpg",
      "/about-elegant-dining-room.jpg",
      "/about-restaurant-interior-modern-sculptural-design.jpg",
    ],
  },
];
