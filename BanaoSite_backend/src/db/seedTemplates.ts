import type {
  BusinessInfo,
  PuckBlock,
  PuckData,
  SiteTheme,
  TemplateRecord,
} from "../types.js";

const DEFAULT_THEME: SiteTheme = {
  primaryColor: "#1A4433",
  accentColor: "#C42B1B",
  bgColor: "#F0E4CC",
  surfaceColor: "#FBF7EE",
  textColor: "#1C1F1D",
  fontPair: "bricolage-inter",
};

function makeBlockId(prefix: string, idx: number): string {
  return `${prefix}-${idx}`;
}

export function buildSeedTemplates(): TemplateRecord[] {
  return [
    {
      id: "tpl-clinic",
      slug: "clinic",
      name: "City Care Clinic",
      category: "clinic",
      description:
        "Editorial healthcare layout with full-bleed clinic hero, doctor profile, scroll walkthrough, OPD timings, and appointment requests.",
      specialSections: [
        "Hero + stats",
        "Scroll reel",
        "Doctor profile",
        "OPD timings",
        "Appointment form",
      ],
      thumbnail:
        "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80",
      theme: {
        ...DEFAULT_THEME,
        primaryColor: "#0F766E",
        accentColor: "#C42B1B",
        bgColor: "#F4F8F6",
        surfaceColor: "#FFFFFF",
      },
      defaultBusinessInfo: {
        businessName: "City Care Dental & Family Clinic",
        tagline: "Gentle, transparent healthcare for Indiranagar families",
        category: "clinic",
        phone: "+91 98450 11223",
        whatsapp: "919845011223",
        email: "care@citycareclinic.in",
        address: "12th Main Road, Near Metro Station, Indiranagar, Bengaluru",
        city: "Bengaluru",
        mapUrl: "https://maps.google.com/?q=Indiranagar+Bengaluru",
        upiId: "citycare@upi",
        timings: "Mon-Sat: 9:30 AM - 1:30 PM, 5:00 PM - 8:30 PM | Sun: Emergency",
        leadName: "Dr. Ananya Sharma, BDS MDS",
        leadRole: "Chief Dental Surgeon (11 yrs exp.)",
        heroImage:
          "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80",
        galleryImages: [
          "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80",
        ],
        servicesText:
          "General Consultation|₹400\nDental Cleaning & Scaling|₹800\nRoot Canal Treatment|₹3,500\nChild Health Checkup|₹500",
      },
      data: {
        root: { props: { title: "City Care Dental & Family Clinic" } },
        content: [
          {
            type: "Navbar",
            props: {
              id: makeBlockId("Navbar", 1),
              brandName: "City Care Clinic",
              ctaText: "Book Visit",
              ctaHref: "#contact",
              sticky: true,
              links: [
                { label: "Treatments", href: "#services" },
                { label: "Doctors", href: "#team" },
                { label: "Timings", href: "#timings" },
                { label: "Contact", href: "#contact" },
              ],
              background: "#FFFFFF",
              hidden: false,
            },
          },
          {
            type: "Hero",
            props: {
              id: makeBlockId("Hero", 2),
              layout: "fullbleed",
              badge: "Indiranagar · Same-Day OPD",
              title: "City Care Dental & Family Clinic",
              subtitle:
                "Gentle, transparent healthcare for Indiranagar families. Same-day OPD slots and WhatsApp appointment confirmation.",
              buttonText: "Book on WhatsApp",
              buttonHref: "https://wa.me/919845011223",
              secondaryText: "Call +91 98450 11223",
              secondaryHref: "tel:+919845011223",
              background: "#0F3D37",
              textColor: "#FFFFFF",
              imageUrl:
                "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1400&q=80",
              stats: [
                { value: "11+ yrs", label: "Clinical experience" },
                { value: "4.9 / 5", label: "Patient rating" },
                { value: "₹400", label: "OPD consultation" },
              ],
              hidden: false,
            },
          },
          {
            type: "About",
            props: {
              id: makeBlockId("About", 3),
              eyebrow: "Our Practice",
              heading: "Care you can trust, close to home",
              body: "Established in 2016, City Care Clinic brings senior family physicians and dental specialists under one roof with clear consultation fees and zero unnecessary tests.",
              imageSide: "left",
              highlights: [
                "Digital X-ray & painless procedures",
                "UPI & cashless receipts accepted",
                "Wheelchair accessible ground-floor clinic",
              ],
              imageUrl:
                "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=80",
              background: "#F4F8F6",
              hidden: false,
            },
          },
          {
            type: "ScrollReel",
            props: {
              id: makeBlockId("ScrollReel", 4),
              eyebrow: "Inside the Clinic",
              heading: "Modern care without hospital rush",
              background: "#0E2A26",
              textColor: "#F4F8F6",
              frames: [
                {
                  label: "01 · Sterile Operatory",
                  headline: "Hospital-grade sterilization & calm rooms",
                  caption: "Every dental instrument passes a 4-step autoclave cycle.",
                  imageUrl:
                    "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=80",
                },
                {
                  label: "02 · Family OPD",
                  headline: "Morning & evening slots for working families",
                  caption: "Zero long queues—confirm your token in 1 minute on WhatsApp.",
                  imageUrl:
                    "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=80",
                },
              ],
              hidden: false,
            },
          },
          {
            type: "Services",
            props: {
              id: makeBlockId("Services", 5),
              eyebrow: "Rate Card",
              heading: "Treatments & Consultation Fees",
              subheading: "Upfront pricing with no hidden charges.",
              layout: "editorial-list",
              items: [
                {
                  title: "General Consultation",
                  description: "Thorough OPD checkup, vitals, and prescription.",
                  price: "₹400",
                },
                {
                  title: "Dental Cleaning & Scaling",
                  description: "Ultrasonic plaque removal and polishing.",
                  price: "₹800",
                },
                {
                  title: "Root Canal Treatment",
                  description: "Single-sitting rotary endodontics.",
                  price: "₹3,500",
                },
                {
                  title: "Child Health Checkup",
                  description: "Growth tracking and vaccination guidance.",
                  price: "₹500",
                },
              ],
              background: "#FFFFFF",
              hidden: false,
            },
          },
          {
            type: "Team",
            props: {
              id: makeBlockId("Team", 6),
              heading: "Meet Your Doctors",
              members: [
                {
                  name: "Dr. Ananya Sharma",
                  role: "BDS, MDS · Chief Dental Surgeon (11 yrs exp.)",
                  bio: "Specializes in painless root canals and restorative care.",
                  photoUrl:
                    "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80",
                },
                {
                  name: "Dr. Rohan Kulkarni",
                  role: "MBBS, MD · Family Physician (14 yrs exp.)",
                  bio: "Diabetes, BP management, and seasonal fever care.",
                  photoUrl:
                    "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=600&q=80",
                },
              ],
              background: "#F4F8F6",
              hidden: false,
            },
          },
          {
            type: "Timings",
            props: {
              id: makeBlockId("Timings", 7),
              heading: "Clinic & OPD Timings",
              note: "Walk-ins welcome. Morning token counter opens at 9:15 AM.",
              slots: [
                { day: "Monday – Saturday (Morning)", hours: "9:30 AM – 1:30 PM" },
                { day: "Monday – Saturday (Evening)", hours: "5:00 PM – 8:30 PM" },
                { day: "Sunday", hours: "10:00 AM – 12:30 PM (Urgent care)" },
              ],
              background: "#FFFFFF",
              hidden: false,
            },
          },
          {
            type: "Reviews",
            props: {
              id: makeBlockId("Reviews", 8),
              heading: "What Patients Say",
              reviews: [
                {
                  author: "Meera Nair",
                  rating: "5/5",
                  quote:
                    "Dr. Ananya explained every step before my root canal. Clean clinic and right on time.",
                },
                {
                  author: "Suresh Babu",
                  rating: "5/5",
                  quote:
                    "Booked on WhatsApp in 2 minutes. Very reasonable fees for our whole family.",
                },
              ],
              background: "#F4F8F6",
              hidden: false,
            },
          },
          {
            type: "Contact",
            props: {
              id: makeBlockId("Contact", 9),
              heading: "Book an Appointment",
              subheading: "Send a request or message us directly on WhatsApp.",
              phone: "+91 98450 11223",
              whatsapp: "919845011223",
              address: "12th Main Road, Near Metro Station, Indiranagar, Bengaluru",
              mapUrl: "https://maps.google.com/?q=Indiranagar+Bengaluru",
              upiId: "citycare@upi",
              ctaLabel: "Request Appointment",
              background: "#FFFFFF",
              hidden: false,
            },
          },
          {
            type: "Footer",
            props: {
              id: makeBlockId("Footer", 10),
              businessName: "City Care Dental & Family Clinic",
              tagline: "Indiranagar, Bengaluru · +91 98450 11223",
              background: "#0F3D37",
              textColor: "#FFFFFF",
              hidden: false,
            },
          },
        ],
      },
    },
    {
      id: "tpl-medical",
      slug: "medical-store",
      name: "Seva Medical Store",
      category: "medical-store",
      description:
        "Full-width catalogue & WhatsApp enquiry template for pharmacies and stores—built cleanly without online medicine checkout.",
      specialSections: [
        "Split hero",
        "Scroll reel",
        "Filterable catalogue",
        "WhatsApp stock check",
        "UPI QR & map",
      ],
      thumbnail:
        "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=900&q=80",
      theme: {
        ...DEFAULT_THEME,
        primaryColor: "#1A4433",
        accentColor: "#C42B1B",
        bgColor: "#F0E4CC",
        surfaceColor: "#FBF7EE",
      },
      defaultBusinessInfo: {
        businessName: "Seva Jan Aushadhi & Medical Store",
        tagline: "Genuine medicines, wellness essentials & surgical supplies",
        category: "medical-store",
        phone: "+91 98201 44556",
        whatsapp: "919820144556",
        email: "sevamedicals@example.in",
        address: "Shop 4, Station Road, Opposite Civil Hospital, Pune",
        city: "Pune",
        mapUrl: "https://maps.google.com/?q=Pune+Station+Road",
        upiId: "sevamedicals@upi",
        timings: "Open Daily: 8:00 AM - 11:00 PM",
        leadName: "Rajesh Deshmukh, B.Pharm",
        leadRole: "Registered Pharmacist",
        heroImage:
          "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=1200&q=80",
        galleryImages: [],
        servicesText:
          "Diabetes & BP Care|Ask on WhatsApp\nBaby Care & Nutrition|In Stock\nFirst Aid & Surgical|In Stock\nAyurvedic & OTC Wellness|In Stock",
      },
      data: {
        root: { props: { title: "Seva Jan Aushadhi & Medical Store" } },
        content: [
          {
            type: "Navbar",
            props: {
              id: makeBlockId("Navbar", 1),
              brandName: "Seva Medical Store",
              ctaText: "WhatsApp Desk",
              ctaHref: "https://wa.me/919820144556",
              sticky: true,
              links: [
                { label: "Categories", href: "#catalogue" },
                { label: "Timings", href: "#timings" },
                { label: "FAQ", href: "#faq" },
                { label: "Location & UPI", href: "#contact" },
              ],
              background: "#FBF7EE",
              hidden: false,
            },
          },
          {
            type: "Hero",
            props: {
              id: makeBlockId("Hero", 2),
              layout: "split",
              badge: "Licensed Pharmacy · Open till 11 PM",
              title: "Seva Jan Aushadhi & Medical Store",
              subtitle:
                "Genuine medicines, daily wellness essentials, and surgical supplies. Message us on WhatsApp to check stock availability before you visit.",
              buttonText: "Check Stock on WhatsApp",
              buttonHref: "https://wa.me/919820144556",
              secondaryText: "Call +91 98201 44556",
              secondaryHref: "tel:+919820144556",
              background: "#1A4433",
              textColor: "#FBF7EE",
              imageUrl:
                "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=1200&q=80",
              stats: [
                { value: "8 AM–11 PM", label: "Open all 7 days" },
                { value: "100%", label: "Batch-verified stock" },
                { value: "5 min", label: "WhatsApp reply" },
              ],
              hidden: false,
            },
          },
          {
            type: "MenuOrProducts",
            props: {
              id: makeBlockId("MenuOrProducts", 3),
              heading: "Store Catalogue & Categories",
              subheading:
                "Prescription medicines are dispensed in-store against a valid doctor's prescription only.",
              mode: "catalogue",
              whatsapp: "919820144556",
              items: [
                {
                  category: "Chronic Care",
                  name: "Diabetes, BP & Heart Care",
                  description: "Glucometers, test strips, and branded/generic tablets.",
                  price: "Enquire",
                },
                {
                  category: "Mother & Baby",
                  name: "Baby Care & Nutrition",
                  description: "Diapers, infant formula, thermometers, rash creams.",
                  price: "In Stock",
                },
                {
                  category: "Surgical",
                  name: "First Aid, Bandages & Braces",
                  description: "Knee supports, oximeters, nebulizers, dressing kits.",
                  price: "In Stock",
                },
                {
                  category: "Wellness",
                  name: "Vitamins & Ayurvedic OTC",
                  description: "Protein powders, ORS, immunity & joint supplements.",
                  price: "In Stock",
                },
              ],
              background: "#F0E4CC",
              hidden: false,
            },
          },
          {
            type: "ScrollReel",
            props: {
              id: makeBlockId("ScrollReel", 4),
              eyebrow: "Counter Promise",
              heading: "Registered pharmacist guidance on every order",
              background: "#1A4433",
              textColor: "#F0E4CC",
              frames: [
                {
                  label: "01 · Cold-Chain Care",
                  headline: "Temperature-monitored storage",
                  caption: "Insulins and delicate drops stored strictly within range.",
                  imageUrl:
                    "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=1200&q=80",
                },
                {
                  label: "02 · Instant Hold",
                  headline: "Check stock before you step out",
                  caption: "Message us on WhatsApp and pick up with zero wait.",
                  imageUrl:
                    "https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=1200&q=80",
                },
              ],
              hidden: false,
            },
          },
          {
            type: "Timings",
            props: {
              id: makeBlockId("Timings", 5),
              heading: "Store Hours",
              note: "Open all 7 days including public holidays.",
              slots: [
                { day: "Monday – Sunday", hours: "8:00 AM – 11:00 PM" },
                { day: "Pharmacist Desk", hours: "Rajesh Deshmukh (B.Pharm)" },
              ],
              background: "#FBF7EE",
              hidden: false,
            },
          },
          {
            type: "FAQ",
            props: {
              id: makeBlockId("FAQ", 6),
              heading: "Store Information",
              items: [
                {
                  question: "Can I check if a medicine is in stock on WhatsApp?",
                  answer:
                    "Yes! Send the medicine name or photo on WhatsApp and our pharmacist will reply in 5 minutes.",
                },
                {
                  question: "Do you accept UPI payments?",
                  answer:
                    "Yes, we accept GPay, PhonePe, Paytm, and cards at the counter.",
                },
              ],
              background: "#F0E4CC",
              hidden: false,
            },
          },
          {
            type: "Contact",
            props: {
              id: makeBlockId("Contact", 7),
              heading: "Visit or Send Enquiry",
              subheading: "Scan UPI at pickup or message us to hold your order.",
              phone: "+91 98201 44556",
              whatsapp: "919820144556",
              address: "Shop 4, Station Road, Opposite Civil Hospital, Pune",
              mapUrl: "https://maps.google.com/?q=Pune+Station+Road",
              upiId: "sevamedicals@upi",
              ctaLabel: "Send Stock Enquiry",
              background: "#FBF7EE",
              hidden: false,
            },
          },
          {
            type: "Footer",
            props: {
              id: makeBlockId("Footer", 8),
              businessName: "Seva Jan Aushadhi & Medical Store",
              tagline: "Licensed Retail Pharmacy · Pune",
              background: "#1A4433",
              textColor: "#FBF7EE",
              hidden: false,
            },
          },
        ],
      },
    },
    {
      id: "tpl-cafe",
      slug: "cafe",
      name: "Chai & Filter Cafe",
      category: "cafe",
      description:
        "Full-bleed hospitality layout with scroll story, interactive category menu, parallax photo gallery, table enquiry, and UPI QR.",
      specialSections: [
        "Full-bleed hero",
        "Interactive menu",
        "Scroll reel",
        "Parallax gallery",
        "Table booking",
      ],
      thumbnail:
        "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=80",
      theme: {
        ...DEFAULT_THEME,
        primaryColor: "#1A4433",
        accentColor: "#F23D2A",
        bgColor: "#F0E4CC",
        surfaceColor: "#FBF7EE",
      },
      defaultBusinessInfo: {
        businessName: "Banyan Tree Filter Cafe",
        tagline: "Fresh South Indian filter coffee, bun maska & all-day snacks",
        category: "cafe",
        phone: "+91 97112 33445",
        whatsapp: "919711233445",
        email: "hello@banyancafe.in",
        address: "22 Park Lane, Koramangala 4th Block, Bengaluru",
        city: "Bengaluru",
        mapUrl: "https://maps.google.com/?q=Koramangala+Bengaluru",
        upiId: "banyancafe@upi",
        timings: "Tue-Sun: 7:30 AM - 10:30 PM | Mon: Closed",
        leadName: "Vikram & Priya",
        leadRole: "Founders & Roasters",
        heroImage:
          "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80",
        galleryImages: [
          "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
        ],
        servicesText:
          "Madras Filter Coffee|₹50\nIrani Bun Maska|₹75\nGhee Podi Idli|₹110\nCold Brew Tonic|₹160",
      },
      data: {
        root: { props: { title: "Banyan Tree Filter Cafe" } },
        content: [
          {
            type: "Navbar",
            props: {
              id: makeBlockId("Navbar", 1),
              brandName: "Banyan Tree Cafe",
              ctaText: "Reserve Table",
              ctaHref: "#contact",
              sticky: true,
              links: [
                { label: "Menu", href: "#catalogue" },
                { label: "Gallery", href: "#gallery" },
                { label: "Hours", href: "#timings" },
                { label: "Visit Us", href: "#contact" },
              ],
              background: "#FBF7EE",
              hidden: false,
            },
          },
          {
            type: "Hero",
            props: {
              id: makeBlockId("Hero", 2),
              layout: "fullbleed",
              badge: "Koramangala · Freshly Roasted",
              title: "Banyan Tree Filter Cafe",
              subtitle:
                "Fresh Chikmagalur filter coffee, warm Irani bun maska, and crispy tiffin served under the courtyard trees.",
              buttonText: "Book a Table on WhatsApp",
              buttonHref: "https://wa.me/919711233445",
              secondaryText: "See Menu",
              secondaryHref: "#catalogue",
              background: "#1A4433",
              textColor: "#FBF7EE",
              imageUrl:
                "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1400&q=80",
              stats: [
                { value: "₹50", label: "Classic filter kaapi" },
                { value: "7:30 AM", label: "First pour daily" },
                { value: "Free Wi-Fi", label: "Courtyard work tables" },
              ],
              hidden: false,
            },
          },
          {
            type: "MenuOrProducts",
            props: {
              id: makeBlockId("MenuOrProducts", 3),
              heading: "Today's Menu",
              subheading: "All prices inclusive of taxes. Free Wi-Fi for guests.",
              mode: "menu",
              whatsapp: "919711233445",
              items: [
                {
                  category: "Hot Brews",
                  name: "Madras Filter Coffee",
                  description: "80:20 Chikmagalur roast served in davara tumbler.",
                  price: "₹50",
                },
                {
                  category: "Bakery",
                  name: "Warm Bun Maska",
                  description: "Sweet milk bun toasted with white butter.",
                  price: "₹75",
                },
                {
                  category: "Tiffin",
                  name: "Ghee Podi Mini Idli",
                  description: "10 bite-sized idlis tossed in house gun-powder.",
                  price: "₹110",
                },
                {
                  category: "Cold Drinks",
                  name: "Cold Brew Ginger Tonic",
                  description: "18-hour steeped estate coffee over ice.",
                  price: "₹160",
                },
              ],
              background: "#F0E4CC",
              hidden: false,
            },
          },
          {
            type: "ScrollReel",
            props: {
              id: makeBlockId("ScrollReel", 4),
              eyebrow: "From Estate to Davara",
              heading: "Roasted every Monday, brewed fresh all week",
              background: "#1A4433",
              textColor: "#F0E4CC",
              frames: [
                {
                  label: "01 · Single Origin",
                  headline: "80:20 Chikmagalur peaberry roast",
                  caption: "Slow-roasted in small batches for rich caramel crema.",
                  imageUrl:
                    "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80",
                },
                {
                  label: "02 · Courtyard Seating",
                  headline: "Quiet corners for morning catch-ups",
                  caption: "Pet-friendly outdoor deck with fast Wi-Fi and power outlets.",
                  imageUrl:
                    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
                },
              ],
              hidden: false,
            },
          },
          {
            type: "Gallery",
            props: {
              id: makeBlockId("Gallery", 5),
              heading: "Inside the Cafe",
              subheading: "Warm morning light and fresh brews.",
              layout: "parallax",
              images: [
                {
                  url: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
                  caption: "Morning filter kaapi pours",
                },
                {
                  url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
                  caption: "Cozy courtyard seating",
                },
                {
                  url: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
                  caption: "Single-origin pour overs",
                },
              ],
              background: "#FBF7EE",
              hidden: false,
            },
          },
          {
            type: "Timings",
            props: {
              id: makeBlockId("Timings", 6),
              heading: "Opening Hours",
              note: "Outdoor pet-friendly patio open all day.",
              slots: [
                { day: "Tuesday – Friday", hours: "7:30 AM – 10:00 PM" },
                { day: "Saturday – Sunday", hours: "7:30 AM – 11:00 PM" },
                { day: "Monday", hours: "Closed for roasting" },
              ],
              background: "#F0E4CC",
              hidden: false,
            },
          },
          {
            type: "Contact",
            props: {
              id: makeBlockId("Contact", 7),
              heading: "Table Enquiry & Directions",
              subheading: "Coming with a group of 4+? Drop a quick enquiry below.",
              phone: "+91 97112 33445",
              whatsapp: "919711233445",
              address: "22 Park Lane, Koramangala 4th Block, Bengaluru",
              mapUrl: "https://maps.google.com/?q=Koramangala+Bengaluru",
              upiId: "banyancafe@upi",
              ctaLabel: "Send Table Enquiry",
              background: "#FBF7EE",
              hidden: false,
            },
          },
          {
            type: "Footer",
            props: {
              id: makeBlockId("Footer", 8),
              businessName: "Banyan Tree Filter Cafe",
              tagline: "Koramangala, Bengaluru",
              background: "#1A4433",
              textColor: "#F0E4CC",
              hidden: false,
            },
          },
        ],
      },
    },
    {
      id: "tpl-portfolio",
      slug: "portfolio",
      name: "Studio & Portfolio",
      category: "portfolio",
      description:
        "Modern editorial studio portfolio for freelancers, agencies, and consultants with scroll reel, parallax case studies, and rate packages.",
      specialSections: [
        "Centered showcase hero",
        "Scroll reel",
        "Parallax projects",
        "Package rates",
        "Contact & UPI",
      ],
      thumbnail:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80",
      theme: {
        ...DEFAULT_THEME,
        primaryColor: "#1E293B",
        accentColor: "#C42B1B",
        bgColor: "#F8FAFC",
        surfaceColor: "#FFFFFF",
      },
      defaultBusinessInfo: {
        businessName: "Aarav Mehta — Product & Brand Designer",
        tagline: "Helping Indian startups & local brands craft clear digital products",
        category: "portfolio",
        phone: "+91 98111 77889",
        whatsapp: "919811177889",
        email: "aarav@mehtastudio.in",
        address: "Bandra West, Mumbai",
        city: "Mumbai",
        mapUrl: "https://maps.google.com/?q=Bandra+West+Mumbai",
        upiId: "aaravmehta@upi",
        timings: "Available for Q1 freelance projects · Mon-Fri",
        leadName: "Aarav Mehta",
        leadRole: "Independent Designer (7+ yrs)",
        heroImage:
          "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
        galleryImages: [
          "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
        ],
        servicesText:
          "Brand Identity & Logo|₹25,000\nWebsite UI/UX Design|₹40,000\nPackaging & Print|₹18,000\nDesign Audit (1 Week)|₹12,000",
      },
      data: {
        root: { props: { title: "Aarav Mehta — Product & Brand Designer" } },
        content: [
          {
            type: "Navbar",
            props: {
              id: makeBlockId("Navbar", 1),
              brandName: "Aarav Mehta",
              ctaText: "Book Intro Call",
              ctaHref: "#contact",
              sticky: true,
              links: [
                { label: "About", href: "#about" },
                { label: "Packages", href: "#services" },
                { label: "Projects", href: "#gallery" },
                { label: "Hire Me", href: "#contact" },
              ],
              background: "#FFFFFF",
              hidden: false,
            },
          },
          {
            type: "Hero",
            props: {
              id: makeBlockId("Hero", 2),
              layout: "center",
              badge: "Mumbai · Open for Q1 Projects",
              title: "Aarav Mehta — Product & Brand Designer",
              subtitle:
                "Helping startups and independent businesses craft fast, trustworthy websites and memorable brand identities.",
              buttonText: "Chat on WhatsApp",
              buttonHref: "https://wa.me/919811177889",
              secondaryText: "View Projects",
              secondaryHref: "#gallery",
              background: "#0F172A",
              textColor: "#F8FAFC",
              imageUrl:
                "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=80",
              stats: [
                { value: "40+", label: "Brands launched" },
                { value: "7 yrs", label: "Product design" },
                { value: "2 wks", label: "Sprint turnaround" },
              ],
              hidden: false,
            },
          },
          {
            type: "About",
            props: {
              id: makeBlockId("About", 3),
              eyebrow: "Background",
              heading: "Clear thinking, sharp execution",
              body: "Over 7 years working with 40+ D2C brands, clinics, and SaaS teams across Mumbai and Bengaluru. I turn messy ideas into clean, high-converting interfaces.",
              imageSide: "right",
              highlights: [
                "Figma, Next.js, Tailwind & Design Systems",
                "Resume PDF available on request",
                "Fast 2-week sprint delivery",
              ],
              imageUrl:
                "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=900&q=80",
              background: "#F8FAFC",
              hidden: false,
            },
          },
          {
            type: "Services",
            props: {
              id: makeBlockId("Services", 4),
              eyebrow: "Retainers",
              heading: "Skills & Packages",
              subheading: "Fixed-scope engagements for founders and teams.",
              layout: "grid",
              items: [
                {
                  title: "Brand Identity & Logo",
                  description: "Typography, colour system, and social kit.",
                  price: "₹25,000",
                },
                {
                  title: "Website UI/UX Design",
                  description: "Mobile-first Figma screens ready for build.",
                  price: "₹40,000",
                },
                {
                  title: "Packaging & Print",
                  description: "Box dielines, menus, and store signage.",
                  price: "₹18,000",
                },
                {
                  title: "1-Week UX Audit",
                  description: "Conversion review and annotated fixes.",
                  price: "₹12,000",
                },
              ],
              background: "#FFFFFF",
              hidden: false,
            },
          },
          {
            type: "Gallery",
            props: {
              id: makeBlockId("Gallery", 5),
              heading: "Selected Projects",
              subheading: "Recent digital products and storefronts.",
              layout: "parallax",
              images: [
                {
                  url: "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=800&q=80",
                  caption: "KisanPay Mobile App Redesign",
                },
                {
                  url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
                  caption: "D2C Spice Brand Storefront",
                },
                {
                  url: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
                  caption: "SaaS Analytics Dashboard",
                },
              ],
              background: "#F8FAFC",
              hidden: false,
            },
          },
          {
            type: "ScrollReel",
            props: {
              id: makeBlockId("ScrollReel", 6),
              eyebrow: "Process",
              heading: "How a two-week design sprint works",
              background: "#0F172A",
              textColor: "#F8FAFC",
              frames: [
                {
                  label: "01 · Discovery",
                  headline: "Audit your current flows & customer bottlenecks",
                  caption: "48-hour teardown with crisp wireframe directions.",
                  imageUrl:
                    "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80",
                },
                {
                  label: "02 · Delivery",
                  headline: "Production Figma files & component specs",
                  caption: "Ready for engineering handoff with zero guesswork.",
                  imageUrl:
                    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
                },
              ],
              hidden: false,
            },
          },
          {
            type: "Contact",
            props: {
              id: makeBlockId("Contact", 7),
              heading: "Start a Project",
              subheading: "Share your timeline or book an intro call.",
              phone: "+91 98111 77889",
              whatsapp: "919811177889",
              address: "Bandra West, Mumbai",
              mapUrl: "https://maps.google.com/?q=Bandra+West+Mumbai",
              upiId: "aaravmehta@upi",
              ctaLabel: "Send Project Brief",
              background: "#FFFFFF",
              hidden: false,
            },
          },
          {
            type: "Footer",
            props: {
              id: makeBlockId("Footer", 8),
              businessName: "Aarav Mehta Studio",
              tagline: "Mumbai · aarav@mehtastudio.in",
              background: "#0F172A",
              textColor: "#F8FAFC",
              hidden: false,
            },
          },
        ],
      },
    },
    {
      id: "tpl-salon",
      slug: "salon",
      name: "Glow & Trim Salon",
      category: "salon",
      description:
        "Luxury full-bleed salon & service studio template with rate card, scroll lookbook reel, parallax gallery, and instant booking.",
      specialSections: [
        "Full-bleed hero",
        "Editorial rate card",
        "Scroll reel",
        "Parallax lookbook",
        "Slot booking",
      ],
      thumbnail:
        "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80",
      theme: {
        ...DEFAULT_THEME,
        primaryColor: "#581C38",
        accentColor: "#C42B1B",
        bgColor: "#FDF6F0",
        surfaceColor: "#FFFFFF",
      },
      defaultBusinessInfo: {
        businessName: "Glow & Trim Unisex Salon",
        tagline: "Precision haircuts, bridal styling & skin care in Jaipur",
        category: "salon",
        phone: "+91 99280 55667",
        whatsapp: "919928055667",
        email: "book@glowandtrim.in",
        address: "C-Scheme, Ashok Marg, Jaipur",
        city: "Jaipur",
        mapUrl: "https://maps.google.com/?q=C+Scheme+Jaipur",
        upiId: "glowandtrim@upi",
        timings: "Open Daily: 10:00 AM - 9:00 PM",
        leadName: "Neha Rathore",
        leadRole: "Creative Director & Senior Stylist",
        heroImage:
          "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80",
        galleryImages: [
          "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80",
        ],
        servicesText:
          "Haircut & Blowdry|₹499\nGlobal Hair Colour|₹2,499\nHydra Glow Facial|₹1,499\nBridal Makeup Trial|₹3,000",
      },
      data: {
        root: { props: { title: "Glow & Trim Unisex Salon" } },
        content: [
          {
            type: "Navbar",
            props: {
              id: makeBlockId("Navbar", 1),
              brandName: "Glow & Trim",
              ctaText: "Book Slot",
              ctaHref: "#contact",
              sticky: true,
              links: [
                { label: "Rate Card", href: "#services" },
                { label: "Gallery", href: "#gallery" },
                { label: "Timings", href: "#timings" },
                { label: "Book", href: "#contact" },
              ],
              background: "#FFFFFF",
              hidden: false,
            },
          },
          {
            type: "Hero",
            props: {
              id: makeBlockId("Hero", 2),
              layout: "fullbleed",
              badge: "C-Scheme Jaipur · Walk-ins & Bookings",
              title: "Glow & Trim Unisex Salon",
              subtitle:
                "Precision haircuts, keratin spa, bridal makeup, and skin care by certified stylists.",
              buttonText: "Book on WhatsApp",
              buttonHref: "https://wa.me/919928055667",
              secondaryText: "See Rate Card",
              secondaryHref: "#services",
              background: "#581C38",
              textColor: "#FFFFFF",
              imageUrl:
                "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1400&q=80",
              stats: [
                { value: "₹499", label: "Signature haircut" },
                { value: "10 AM–9 PM", label: "Open all 7 days" },
                { value: "4.9 ★", label: "Local reviews" },
              ],
              hidden: false,
            },
          },
          {
            type: "Services",
            props: {
              id: makeBlockId("Services", 3),
              eyebrow: "Menu & Pricing",
              heading: "Salon Rate Card",
              subheading: "Transparent pricing with L'Oréal & Botanical care products.",
              layout: "editorial-list",
              items: [
                {
                  title: "Haircut & Wash + Blowdry",
                  description: "Tailored cut and styling by senior stylist.",
                  price: "₹499",
                },
                {
                  title: "Global Hair Colour",
                  description: "Ammonia-free colour with shine serum.",
                  price: "₹2,499",
                },
                {
                  title: "Hydra Glow Facial",
                  description: "60-minute deep cleanse and hydration.",
                  price: "₹1,499",
                },
                {
                  title: "Bridal & Party Makeup",
                  description: "HD airbrush finish with trial session.",
                  price: "₹3,000+",
                },
              ],
              background: "#FDF6F0",
              hidden: false,
            },
          },
          {
            type: "ScrollReel",
            props: {
              id: makeBlockId("ScrollReel", 4),
              eyebrow: "The Studio",
              heading: "Calm chairs, senior stylists, zero rush",
              background: "#411228",
              textColor: "#FDF6F0",
              frames: [
                {
                  label: "01 · Colour Bar",
                  headline: "Ammonia-free gloss & balayage",
                  caption: "Custom-blended tones tested for Indian hair textures.",
                  imageUrl:
                    "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80",
                },
                {
                  label: "02 · Bridal Lounge",
                  headline: "Private trial & wedding morning suite",
                  caption: "Dedicated artist team for brides and families.",
                  imageUrl:
                    "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=1200&q=80",
                },
              ],
              hidden: false,
            },
          },
          {
            type: "Gallery",
            props: {
              id: makeBlockId("Gallery", 5),
              heading: "Recent Looks",
              subheading: "Work from our Jaipur studio.",
              layout: "parallax",
              images: [
                {
                  url: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
                  caption: "Soft balayage & waves",
                },
                {
                  url: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=800&q=80",
                  caption: "Studio hair spa lounge",
                },
                {
                  url: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80",
                  caption: "Precision styling & blowdry",
                },
              ],
              background: "#FFFFFF",
              hidden: false,
            },
          },
          {
            type: "Timings",
            props: {
              id: makeBlockId("Timings", 6),
              heading: "Salon Timings",
              note: "Weekend slots fill fast—reserve 1 day ahead.",
              slots: [
                { day: "Monday – Sunday", hours: "10:00 AM – 9:00 PM" },
                { day: "Bridal Studio", hours: "Early morning bookings available" },
              ],
              background: "#FDF6F0",
              hidden: false,
            },
          },
          {
            type: "Contact",
            props: {
              id: makeBlockId("Contact", 7),
              heading: "Request a Booking",
              subheading: "Pick your service and preferred time—we confirm on WhatsApp.",
              phone: "+91 99280 55667",
              whatsapp: "919928055667",
              address: "C-Scheme, Ashok Marg, Jaipur",
              mapUrl: "https://maps.google.com/?q=C+Scheme+Jaipur",
              upiId: "glowandtrim@upi",
              ctaLabel: "Request Slot",
              background: "#FFFFFF",
              hidden: false,
            },
          },
          {
            type: "Footer",
            props: {
              id: makeBlockId("Footer", 8),
              businessName: "Glow & Trim Unisex Salon",
              tagline: "C-Scheme, Jaipur · +91 99280 55667",
              background: "#581C38",
              textColor: "#FFFFFF",
              hidden: false,
            },
          },
        ],
      },
    },
  ];
}

function parseServicesLines(
  servicesText: string,
): Array<{ title: string; description: string; price: string }> {
  return servicesText
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [titlePart, pricePart, descPart] = line.split("|").map((s) => s.trim());
      return {
        title: titlePart || "Service",
        price: pricePart || "Enquire",
        description: descPart || "Available in-store and via WhatsApp enquiry.",
      };
    });
}

function parseTimingsSlots(timingsText: string): Array<{ day: string; hours: string }> {
  const parts = timingsText
    .split("|")
    .map((p) => p.trim())
    .filter(Boolean);
  if (parts.length === 0) {
    return [{ day: "Monday – Saturday", hours: "9:30 AM – 8:30 PM" }];
  }
  return parts.map((part) => {
    const colonIdx = part.indexOf(":");
    if (colonIdx > 0) {
      return {
        day: part.slice(0, colonIdx).trim(),
        hours: part.slice(colonIdx + 1).trim(),
      };
    }
    return { day: "Opening Hours", hours: part };
  });
}

/**
 * Hydrates a template's Puck JSON with the owner's single Business Form inputs
 * so name, phone, WhatsApp, address, timings, services, UPI, and photos populate every block automatically.
 */
export function hydrateTemplateData(
  template: TemplateRecord,
  info: BusinessInfo,
): PuckData {
  const cloned: PuckData = JSON.parse(JSON.stringify(template.data));
  const cleanWhatsapp = info.whatsapp.replace(/[^0-9]/g, "") || info.phone.replace(/[^0-9]/g, "");
  const parsedServices = parseServicesLines(info.servicesText);
  const parsedTimings = parseTimingsSlots(info.timings);

  cloned.root = {
    props: {
      ...(cloned.root?.props ?? {}),
      title: info.businessName,
    },
  };

  cloned.content = cloned.content.map((block: PuckBlock) => {
    const props = { ...block.props };
    switch (block.type) {
      case "Navbar":
        props.brandName = info.businessName;
        if (cleanWhatsapp) {
          props.ctaHref = `https://wa.me/${cleanWhatsapp}`;
        }
        break;
      case "Hero":
        props.badge = `${info.city || "Local"} · Open Now`;
        props.title = info.businessName;
        props.subtitle = info.tagline || props.subtitle;
        if (cleanWhatsapp) {
          props.buttonHref = `https://wa.me/${cleanWhatsapp}`;
        }
        if (info.phone) {
          props.secondaryText = `Call ${info.phone}`;
          props.secondaryHref = `tel:${info.phone.replace(/\s+/g, "")}`;
        }
        if (info.heroImage) {
          props.imageUrl = info.heroImage;
        }
        break;
      case "About":
        if (info.tagline) {
          props.body = `${info.businessName} — ${info.tagline}. Visit us at ${info.address || info.city}.`;
        }
        break;
      case "Services":
        if (parsedServices.length > 0) {
          props.items = parsedServices;
        }
        break;
      case "MenuOrProducts":
        props.whatsapp = cleanWhatsapp;
        if (parsedServices.length > 0) {
          props.items = parsedServices.map((item) => ({
            category: info.category === "cafe" ? "Menu" : "Catalogue",
            name: item.title,
            description: item.description,
            price: item.price,
          }));
        }
        break;
      case "Team":
        if (info.leadName) {
          const existing = Array.isArray(props.members) ? [...props.members] : [];
          if (existing.length > 0) {
            existing[0] = {
              ...(existing[0] as Record<string, unknown>),
              name: info.leadName,
              role: info.leadRole || "Owner & Lead",
            };
            props.members = existing;
          }
        }
        break;
      case "Timings":
        props.slots = parsedTimings;
        break;
      case "Gallery":
        if (info.galleryImages && info.galleryImages.length > 0) {
          props.images = info.galleryImages.map((url, idx) => ({
            url,
            caption: `${info.businessName} — Photo ${idx + 1}`,
          }));
        }
        break;
      case "Contact":
        props.phone = info.phone;
        props.whatsapp = cleanWhatsapp;
        props.address = info.address;
        props.mapUrl = info.mapUrl;
        props.upiId = info.upiId;
        break;
      case "Footer":
        props.businessName = info.businessName;
        props.tagline = `${info.city || info.address} · ${info.phone}`;
        break;
      default:
        break;
    }
    return { ...block, props };
  });

  return cloned;
}
