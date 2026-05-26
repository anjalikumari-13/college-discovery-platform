import { loadEnvFile } from "node:process";
import { PrismaNeon } from "@prisma/adapter-neon";
import { PrismaClient } from "@prisma/client";
import { neonConfig } from "@neondatabase/serverless";
import ws from "ws";

loadEnvFile(".env");

neonConfig.webSocketConstructor = ws;

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not configured.");
}

const prisma = new PrismaClient({ adapter: new PrismaNeon({ connectionString }) });

const colleges = [
  {
    name: "Indian Institute of Technology Bombay",
    slug: "iit-bombay",
    location: "Mumbai, Maharashtra",
    fees: 850000,
    rating: 4.9,
    placements: "Average package around 23 LPA with strong technology placements.",
    description:
      "IIT Bombay is one of India's leading engineering institutes, known for research, entrepreneurship, and excellent placement outcomes.",
    imageUrl:
      "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Indian Institute of Technology Delhi",
    slug: "iit-delhi",
    location: "New Delhi, Delhi",
    fees: 820000,
    rating: 4.8,
    placements: "Average package around 22 LPA with top recruiters across sectors.",
    description:
      "IIT Delhi offers strong engineering, design, and management programs supported by a large industry network.",
    imageUrl:
      "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Indian Institute of Science",
    slug: "iisc-bangalore",
    location: "Bengaluru, Karnataka",
    fees: 450000,
    rating: 4.9,
    placements: "Research and core engineering roles with competitive packages.",
    description:
      "IISc Bengaluru is a premier research university with deep strengths in science, engineering, and postgraduate education.",
    imageUrl:
      "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "BITS Pilani",
    slug: "bits-pilani",
    location: "Pilani, Rajasthan",
    fees: 2100000,
    rating: 4.7,
    placements: "Average package around 18 LPA with high startup participation.",
    description:
      "BITS Pilani is a private institute known for academic flexibility, strong alumni outcomes, and industry-focused programs.",
    imageUrl:
      "https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "National Institute of Technology Trichy",
    slug: "nit-trichy",
    location: "Tiruchirappalli, Tamil Nadu",
    fees: 720000,
    rating: 4.6,
    placements: "Average package around 14 LPA with strong engineering hiring.",
    description:
      "NIT Trichy is among India's top NITs, offering respected engineering programs and consistent placement performance.",
    imageUrl:
      "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Vellore Institute of Technology",
    slug: "vit-vellore",
    location: "Vellore, Tamil Nadu",
    fees: 780000,
    rating: 4.2,
    placements: "Large placement drives with average packages near 8 LPA.",
    description:
      "VIT Vellore is a large private university with broad engineering offerings and extensive campus recruiting.",
    imageUrl:
      "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Manipal Institute of Technology",
    slug: "mit-manipal",
    location: "Manipal, Karnataka",
    fees: 1700000,
    rating: 4.3,
    placements: "Average package around 9 LPA with strong product company visits.",
    description:
      "MIT Manipal offers a well-rounded campus experience with established engineering programs and active student communities.",
    imageUrl:
      "https://images.unsplash.com/photo-1591123120675-6f7f1aae0e5b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Delhi Technological University",
    slug: "dtu-delhi",
    location: "New Delhi, Delhi",
    fees: 760000,
    rating: 4.5,
    placements: "Average package around 15 LPA with strong software roles.",
    description:
      "DTU is a public technical university with a long engineering legacy and strong Delhi NCR industry access.",
    imageUrl:
      "https://images.unsplash.com/photo-1606761568499-6d2451b23c66?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Jadavpur University",
    slug: "jadavpur-university",
    location: "Kolkata, West Bengal",
    fees: 50000,
    rating: 4.6,
    placements: "Excellent ROI with strong core and software placements.",
    description:
      "Jadavpur University is known for affordable education, academic reputation, and strong engineering outcomes.",
    imageUrl:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "College of Engineering Pune",
    slug: "coep-pune",
    location: "Pune, Maharashtra",
    fees: 360000,
    rating: 4.4,
    placements: "Average package around 10 LPA with solid regional hiring.",
    description:
      "COEP Technological University has a strong legacy, respected engineering departments, and good placement support.",
    imageUrl:
      "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "PSG College of Technology",
    slug: "psg-tech",
    location: "Coimbatore, Tamil Nadu",
    fees: 420000,
    rating: 4.3,
    placements: "Average package around 8 LPA with manufacturing and IT recruiters.",
    description:
      "PSG Tech is a respected engineering college in Tamil Nadu with strong industry links and practical programs.",
    imageUrl:
      "https://images.unsplash.com/photo-1532649538693-f3a2ec1bf8bd?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "SRM Institute of Science and Technology",
    slug: "srm-ist",
    location: "Chennai, Tamil Nadu",
    fees: 1200000,
    rating: 4.0,
    placements: "High-volume placements with average packages near 7 LPA.",
    description:
      "SRM IST is a private university offering broad engineering programs and large-scale placement opportunities.",
    imageUrl:
      "https://images.unsplash.com/photo-1564981797816-1043664bf78d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Amrita Vishwa Vidyapeetham",
    slug: "amrita-vishwa-vidyapeetham",
    location: "Coimbatore, Tamil Nadu",
    fees: 950000,
    rating: 4.2,
    placements: "Average package around 8 LPA with strong CSE hiring.",
    description:
      "Amrita is a multi-campus private university known for engineering, research, and disciplined academic programs.",
    imageUrl:
      "https://images.unsplash.com/photo-1627556704290-2b1f5853ff78?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Thapar Institute of Engineering and Technology",
    slug: "thapar-institute",
    location: "Patiala, Punjab",
    fees: 1550000,
    rating: 4.2,
    placements: "Average package around 11 LPA with good product hiring.",
    description:
      "Thapar Institute is a private engineering university with strong academics, infrastructure, and placement records.",
    imageUrl:
      "https://images.unsplash.com/photo-1568792923760-d70635a89fdc?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "RV College of Engineering",
    slug: "rvce-bangalore",
    location: "Bengaluru, Karnataka",
    fees: 900000,
    rating: 4.4,
    placements: "Average package around 10 LPA with excellent Bengaluru access.",
    description:
      "RVCE is one of Karnataka's top private engineering colleges with strong industry proximity and placements.",
    imageUrl:
      "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Shiv Nadar University",
    slug: "shiv-nadar-university",
    location: "Greater Noida, Uttar Pradesh",
    fees: 1600000,
    rating: 4.1,
    placements: "Average package around 9 LPA with growing industry connect.",
    description:
      "Shiv Nadar University offers interdisciplinary undergraduate programs on a modern residential campus.",
    imageUrl:
      "https://images.unsplash.com/photo-1519452575417-564c1401ecc0?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Ashoka University",
    slug: "ashoka-university",
    location: "Sonipat, Haryana",
    fees: 2700000,
    rating: 4.5,
    placements: "Strong consulting, research, policy, and business outcomes.",
    description:
      "Ashoka University is a leading liberal arts and sciences university with interdisciplinary education and strong faculty.",
    imageUrl:
      "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Christ University",
    slug: "christ-university",
    location: "Bengaluru, Karnataka",
    fees: 650000,
    rating: 4.1,
    placements: "Good business, commerce, technology, and media placements.",
    description:
      "Christ University is known for undergraduate education, campus discipline, and wide program variety in Bengaluru.",
    imageUrl:
      "https://images.unsplash.com/photo-1462536943532-57a629f6cc60?auto=format&fit=crop&w=1200&q=80",
  },
];

async function main() {
  for (const college of colleges) {
    await prisma.college.upsert({
      where: { slug: college.slug },
      update: college,
      create: college,
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error("Seed failed", error);
    await prisma.$disconnect();
    process.exit(1);
  });
