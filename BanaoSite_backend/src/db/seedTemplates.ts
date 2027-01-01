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
        primaryColor: "#134E4A",
        accentColor: "#E11D48",
        bgColor: "#F4F9F7",
        surfaceColor: "#FFFFFF",
        textColor: "#0F172A",
        fontPair: "poppins-inter",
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
        primaryColor: "#0F172A",
        accentColor: "#DC2626",
        bgColor: "#F8FAFC",
        surfaceColor: "#FFFFFF",
        textColor: "#0F172A",
        fontPair: "poppins-inter",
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
              background: "#FFFFFF",
              textColor: "#0F172A",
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
              background: "#0F172A",
              textColor: "#F8FAFC",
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
              background: "#F8FAFC",
              textColor: "#0F172A",
              hidden: false,
            },
          },
          {
            type: "ScrollReel",
            props: {
              id: makeBlockId("ScrollReel", 4),
              eyebrow: "Counter Promise",
              heading: "Registered pharmacist guidance on every order",
              background: "#0F172A",
              textColor: "#F8FAFC",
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
              background: "#FFFFFF",
              textColor: "#0F172A",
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
              background: "#F8FAFC",
              textColor: "#0F172A",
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
              background: "#FFFFFF",
              textColor: "#0F172A",
              hidden: false,
            },
          },
          {
            type: "Footer",
            props: {
              id: makeBlockId("Footer", 8),
              businessName: "Seva Jan Aushadhi & Medical Store",
              tagline: "Licensed Retail Pharmacy · Pune",
              background: "#0F172A",
              textColor: "#F8FAFC",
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
        accentColor: "#C42B1B",
        bgColor: "#F0E4CC",
        surfaceColor: "#FBF7EE",
        fontPair: "serif-sans",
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
        accentColor: "#EF4444",
        bgColor: "#F1F5F9",
        surfaceColor: "#FFFFFF",
        fontPair: "bricolage-inter",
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
        accentColor: "#CA8A04",
        bgColor: "#FDF8F5",
        surfaceColor: "#FFFFFF",
        fontPair: "luxury-editorial",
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
    {
      id: "tpl-portfolio-noir",
      slug: "portfolio-noir",
      name: "Noir Film & Visual Director",
      category: "portfolio",
      description:
        "High-contrast obsidian dark portfolio with cinema full-bleed hero, amber highlights, scroll storyboard, and parallax lookbook.",
      specialSections: [
        "Full-bleed cinema hero",
        "Dark storyboard reel",
        "Parallax lookbook",
        "Shoot rate card",
        "Client reviews",
      ],
      thumbnail:
        "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=900&q=80",
      theme: {
        ...DEFAULT_THEME,
        primaryColor: "#171614",
        accentColor: "#EAB308",
        bgColor: "#0A0A09",
        surfaceColor: "#171614",
        textColor: "#F5F2EB",
        fontPair: "luxury-editorial",
      },
      defaultBusinessInfo: {
        businessName: "Kabir Sen — Film & Editorial Photographer",
        tagline: "Crafting moody visual campaigns, documentaries & artist portraits across India",
        category: "portfolio",
        phone: "+91 98204 33445",
        whatsapp: "919820433445",
        email: "kabir@senvisuals.in",
        address: "Versova, Andheri West, Mumbai",
        city: "Mumbai",
        mapUrl: "https://maps.google.com/?q=Versova+Mumbai",
        upiId: "kabirsen@upi",
        timings: "Booking Q1-Q2 commercial shoots · Pan-India travel",
        leadName: "Kabir Sen",
        leadRole: "Director of Photography (9 yrs)",
        heroImage:
          "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=80",
        galleryImages: [
          "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=800&q=80",
        ],
        servicesText:
          "Commercial Brand Film|₹65,000|Concept, direction, 4K cinema shoot & grade\nEditorial Portrait Session|₹18,000|Half-day studio or location session + 25 retouched stills\nLookbook Campaign|₹32,000|Full apparel or product lookbook with lighting crew\nColour Grading & Post|₹12,000|DaVinci Resolve film emulation & mastering",
      },
      data: {
        root: { props: { title: "Kabir Sen — Film & Editorial Photographer" } },
        content: [
          {
            type: "Navbar",
            props: {
              id: makeBlockId("Navbar", 1),
              brandName: "KABIR SEN",
              ctaText: "Book Shoot",
              ctaHref: "#contact",
              sticky: true,
              links: [
                { label: "Story", href: "#about" },
                { label: "Lookbook", href: "#gallery" },
                { label: "Rates", href: "#services" },
                { label: "Reviews", href: "#reviews" },
              ],
              background: "#0B0B0A",
              textColor: "#F5F2EB",
              hidden: false,
            },
          },
          {
            type: "Hero",
            props: {
              id: makeBlockId("Hero", 2),
              layout: "fullbleed",
              badge: "Mumbai · Director of Photography",
              title: "Kabir Sen — Film & Editorial Photographer",
              subtitle:
                "Atmospheric brand films, founder portraits, and editorial campaigns shot on cinema glass across India.",
              buttonText: "Check Shoot Dates",
              buttonHref: "https://wa.me/919820433445",
              secondaryText: "Explore Lookbook",
              secondaryHref: "#gallery",
              background: "#0B0B0A",
              textColor: "#F5F2EB",
              imageUrl:
                "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1400&q=80",
              stats: [
                { value: "90+", label: "Campaigns shot" },
                { value: "4K RAW", label: "Cinema workflow" },
                { value: "5 days", label: "Final delivery" },
              ],
              hidden: false,
            },
          },
          {
            type: "About",
            props: {
              id: makeBlockId("About", 3),
              eyebrow: "Vision",
              heading: "Cinema discipline for independent brands",
              body: "From D2C launch films in Mumbai to quiet documentary stories in Himachal, every frame is lit and graded to feel timeless rather than trend-chasing.",
              imageSide: "left",
              highlights: [
                "In-house cinema lighting & lenses",
                "Location scouting & talent direction",
                "Social cutdowns + high-res print exports",
              ],
              imageUrl:
                "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80",
              background: "#161615",
              textColor: "#F5F2EB",
              hidden: false,
            },
          },
          {
            type: "Gallery",
            props: {
              id: makeBlockId("Gallery", 4),
              heading: "Selected Stills & Frames",
              subheading: "Editorial commissions and campaign stills.",
              layout: "parallax",
              images: [
                {
                  url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
                  caption: "Autumn Portrait Series — Bandra",
                },
                {
                  url: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80",
                  caption: "Behind the 35mm Lens",
                },
                {
                  url: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=800&q=80",
                  caption: "Dusk Set — Goa Film Unit",
                },
              ],
              background: "#0B0B0A",
              textColor: "#F5F2EB",
              hidden: false,
            },
          },
          {
            type: "ScrollReel",
            props: {
              id: makeBlockId("ScrollReel", 5),
              eyebrow: "Production Flow",
              heading: "From treatment deck to final master",
              background: "#161615",
              textColor: "#F5F2EB",
              frames: [
                {
                  label: "01 · Moodboard & Shotlist",
                  headline: "Every angle storyboarded before shoot day",
                  caption: "Lighting diagrams, wardrobe palette, and pace lock in pre-production.",
                  imageUrl:
                    "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80",
                },
                {
                  label: "02 · Principal Shoot & Grade",
                  headline: "Rich shadow roll-off & bespoke film grain",
                  caption: "Delivered in widescreen cinema, vertical reels, and print formats.",
                  imageUrl:
                    "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=80",
                },
              ],
              hidden: false,
            },
          },
          {
            type: "Services",
            props: {
              id: makeBlockId("Services", 6),
              eyebrow: "Commissions",
              heading: "Shoot Packages",
              subheading: "Transparent day rates with post-production included.",
              layout: "editorial-list",
              items: [
                {
                  title: "Commercial Brand Film",
                  description: "Concept, direction, 4K cinema shoot & grade.",
                  price: "₹65,000",
                },
                {
                  title: "Editorial Portrait Session",
                  description: "Half-day studio or location session + 25 retouched stills.",
                  price: "₹18,000",
                },
                {
                  title: "Lookbook Campaign",
                  description: "Full apparel or product lookbook with lighting crew.",
                  price: "₹32,000",
                },
                {
                  title: "Colour Grading & Post",
                  description: "DaVinci Resolve film emulation & mastering.",
                  price: "₹12,000",
                },
              ],
              background: "#0B0B0A",
              textColor: "#F5F2EB",
              hidden: false,
            },
          },
          {
            type: "Reviews",
            props: {
              id: makeBlockId("Reviews", 7),
              heading: "Director Testimonials",
              reviews: [
                {
                  author: "Nandini K., Founder at Loomcraft",
                  rating: "5/5",
                  quote: "Kabir captured our winter collection with warmth and zero wasted hours on set.",
                },
                {
                  author: "Rohan Verma, Creative Lead",
                  rating: "5/5",
                  quote: "The final colour grade looked straight out of a feature film.",
                },
              ],
              background: "#161615",
              textColor: "#F5F2EB",
              hidden: false,
            },
          },
          {
            type: "Contact",
            props: {
              id: makeBlockId("Contact", 8),
              heading: "Book a Shoot",
              subheading: "Share your dates, location, and campaign brief.",
              phone: "+91 98204 33445",
              whatsapp: "919820433445",
              address: "Versova, Andheri West, Mumbai",
              mapUrl: "https://maps.google.com/?q=Versova+Mumbai",
              upiId: "kabirsen@upi",
              ctaLabel: "Request Shoot Quote",
              background: "#0B0B0A",
              textColor: "#F5F2EB",
              hidden: false,
            },
          },
          {
            type: "Footer",
            props: {
              id: makeBlockId("Footer", 9),
              businessName: "Kabir Sen Visuals",
              tagline: "Mumbai · Worldwide Commissions",
              background: "#161615",
              textColor: "#F5F2EB",
              hidden: false,
            },
          },
        ],
      },
    },
    {
      id: "tpl-portfolio-bento",
      slug: "portfolio-bento",
      name: "Bento Tech & Indie Founder",
      category: "portfolio",
      description:
        "Modern bento-grid portfolio built for software engineers, AI builders, and indie SaaS founders with interactive product catalogue.",
      specialSections: [
        "Bento hero cards",
        "Featured bento skills",
        "Shipped products",
        "FAQ accordion",
        "Contact & UPI",
      ],
      thumbnail:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80",
      theme: {
        ...DEFAULT_THEME,
        primaryColor: "#1E1B4B",
        accentColor: "#6366F1",
        bgColor: "#EEF2FF",
        surfaceColor: "#FFFFFF",
        textColor: "#0F172A",
        fontPair: "swiss-grotesk",
      },
      defaultBusinessInfo: {
        businessName: "Devansh Kulkarni — Full-Stack Engineer",
        tagline: "Building fast web apps, AI workflows, and developer tools from Pune",
        category: "portfolio",
        phone: "+91 97654 22110",
        whatsapp: "919765422110",
        email: "devansh@shipfast.in",
        address: "Baner High Street, Pune",
        city: "Pune",
        mapUrl: "https://maps.google.com/?q=Baner+Pune",
        upiId: "devansh.build@upi",
        timings: "Open for 1 MVP build slot per month · IST / Overlap with US/EU",
        leadName: "Devansh Kulkarni",
        leadRole: "Principal Engineer & Indie Maker",
        heroImage:
          "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
        galleryImages: [
          "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
        ],
        servicesText:
          "3-Week SaaS MVP Build|₹75,000|Next.js, Node/Workers API, Auth, DB & Payments\nAI Agent & Workflow Automation|₹45,000|Custom RAG, LLM pipelines & webhook integrations\nPerformance & Cloud Audit|₹15,000|Core Web Vitals, edge caching & DB query tuning\nMonthly Technical Advisor|₹30,000/mo|Async code reviews, architecture & hiring help",
      },
      data: {
        root: { props: { title: "Devansh Kulkarni — Full-Stack Engineer" } },
        content: [
          {
            type: "Navbar",
            props: {
              id: makeBlockId("Navbar", 1),
              brandName: "devansh.build",
              ctaText: "Book Build Slot",
              ctaHref: "#contact",
              sticky: true,
              links: [
                { label: "Services", href: "#services" },
                { label: "Shipped", href: "#catalogue" },
                { label: "FAQ", href: "#faq" },
                { label: "Contact", href: "#contact" },
              ],
              background: "#FFFFFF",
              textColor: "#0F172A",
              hidden: false,
            },
          },
          {
            type: "Hero",
            props: {
              id: makeBlockId("Hero", 2),
              layout: "bento-grid",
              badge: "Pune · Next.js & Edge Systems",
              title: "Shipping production SaaS & AI products at startup speed",
              subtitle:
                "Full-stack TypeScript engineer helping founders go from Notion spec to paying customers in 3 weeks.",
              buttonText: "DM on WhatsApp",
              buttonHref: "https://wa.me/919765422110",
              secondaryText: "See Shipped Work",
              secondaryHref: "#catalogue",
              background: "#F1F5F9",
              textColor: "#0F172A",
              imageUrl:
                "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1400&q=80",
              stats: [
                { value: "18", label: "Products shipped" },
                { value: "99.9%", label: "Edge uptime" },
                { value: "3 wks", label: "Average MVP launch" },
              ],
              hidden: false,
            },
          },
          {
            type: "Services",
            props: {
              id: makeBlockId("Services", 3),
              eyebrow: "Capabilities",
              heading: "How I help startups ship",
              subheading: "Focused sprints with clean, maintainable TypeScript code.",
              layout: "bento",
              items: [
                {
                  title: "3-Week SaaS MVP Build",
                  description:
                    "Complete production web app with auth, Razorpay/Stripe billing, database schema, and Cloudflare/Vercel deploy.",
                  price: "₹75,000",
                },
                {
                  title: "AI Workflow Integration",
                  description: "Structured extraction, RAG search & automated agent pipelines.",
                  price: "₹45,000",
                },
                {
                  title: "Speed & Cloud Audit",
                  description: "Fix slow queries, bundle bloat, and Worker latency in 72 hrs.",
                  price: "₹15,000",
                },
                {
                  title: "Fractional CTO Retainer",
                  description: "Weekly architecture syncs and PR reviews for early teams.",
                  price: "₹30,000/mo",
                },
              ],
              background: "#FFFFFF",
              textColor: "#0F172A",
              hidden: false,
            },
          },
          {
            type: "MenuOrProducts",
            props: {
              id: makeBlockId("MenuOrProducts", 4),
              heading: "Shipped Products & Case Studies",
              subheading: "Live apps and tools architected for Indian & global teams.",
              mode: "catalogue",
              whatsapp: "919765422110",
              items: [
                {
                  category: "SaaS",
                  name: "BillFlow GST Invoicing",
                  price: "12k+ users",
                  description: "Next.js + MongoDB invoicing engine with automated WhatsApp PDF links.",
                  imageUrl:
                    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
                },
                {
                  category: "Mobile / Web",
                  name: "PulseClinic Patient Portal",
                  price: "40+ clinics",
                  description: "Zero-latency appointment booking and UPI settlement dashboard.",
                  imageUrl:
                    "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=600&q=80",
                },
              ],
              background: "#F1F5F9",
              textColor: "#0F172A",
              hidden: false,
            },
          },
          {
            type: "FAQ",
            props: {
              id: makeBlockId("FAQ", 5),
              heading: "Questions Founders Ask",
              items: [
                {
                  question: "Do I own 100% of the GitHub repository?",
                  answer:
                    "Yes. Every commit lands directly in your GitHub organization with clean README and deployment scripts.",
                },
                {
                  question: "What tech stack do you build on?",
                  answer:
                    "TypeScript, Next.js App Router, Tailwind CSS, Node/Hono/Express APIs, PostgreSQL or MongoDB, and Cloudflare Workers.",
                },
                {
                  question: "How are payments structured?",
                  answer: "50% at kickoff after scoping, and 50% upon production handoff.",
                },
              ],
              background: "#FFFFFF",
              textColor: "#0F172A",
              hidden: false,
            },
          },
          {
            type: "Contact",
            props: {
              id: makeBlockId("Contact", 6),
              heading: "Let's Build Your Idea",
              subheading: "Send a 3-line summary or Loom link to lock in your build slot.",
              phone: "+91 97654 22110",
              whatsapp: "919765422110",
              address: "Baner High Street, Pune",
              mapUrl: "https://maps.google.com/?q=Baner+Pune",
              upiId: "devansh.build@upi",
              ctaLabel: "Send Project Scope",
              background: "#F1F5F9",
              textColor: "#0F172A",
              hidden: false,
            },
          },
          {
            type: "Footer",
            props: {
              id: makeBlockId("Footer", 7),
              businessName: "devansh.build",
              tagline: "Pune · Full-Stack Product Engineering",
              background: "#1E1B4B",
              textColor: "#F8FAFC",
              hidden: false,
            },
          },
        ],
      },
    },
    {
      id: "tpl-portfolio-swiss",
      slug: "portfolio-swiss",
      name: "Swiss Grid & Architect",
      category: "portfolio",
      description:
        "Stark Bauhaus typography portfolio on warm gallery paper with orange accents, architectural grid gallery, and studio roster.",
      specialSections: [
        "Swiss typography hero",
        "Spatial grid gallery",
        "Editorial project list",
        "Principal team",
        "Studio contact",
      ],
      thumbnail:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
      theme: {
        ...DEFAULT_THEME,
        primaryColor: "#090909",
        accentColor: "#EA580C",
        bgColor: "#F4F3EE",
        surfaceColor: "#FFFFFF",
        textColor: "#090909",
        fontPair: "poppins-inter",
      },
      defaultBusinessInfo: {
        businessName: "Kala & Form Architecture Studio",
        tagline: "Climate-responsive homes, retail spaces, and modern interiors in Bengaluru",
        category: "portfolio",
        phone: "+91 80 4123 9988",
        whatsapp: "919845509988",
        email: "studio@kalaform.in",
        address: "Lavelle Road, Bengaluru",
        city: "Bengaluru",
        mapUrl: "https://maps.google.com/?q=Lavelle+Road+Bengaluru",
        upiId: "kalaform@upi",
        timings: "Mon-Fri: 10:00 AM - 6:30 PM | Studio Visits by Appointment",
        leadName: "Ar. Meera Nair & Ar. Vikram Das",
        leadRole: "Principal Architects (COA Registered)",
        heroImage:
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
        galleryImages: [
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80",
        ],
        servicesText:
          "Residential Architecture|₹180 / sq.ft|Concept to structural GFC drawings & site visits\nBoutique Commercial Interiors|₹140 / sq.ft|Cafes, clinics, studios & retail flagship stores\nConcept Feasibility Study|₹35,000|Site sun-path study, zoning & 3D massing\nTurnkey Design Advisory|Custom|Material sourcing & contractor coordination",
      },
      data: {
        root: { props: { title: "Kala & Form Architecture Studio" } },
        content: [
          {
            type: "Navbar",
            props: {
              id: makeBlockId("Navbar", 1),
              brandName: "KALA / FORM",
              ctaText: "Consult Studio",
              ctaHref: "#contact",
              sticky: true,
              links: [
                { label: "Ethos", href: "#about" },
                { label: "Works", href: "#gallery" },
                { label: "Practice", href: "#services" },
                { label: "Principals", href: "#team" },
              ],
              background: "#F5F4F0",
              textColor: "#111111",
              hidden: false,
            },
          },
          {
            type: "Hero",
            props: {
              id: makeBlockId("Hero", 2),
              layout: "minimal-type",
              badge: "Architecture & Spatial Design · Bengaluru",
              title: "Quiet concrete, natural light, honest craft.",
              subtitle:
                "Kala & Form designs residential courtyard homes and thoughtful commercial interiors shaped by South Indian climate and local stone.",
              buttonText: "Schedule Site Visit",
              buttonHref: "https://wa.me/919845509988",
              secondaryText: "View Built Works",
              secondaryHref: "#gallery",
              background: "#F5F4F0",
              textColor: "#111111",
              imageUrl:
                "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
              stats: [
                { value: "28", label: "Built projects" },
                { value: "120k+", label: "Sq.ft designed" },
                { value: "COA", label: "Registered studio" },
              ],
              hidden: false,
            },
          },
          {
            type: "About",
            props: {
              id: makeBlockId("About", 3),
              eyebrow: "Philosophy",
              heading: "Architecture grounded in climate and proportion",
              body: "We work closely with masons, timber joiners, and structural engineers so every drawing respects natural cross-ventilation, rainwater harvesting, and tactile finishes.",
              imageSide: "right",
              highlights: [
                "Passive cooling & courtyard daylighting",
                "Detailed BOQs with zero cost surprises",
                "Weekly site supervision across Karnataka",
              ],
              imageUrl:
                "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80",
              background: "#FFFFFF",
              textColor: "#111111",
              hidden: false,
            },
          },
          {
            type: "Gallery",
            props: {
              id: makeBlockId("Gallery", 4),
              heading: "Built & On-Site Works",
              subheading: "Selected residences, offices, and hospitality spaces.",
              layout: "grid",
              images: [
                {
                  url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
                  caption: "Sadashivanagar Courtyard House",
                },
                {
                  url: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
                  caption: "Indiranagar Design Studio HQ",
                },
                {
                  url: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80",
                  caption: "Collaborative Timber Workspace",
                },
              ],
              background: "#F5F4F0",
              textColor: "#111111",
              hidden: false,
            },
          },
          {
            type: "Services",
            props: {
              id: makeBlockId("Services", 5),
              eyebrow: "Scope",
              heading: "Practice & Fee Structure",
              subheading: "Structured architectural milestones for residential and commercial clients.",
              layout: "editorial-list",
              items: [
                {
                  title: "Residential Architecture",
                  description: "Concept to structural GFC drawings & site visits.",
                  price: "₹180 / sq.ft",
                },
                {
                  title: "Boutique Commercial Interiors",
                  description: "Cafes, clinics, studios & retail flagship stores.",
                  price: "₹140 / sq.ft",
                },
                {
                  title: "Concept Feasibility Study",
                  description: "Site sun-path study, zoning & 3D massing.",
                  price: "₹35,000",
                },
              ],
              background: "#FFFFFF",
              textColor: "#111111",
              hidden: false,
            },
          },
          {
            type: "Team",
            props: {
              id: makeBlockId("Team", 6),
              heading: "Studio Principals",
              members: [
                {
                  name: "Ar. Meera Nair",
                  role: "Co-Founder · Spatial & Sustainability Lead",
                  bio: "12 years designing climate-sensitive homes and timber interiors across South India.",
                  photoUrl:
                    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
                },
                {
                  name: "Ar. Vikram Das",
                  role: "Co-Founder · Structural & Execution Lead",
                  bio: "Specializes in exposed concrete detailing, material craft, and turnkey execution.",
                  photoUrl:
                    "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=600&q=80",
                },
              ],
              background: "#F5F4F0",
              textColor: "#111111",
              hidden: false,
            },
          },
          {
            type: "Contact",
            props: {
              id: makeBlockId("Contact", 7),
              heading: "Discuss Your Plot or Space",
              subheading: "Book a 30-minute studio consultation on Lavelle Road or over video call.",
              phone: "+91 80 4123 9988",
              whatsapp: "919845509988",
              address: "Lavelle Road, Bengaluru",
              mapUrl: "https://maps.google.com/?q=Lavelle+Road+Bengaluru",
              upiId: "kalaform@upi",
              ctaLabel: "Request Studio Meeting",
              background: "#FFFFFF",
              textColor: "#111111",
              hidden: false,
            },
          },
          {
            type: "Footer",
            props: {
              id: makeBlockId("Footer", 8),
              businessName: "KALA / FORM Architecture",
              tagline: "Lavelle Road, Bengaluru · COA Registered Studio",
              background: "#111111",
              textColor: "#F5F4F0",
              hidden: false,
            },
          },
        ],
      },
    },
    {
      id: "tpl-portfolio-atelier",
      slug: "portfolio-atelier",
      name: "Atelier Stylist & Copywriter",
      category: "portfolio",
      description:
        "Warm sage-and-terracotta editorial portfolio for creative strategists, writers, wedding planners, and boutique stylists.",
      specialSections: [
        "Editorial split hero",
        "Bento creative retainers",
        "Parallax lookbook",
        "Client pull-quotes",
        "FAQ & enquiry",
      ],
      thumbnail:
        "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=900&q=80",
      theme: {
        ...DEFAULT_THEME,
        primaryColor: "#253324",
        accentColor: "#9A3412",
        bgColor: "#F3F5EC",
        surfaceColor: "#FFFFFF",
        textColor: "#1F241F",
        fontPair: "serif-sans",
      },
      defaultBusinessInfo: {
        businessName: "Rhea Kapoor — Brand Storyteller & Stylist",
        tagline: "Words, tactile art direction, and launch campaigns for soulful consumer brands",
        category: "portfolio",
        phone: "+91 98188 66554",
        whatsapp: "919818866554",
        email: "rhea@atelierkapoor.in",
        address: "Hauz Khas Village, New Delhi",
        city: "New Delhi",
        mapUrl: "https://maps.google.com/?q=Hauz+Khas+Village+New+Delhi",
        upiId: "rheaatelier@upi",
        timings: "Mon-Fri: 10:30 AM - 6:30 PM | New Delhi & Remote",
        leadName: "Rhea Kapoor",
        leadRole: "Creative Strategist & Art Director",
        heroImage:
          "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=1200&q=80",
        galleryImages: [
          "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=800&q=80",
        ],
        servicesText:
          "Brand Voice & Website Copy|₹28,000|Positioning deck, homepage copy & founder bio\nCampaign Art Direction|₹35,000|Prop styling, moodboard & shoot production\nPackaging Copy & Storytelling|₹16,000|Taglines, insert cards & back-of-pack narrative\nMonthly Creative Retainer|₹40,000/mo|Newsletter writing, launches & campaign direction",
      },
      data: {
        root: { props: { title: "Rhea Kapoor — Brand Storyteller & Stylist" } },
        content: [
          {
            type: "Navbar",
            props: {
              id: makeBlockId("Navbar", 1),
              brandName: "Atelier Kapoor",
              ctaText: "Work With Me",
              ctaHref: "#contact",
              sticky: true,
              links: [
                { label: "Story", href: "#about" },
                { label: "Offerings", href: "#services" },
                { label: "Portfolio", href: "#gallery" },
                { label: "Notes", href: "#reviews" },
              ],
              background: "#F9F6F0",
              textColor: "#1F241F",
              hidden: false,
            },
          },
          {
            type: "Hero",
            props: {
              id: makeBlockId("Hero", 2),
              layout: "split",
              badge: "New Delhi · Strategy & Art Direction",
              title: "Soulful storytelling for independent Indian brands",
              subtitle:
                "I partner with skincare, food, and lifestyle founders to shape distinct brand voices, website copy, and editorial visual shoots.",
              buttonText: "Chat on WhatsApp",
              buttonHref: "https://wa.me/919818866554",
              secondaryText: "Browse Offerings",
              secondaryHref: "#services",
              background: "#2D3B2D",
              textColor: "#F9F6F0",
              imageUrl:
                "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=1400&q=80",
              stats: [
                { value: "35+", label: "D2C launches" },
                { value: "6 yrs", label: "Editorial craft" },
                { value: "10 days", label: "Copy turnaround" },
              ],
              hidden: false,
            },
          },
          {
            type: "About",
            props: {
              id: makeBlockId("About", 3),
              eyebrow: "Atelier Approach",
              heading: "Clarity without losing human warmth",
              body: "Good branding doesn't shout with buzzwords. We start by listening to your founders and customers, then craft words and imagery that feel unmistakably yours.",
              imageSide: "left",
              highlights: [
                "Founder interviews & tone-of-voice playbooks",
                "Hands-on set styling in Delhi NCR",
                "Conversion-focused web & packaging copy",
              ],
              imageUrl:
                "https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=900&q=80",
              background: "#F9F6F0",
              textColor: "#1F241F",
              hidden: false,
            },
          },
          {
            type: "Services",
            props: {
              id: makeBlockId("Services", 4),
              eyebrow: "Retainers & Sprints",
              heading: "Creative Offerings",
              subheading: "Tailored collaborations for thoughtful consumer brands.",
              layout: "bento",
              items: [
                {
                  title: "Brand Voice & Full Website Copy",
                  description:
                    "Complete positioning manifesto, homepage narrative, product descriptions, and founder story.",
                  price: "₹28,000",
                },
                {
                  title: "Campaign Art Direction",
                  description: "Moodboards, prop curation & on-set styling supervision.",
                  price: "₹35,000",
                },
                {
                  title: "Packaging & Print Story",
                  description: "Tactile unboxing notes, labels & founder letters.",
                  price: "₹16,000",
                },
                {
                  title: "Monthly Creative Retainer",
                  description: "Seasonal launch direction & editorial newsletters.",
                  price: "₹40,000/mo",
                },
              ],
              background: "#FFFFFF",
              textColor: "#1F241F",
              hidden: false,
            },
          },
          {
            type: "Gallery",
            props: {
              id: makeBlockId("Gallery", 5),
              heading: "Curated Campaigns",
              subheading: "Editorial sets, textures, and packaging launches.",
              layout: "parallax",
              images: [
                {
                  url: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=800&q=80",
                  caption: "Botanical Skincare Identity",
                },
                {
                  url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
                  caption: "Sculptural Art Direction Study",
                },
                {
                  url: "https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=800&q=80",
                  caption: "Minimal Print & Digital Lookbook",
                },
              ],
              background: "#F9F6F0",
              textColor: "#1F241F",
              hidden: false,
            },
          },
          {
            type: "Reviews",
            props: {
              id: makeBlockId("Reviews", 6),
              heading: "Words from Founders",
              reviews: [
                {
                  author: "Tara Bedi, Founder of Terra Tea",
                  rating: "5/5",
                  quote:
                    "Rhea rewrote our entire storefront and packaging story—our repeat orders doubled in a month.",
                },
                {
                  author: "Siddharth Rao, Studio Oak",
                  rating: "5/5",
                  quote:
                    "Effortless taste, clear milestones, and copy that sounded exactly like us on our best day.",
                },
              ],
              background: "#FFFFFF",
              textColor: "#1F241F",
              hidden: false,
            },
          },
          {
            type: "Contact",
            props: {
              id: makeBlockId("Contact", 7),
              heading: "Start Your Brand Chapter",
              subheading: "Tell me about your upcoming launch or rebrand.",
              phone: "+91 98188 66554",
              whatsapp: "919818866554",
              address: "Hauz Khas Village, New Delhi",
              mapUrl: "https://maps.google.com/?q=Hauz+Khas+Village+New+Delhi",
              upiId: "rheaatelier@upi",
              ctaLabel: "Send Creative Brief",
              background: "#F9F6F0",
              textColor: "#1F241F",
              hidden: false,
            },
          },
          {
            type: "Footer",
            props: {
              id: makeBlockId("Footer", 8),
              businessName: "Atelier Kapoor",
              tagline: "New Delhi · Brand Story & Art Direction",
              background: "#2D3B2D",
              textColor: "#F9F6F0",
              hidden: false,
            },
          },
        ],
      },
    },
    {
      id: "tpl-cafe-roastery",
      slug: "cafe-roastery",
      name: "Midnight Espresso Roastery",
      category: "cafe",
      description:
        "Moody dark-roast aesthetic with Swiss typography hero, filterable single-origin menu, bakery timings, and WhatsApp table reservations.",
      specialSections: [
        "Typography roastery hero",
        "Category espresso menu",
        "Roast gallery",
        "Bakery timings",
        "Table booking",
      ],
      thumbnail:
        "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=900&q=80",
      theme: {
        ...DEFAULT_THEME,
        primaryColor: "#211510",
        accentColor: "#EA580C",
        bgColor: "#120C09",
        surfaceColor: "#211510",
        textColor: "#F5EBE0",
        fontPair: "luxury-editorial",
      },
      defaultBusinessInfo: {
        businessName: "Kala Roast — Specialty Coffee & Bakehouse",
        tagline: "Small-batch Chikmagalur roasts, sourdough & late-night pour overs in Pune",
        category: "cafe",
        phone: "+91 98230 99881",
        whatsapp: "919823099881",
        email: "brew@kalaroast.in",
        address: "Lane 6, Koregaon Park, Pune",
        city: "Pune",
        mapUrl: "https://maps.google.com/?q=Koregaon+Park+Pune",
        upiId: "kalaroast@upi",
        timings: "Tue-Sun: 8:00 AM - 11:30 PM | Monday Roastery Day",
        leadName: "Samarth Joshi",
        leadRole: "Head Roaster & Q-Grader",
        heroImage:
          "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=80",
        galleryImages: [
          "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
        ],
        servicesText:
          "Chikmagalur V60 Pour Over|₹240\nSalted Jaggery Cortado|₹210\n48-Hr Country Sourdough Loaf|₹280\nRoaster's Whole Bean Bag (250g)|₹520",
      },
      data: {
        root: { props: { title: "Kala Roast — Specialty Coffee & Bakehouse" } },
        content: [
          {
            type: "Navbar",
            props: {
              id: makeBlockId("Navbar", 1),
              brandName: "KALA ROAST",
              ctaText: "Order Beans",
              ctaHref: "#catalogue",
              sticky: true,
              links: [
                { label: "Story", href: "#about" },
                { label: "Menu", href: "#catalogue" },
                { label: "Hours", href: "#timings" },
                { label: "Visit", href: "#contact" },
              ],
              background: "#140E0B",
              textColor: "#F5EBE0",
              hidden: false,
            },
          },
          {
            type: "Hero",
            props: {
              id: makeBlockId("Hero", 2),
              layout: "minimal-type",
              badge: "Koregaon Park · Micro-Roastery",
              title: "Roasted fresh on Tuesdays. Brewed slow till midnight.",
              subtitle:
                "Single-estate Arabica from Chikmagalur paired with naturally leavened sourdough and warm desserts.",
              buttonText: "Reserve on WhatsApp",
              buttonHref: "https://wa.me/919823099881",
              secondaryText: "Explore Menu",
              secondaryHref: "#catalogue",
              background: "#140E0B",
              textColor: "#F5EBE0",
              imageUrl:
                "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1400&q=80",
              stats: [
                { value: "100%", label: "Single-estate Arabica" },
                { value: "48 hrs", label: "Sourdough ferment" },
                { value: "11:30 PM", label: "Late espresso bar" },
              ],
              hidden: false,
            },
          },
          {
            type: "MenuOrProducts",
            props: {
              id: makeBlockId("MenuOrProducts", 3),
              heading: "Espresso Bar & Roastery Menu",
              subheading: "Filter drinks, bakery loaves, and fresh 250g bean bags.",
              mode: "catalogue",
              whatsapp: "919823099881",
              items: [
                {
                  category: "Pour Over",
                  name: "Chikmagalur V60 Pour Over",
                  price: "₹240",
                  description: "Washed Ratnagiri Estate with dark cocoa & fig notes.",
                },
                {
                  category: "Espresso",
                  name: "Salted Jaggery Cortado",
                  price: "₹210",
                  description: "Double ristretto with organic palm jaggery reduction.",
                },
                {
                  category: "Bakery",
                  name: "48-Hr Country Sourdough",
                  price: "₹280",
                  description: "Crisp blistered crust baked every morning at 7 AM.",
                },
                {
                  category: "Beans",
                  name: "Midnight Blend Bag (250g)",
                  price: "₹520",
                  description: "Whole bean or ground to order for French press / Moka pot.",
                },
              ],
              background: "#1F1612",
              textColor: "#F5EBE0",
              hidden: false,
            },
          },
          {
            type: "Timings",
            props: {
              id: makeBlockId("Timings", 4),
              heading: "Brewing & Bakehouse Hours",
              note: "Walk in for late-night filter coffee or order whole beans on WhatsApp.",
              slots: [
                { day: "Tuesday – Sunday", hours: "8:00 AM – 11:30 PM" },
                { day: "Monday", hours: "Roasting Day (Takeaway Beans Only)" },
              ],
              background: "#140E0B",
              textColor: "#F5EBE0",
              hidden: false,
            },
          },
          {
            type: "Contact",
            props: {
              id: makeBlockId("Contact", 5),
              heading: "Find the Roastery",
              subheading: "Drop by Lane 6 or WhatsApp us for bean subscriptions.",
              phone: "+91 98230 99881",
              whatsapp: "919823099881",
              address: "Lane 6, Koregaon Park, Pune",
              mapUrl: "https://maps.google.com/?q=Koregaon+Park+Pune",
              upiId: "kalaroast@upi",
              ctaLabel: "Order / Reserve",
              background: "#1F1612",
              textColor: "#F5EBE0",
              hidden: false,
            },
          },
          {
            type: "Footer",
            props: {
              id: makeBlockId("Footer", 6),
              businessName: "Kala Roast Coffee",
              tagline: "Koregaon Park, Pune · Small-Batch Roastery",
              background: "#291C16",
              textColor: "#F5EBE0",
              hidden: false,
            },
          },
        ],
      },
    },
    {
      id: "tpl-salon-luxe",
      slug: "salon-luxe",
      name: "Aura Minimal Spa & Studio",
      category: "salon",
      description:
        "Modern bento-grid beauty & skincare studio template with plum highlights, bento treatment cards, reviews, and instant slot booking.",
      specialSections: [
        "Bento studio hero",
        "Bento treatment menu",
        "Parallax studio photos",
        "Client reviews",
        "WhatsApp slots",
      ],
      thumbnail:
        "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80",
      theme: {
        ...DEFAULT_THEME,
        primaryColor: "#1F2937",
        accentColor: "#BE185D",
        bgColor: "#F2F7F5",
        surfaceColor: "#FFFFFF",
        textColor: "#1F2937",
        fontPair: "poppins-inter",
      },
      defaultBusinessInfo: {
        businessName: "Aura Skin & Hair Atelier",
        tagline: "Botanical facials, texture-friendly hair care & bridal rituals in Chandigarh",
        category: "salon",
        phone: "+91 98761 44332",
        whatsapp: "919876144332",
        email: "hello@aurastudio.in",
        address: "Sector 17C, Chandigarh",
        city: "Chandigarh",
        mapUrl: "https://maps.google.com/?q=Sector+17+Chandigarh",
        upiId: "aurastudio@upi",
        timings: "Wed-Mon: 10:00 AM - 8:00 PM | Tue Closed",
        leadName: "Simran Gill",
        leadRole: "Founder & Master Aesthetician",
        heroImage:
          "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80",
        galleryImages: [
          "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80",
        ],
        servicesText:
          "Hydra-Glow Botanical Facial|₹2,400|60-min deep hydration & LED therapy\nSignature Precision Haircut|₹950|Consultation, botanical wash & blowout\nBalayage & Ammonia-Free Gloss|₹4,800|Custom hand-painted dimension\nBridal Skin Prep Package|₹14,500|4-week glow ritual & trial makeup",
      },
      data: {
        root: { props: { title: "Aura Skin & Hair Atelier" } },
        content: [
          {
            type: "Navbar",
            props: {
              id: makeBlockId("Navbar", 1),
              brandName: "Aura Atelier",
              ctaText: "Book Ritual",
              ctaHref: "#contact",
              sticky: true,
              links: [
                { label: "Rituals", href: "#services" },
                { label: "Studio", href: "#gallery" },
                { label: "Reviews", href: "#reviews" },
                { label: "Hours", href: "#timings" },
              ],
              background: "#FDF7F9",
              textColor: "#24141B",
              hidden: false,
            },
          },
          {
            type: "Hero",
            props: {
              id: makeBlockId("Hero", 2),
              layout: "bento-grid",
              badge: "Chandigarh · Quiet Luxury Studio",
              title: "Calm rituals for healthy hair & luminous skin",
              subtitle:
                "Private appointment chairs, ammonia-free botanical colours, and customized facials without salon rush.",
              buttonText: "Reserve Appointment",
              buttonHref: "https://wa.me/919876144332",
              secondaryText: "View Treatment Menu",
              secondaryHref: "#services",
              background: "#FDF7F9",
              textColor: "#24141B",
              imageUrl:
                "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1400&q=80",
              stats: [
                { value: "4.9★", label: "Google rating" },
                { value: "100%", label: "Sulphate-free care" },
                { value: "Private", label: "Bridal suite" },
              ],
              hidden: false,
            },
          },
          {
            type: "Services",
            props: {
              id: makeBlockId("Services", 3),
              eyebrow: "Menu",
              heading: "Signature Treatments",
              subheading: "Transparent pricing with consultation included.",
              layout: "bento",
              items: [
                {
                  title: "Hydra-Glow Botanical Facial",
                  description:
                    "60-minute deep hydration, lymphatic massage, and calming LED therapy tailored to Indian skin.",
                  price: "₹2,400",
                },
                {
                  title: "Signature Precision Cut",
                  description: "Tailored haircut, scalp spa & finish.",
                  price: "₹950",
                },
                {
                  title: "Ammonia-Free Balayage",
                  description: "Low-maintenance hand-painted dimension & gloss.",
                  price: "₹4,800",
                },
                {
                  title: "Bridal Glow Series",
                  description: "4-week skin prep + look trial in private suite.",
                  price: "₹14,500",
                },
              ],
              background: "#FFFFFF",
              textColor: "#24141B",
              hidden: false,
            },
          },
          {
            type: "Gallery",
            props: {
              id: makeBlockId("Gallery", 4),
              heading: "Inside the Atelier",
              subheading: "Serene rooms designed for unhurried self-care.",
              layout: "parallax",
              images: [
                {
                  url: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
                  caption: "Minimalist Styling Stations",
                },
                {
                  url: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80",
                  caption: "Botanical Wash Lounge",
                },
                {
                  url: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80",
                  caption: "Texture & Blowout Finish",
                },
              ],
              background: "#FDF7F9",
              textColor: "#24141B",
              hidden: false,
            },
          },
          {
            type: "Reviews",
            props: {
              id: makeBlockId("Reviews", 5),
              heading: "Guest Notes",
              reviews: [
                {
                  author: "Anjali S.",
                  rating: "5/5",
                  quote: "Most peaceful salon experience in Chandigarh—no pushy upsells at all.",
                },
                {
                  author: "Harpreet K.",
                  rating: "5/5",
                  quote: "My bridal skin prep facials made me glow without heavy makeup.",
                },
              ],
              background: "#FFFFFF",
              textColor: "#24141B",
              hidden: false,
            },
          },
          {
            type: "Timings",
            props: {
              id: makeBlockId("Timings", 6),
              heading: "Studio Timings",
              note: "Pre-booked WhatsApp appointments prioritized.",
              slots: [
                { day: "Wednesday – Monday", hours: "10:00 AM – 8:00 PM" },
                { day: "Tuesday", hours: "Weekly Rest Day" },
              ],
              background: "#FDF7F9",
              textColor: "#24141B",
              hidden: false,
            },
          },
          {
            type: "Contact",
            props: {
              id: makeBlockId("Contact", 7),
              heading: "Book Your Slot",
              subheading: "Message us your preferred date and treatment.",
              phone: "+91 98761 44332",
              whatsapp: "919876144332",
              address: "Sector 17C, Chandigarh",
              mapUrl: "https://maps.google.com/?q=Sector+17+Chandigarh",
              upiId: "aurastudio@upi",
              ctaLabel: "Request Appointment",
              background: "#FFFFFF",
              textColor: "#24141B",
              hidden: false,
            },
          },
          {
            type: "Footer",
            props: {
              id: makeBlockId("Footer", 8),
              businessName: "Aura Skin & Hair Atelier",
              tagline: "Sector 17C, Chandigarh · Botanical Beauty Studio",
              background: "#3B1F2B",
              textColor: "#FDF7F9",
              hidden: false,
            },
          },
        ],
      },
    },
    {
      id: "tpl-portfolio-unsloth",
      slug: "portfolio-unsloth",
      name: "Unsloth AI & Systems Lab",
      category: "portfolio",
      description:
        "Unsloth-inspired cyber-emerald dark terminal portfolio with live dot-matrix hero, infinite stack ticker, mouse spotlight bento, and scroll timeline.",
      specialSections: [
        "Cyber terminal hero",
        "Animated stack ticker",
        "Spotlight bento metrics",
        "Scroll-linked timeline",
        "Sprint pricing",
      ],
      thumbnail:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80",
      theme: {
        ...DEFAULT_THEME,
        primaryColor: "#0A1813",
        accentColor: "#10B981",
        bgColor: "#040B08",
        surfaceColor: "#0A1813",
        textColor: "#ECFDF5",
        fontPair: "cyber-mono",
      },
      defaultBusinessInfo: {
        businessName: "Vihaan Verma — AI & LLM Systems Engineer",
        tagline: "2x faster fine-tuning, low-latency RAG pipelines & edge inference in Bengaluru",
        category: "portfolio",
        phone: "+91 99012 55443",
        whatsapp: "919901255443",
        email: "vihaan@kernelstack.ai",
        address: "HSR Layout Sector 2, Bengaluru",
        city: "Bengaluru",
        mapUrl: "https://maps.google.com/?q=HSR+Layout+Bengaluru",
        upiId: "vihaanai@upi",
        timings: "Available for AI infrastructure sprints & GPU optimization",
        leadName: "Vihaan Verma",
        leadRole: "ML Infrastructure & Inference Architect",
        heroImage:
          "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
        galleryImages: [
          "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
        ],
        servicesText:
          "Custom LLM Fine-Tuning & Eval|₹85,000|LoRA/QLoRA training with 60% less VRAM & golden test suite\nProduction RAG & Agent API|₹60,000|Hybrid vector + reranker retrieval with guardrails\nGPU Latency & Cost Audit|₹25,000|vLLM/TensorRT profiling & batching fixes\nEmbedded AI Advisor|₹45,000/mo|Weekly architecture reviews & model evals",
      },
      data: {
        root: { props: { title: "Vihaan Verma — AI & LLM Systems Engineer" } },
        content: [
          {
            type: "Navbar",
            props: {
              id: makeBlockId("Navbar", 1),
              brandName: "vihaan.kernel",
              ctaText: "Book Sprint",
              ctaHref: "#contact",
              sticky: true,
              links: [
                { label: "Benchmarks", href: "#highlights" },
                { label: "Timeline", href: "#journey" },
                { label: "Packages", href: "#services" },
                { label: "Contact", href: "#contact" },
              ],
              background: "#060A09",
              textColor: "#ECFDF5",
              hidden: false,
            },
          },
          {
            type: "Hero",
            props: {
              id: makeBlockId("Hero", 2),
              layout: "terminal-grid",
              badge: "AI Systems · 2.4x Faster Inference",
              title: "Train & serve fast AI models at half the GPU cost",
              subtitle:
                "Custom LLM fine-tuning, Triton/CUDA optimization, and production agent pipelines engineered for high-throughput startups.",
              buttonText: "Run Project Brief",
              buttonHref: "https://wa.me/919901255443",
              secondaryText: "Explore Benchmarks",
              secondaryHref: "#services",
              background: "#060A09",
              textColor: "#ECFDF5",
              imageUrl:
                "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1400&q=80",
              stats: [
                { value: "2.4x", label: "Training speedup" },
                { value: "-62%", label: "VRAM footprint" },
                { value: "99.4%", label: "Eval accuracy" },
              ],
              hidden: false,
            },
          },
          {
            type: "VelocityMarquee",
            props: {
              id: makeBlockId("VelocityMarquee", 3),
              eyebrow: "Core Stack & Runtimes",
              speed: 22,
              items: [
                { text: "PyTorch & Triton" },
                { text: "LoRA Fine-Tuning" },
                { text: "vLLM Serving" },
                { text: "TypeScript Agents" },
                { text: "Cloudflare Workers" },
              ],
              background: "#0D1512",
              textColor: "#ECFDF5",
              hidden: false,
            },
          },
          {
            type: "SpotlightBento",
            props: {
              id: makeBlockId("SpotlightBento", 4),
              eyebrow: "System Highlights",
              heading: "Measured speedups in production",
              subheading: "Hover over cards for interactive telemetry highlights.",
              cards: [
                {
                  tag: "Featured Benchmark",
                  title: "Domain-Specific 8B Legal & FinTech Model",
                  metric: "2.4x throughput",
                  description:
                    "Replaced expensive frontier API calls with quantized QLoRA checkpoints running on single L40S GPUs.",
                },
                {
                  tag: "RAG Engine",
                  title: "Hybrid Search + Citation Verifier",
                  metric: "140ms p95",
                  description:
                    "Zero hallucinated clause citations across 200k multilingual Indian legal PDFs.",
                },
                {
                  tag: "Cost Optimization",
                  title: "Continuous Batching Pipeline",
                  metric: "-58% cloud bill",
                  description:
                    "Automated quantization, KV-cache tuning, and fallback routing.",
                },
              ],
              background: "#060A09",
              textColor: "#ECFDF5",
              animation: "blur-rise",
              hidden: false,
            },
          },
          {
            type: "TimelineJourney",
            props: {
              id: makeBlockId("TimelineJourney", 5),
              eyebrow: "Execution Protocol",
              heading: "From raw dataset to deployed endpoint",
              steps: [
                {
                  phase: "Week 01",
                  title: "Golden Evals & Baseline Latency",
                  description:
                    "We build automated accuracy benchmarks before writing a single optimization kernel.",
                },
                {
                  phase: "Week 02",
                  title: "Fine-Tuning & Quantized Serving",
                  description:
                    "Curated synthetic datasets, LoRA runs, and vLLM deployment behind typed APIs.",
                },
                {
                  phase: "Week 03",
                  title: "Production Guardrails & Monitoring",
                  description:
                    "Streaming SSE responses, token budgets, and zero-downtime handoff to your engineering team.",
                },
              ],
              background: "#0D1512",
              textColor: "#ECFDF5",
              animation: "fade-up",
              hidden: false,
            },
          },
          {
            type: "Services",
            props: {
              id: makeBlockId("Services", 6),
              eyebrow: "Engagements",
              heading: "Engineering Packages",
              subheading: "Fixed-scope AI infrastructure sprints.",
              layout: "bento",
              items: [
                {
                  title: "Custom LLM Fine-Tuning & Eval",
                  description: "LoRA/QLoRA training with 60% less VRAM & golden test suite.",
                  price: "₹85,000",
                },
                {
                  title: "Production RAG & Agent API",
                  description: "Hybrid vector + reranker retrieval with guardrails.",
                  price: "₹60,000",
                },
                {
                  title: "GPU Latency & Cost Audit",
                  description: "vLLM/TensorRT profiling & batching fixes.",
                  price: "₹25,000",
                },
              ],
              background: "#060A09",
              textColor: "#ECFDF5",
              hidden: false,
            },
          },
          {
            type: "Contact",
            props: {
              id: makeBlockId("Contact", 7),
              heading: "Ship Your AI Stack",
              subheading: "Send your use case and monthly inference volume.",
              phone: "+91 99012 55443",
              whatsapp: "919901255443",
              address: "HSR Layout Sector 2, Bengaluru",
              mapUrl: "https://maps.google.com/?q=HSR+Layout+Bengaluru",
              upiId: "vihaanai@upi",
              ctaLabel: "Send Technical Brief",
              background: "#0D1512",
              textColor: "#ECFDF5",
              hidden: false,
            },
          },
          {
            type: "Footer",
            props: {
              id: makeBlockId("Footer", 8),
              businessName: "vihaan.kernel",
              tagline: "Bengaluru · High-Throughput AI Systems",
              background: "#060A09",
              textColor: "#ECFDF5",
              hidden: false,
            },
          },
        ],
      },
    },
    {
      id: "tpl-portfolio-aurora",
      slug: "portfolio-aurora",
      name: "Aurora Creative Technologist",
      category: "portfolio",
      description:
        "React Bits Aurora mesh & BlurText portfolio on dark zinc with 3D tilt card, velocity marquee, spotlight showcase, and scroll-scrubbed reel.",
      specialSections: [
        "Aurora 3D tilt hero",
        "Velocity stack marquee",
        "Spotlight bento cards",
        "Scroll-scrubbed showcase",
        "Parallax lookbook",
      ],
      thumbnail:
        "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=900&q=80",
      theme: {
        ...DEFAULT_THEME,
        primaryColor: "#160F24",
        accentColor: "#D946EF",
        bgColor: "#0B0714",
        surfaceColor: "#160F24",
        textColor: "#FAFAFA",
        fontPair: "bricolage-inter",
      },
      defaultBusinessInfo: {
        businessName: "Zoya Siddiqui — Motion & UI Engineer",
        tagline: "Interactive web experiences, WebGL shaders & 60fps design systems",
        category: "portfolio",
        phone: "+91 98330 11992",
        whatsapp: "919833011992",
        email: "zoya@auroramotion.in",
        address: "Lower Parel, Mumbai",
        city: "Mumbai",
        mapUrl: "https://maps.google.com/?q=Lower+Parel+Mumbai",
        upiId: "zoyamotion@upi",
        timings: "Mon-Fri · Booking interactive product launches",
        leadName: "Zoya Siddiqui",
        leadRole: "Design Engineer & Motion Lead",
        heroImage:
          "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
        galleryImages: [
          "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=800&q=80",
        ],
        servicesText:
          "Interactive Launch Website|₹55,000|Custom Motion choreography, scroll storytelling & mobile speed\nDesign System + React Kit|₹45,000|Accessible Tailwind + Motion component library\nProduct Prototype Sprint|₹25,000|Coded interactive React prototype in 5 days\nMotion Direction Audit|₹15,000|Micro-interaction polish for SaaS apps",
      },
      data: {
        root: { props: { title: "Zoya Siddiqui — Motion & UI Engineer" } },
        content: [
          {
            type: "Navbar",
            props: {
              id: makeBlockId("Navbar", 1),
              brandName: "ZOYA.LAB",
              ctaText: "Book Launch",
              ctaHref: "#contact",
              sticky: true,
              links: [
                { label: "Experiments", href: "#highlights" },
                { label: "Motion Reel", href: "#scroll-reel" },
                { label: "Gallery", href: "#gallery" },
                { label: "Rates", href: "#services" },
              ],
              background: "#09090B",
              textColor: "#FAFAFA",
              hidden: false,
            },
          },
          {
            type: "Hero",
            props: {
              id: makeBlockId("Hero", 2),
              layout: "aurora-kinetic",
              badge: "Creative Engineering · 60fps Motion",
              title: "Interfaces that respond with weight, light, and rhythm",
              subtitle:
                "Bridging brand direction and React code to build memorable launch sites and tactile micro-interactions.",
              buttonText: "Message on WhatsApp",
              buttonHref: "https://wa.me/919833011992",
              secondaryText: "Explore Motion Reel",
              secondaryHref: "#gallery",
              background: "#09090B",
              textColor: "#FAFAFA",
              imageUrl:
                "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1400&q=80",
              stats: [
                { value: "60 fps", label: "GPU transforms" },
                { value: "25+", label: "Launches shipped" },
                { value: "98", label: "Lighthouse score" },
              ],
              hidden: false,
            },
          },
          {
            type: "VelocityMarquee",
            props: {
              id: makeBlockId("VelocityMarquee", 3),
              eyebrow: "Motion Stack",
              speed: 20,
              items: [
                { text: "Motion Spring Physics" },
                { text: "React 19" },
                { text: "Interactive Shaders" },
                { text: "21st.dev Patterns" },
                { text: "Responsive Design" },
              ],
              background: "#18181B",
              textColor: "#FAFAFA",
              hidden: false,
            },
          },
          {
            type: "SpotlightBento",
            props: {
              id: makeBlockId("SpotlightBento", 4),
              eyebrow: "Interactive Lab",
              heading: "Crafted for feel and conversion",
              subheading: "Every micro-interaction earns its frame rate.",
              cards: [
                {
                  tag: "Featured System",
                  title: "Fintech Launch Flagship",
                  metric: "+44% signups",
                  description:
                    "Scroll-choreographed onboarding story with interactive UPI fee sliders.",
                },
                {
                  tag: "Component Kit",
                  title: "Bento & Spotlight UI Kit",
                  metric: "32 blocks",
                  description:
                    "Accessible keyboard navigation paired with reduced-motion fallbacks.",
                },
                {
                  tag: "Prototyping",
                  title: "Live Code Beats Static Mockups",
                  metric: "5-day sprint",
                  description:
                    "Stakeholders test real gestures on phones before engineering scale-up.",
                },
              ],
              background: "#09090B",
              textColor: "#FAFAFA",
              animation: "blur-rise",
              hidden: false,
            },
          },
          {
            type: "ScrollReel",
            props: {
              id: makeBlockId("ScrollReel", 5),
              eyebrow: "Motion Studies",
              heading: "Scroll-linked storytelling",
              background: "#18181B",
              textColor: "#FAFAFA",
              frames: [
                {
                  label: "01 · Tactile Hover Physics",
                  headline: "Spring curves calibrated for touch and cursor",
                  caption: "Lightweight CSS & GPU-composited transforms on every screen size.",
                  imageUrl:
                    "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
                },
                {
                  label: "02 · Editorial Typography",
                  headline: "Kinetic hierarchy that guides the eye",
                  caption: "Accessible contrast and automatic reduced-motion fallbacks built in.",
                  imageUrl:
                    "https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=1200&q=80",
                },
              ],
              hidden: false,
            },
          },
          {
            type: "Gallery",
            props: {
              id: makeBlockId("Gallery", 6),
              heading: "Visual Frames",
              subheading: "Selected motion stills and interface studies.",
              layout: "parallax",
              images: [
                {
                  url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
                  caption: "Aurora Shader Exploration",
                },
                {
                  url: "https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=800&q=80",
                  caption: "Design Token Playground",
                },
                {
                  url: "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=800&q=80",
                  caption: "Mobile Checkout Flow",
                },
              ],
              background: "#09090B",
              textColor: "#FAFAFA",
              hidden: false,
            },
          },
          {
            type: "Services",
            props: {
              id: makeBlockId("Services", 7),
              eyebrow: "Packages",
              heading: "Collaboration Models",
              subheading: "Fixed pricing for product teams and studios.",
              layout: "bento",
              items: [
                {
                  title: "Interactive Launch Website",
                  description: "Custom Motion choreography, scroll storytelling & mobile speed.",
                  price: "₹55,000",
                },
                {
                  title: "Design System + React Kit",
                  description: "Accessible Tailwind + Motion component library.",
                  price: "₹45,000",
                },
                {
                  title: "Product Prototype Sprint",
                  description: "Coded interactive React prototype in 5 days.",
                  price: "₹25,000",
                },
              ],
              background: "#18181B",
              textColor: "#FAFAFA",
              hidden: false,
            },
          },
          {
            type: "Contact",
            props: {
              id: makeBlockId("Contact", 8),
              heading: "Start Something Tactile",
              subheading: "Share your launch date and Figma link.",
              phone: "+91 98330 11992",
              whatsapp: "919833011992",
              address: "Lower Parel, Mumbai",
              mapUrl: "https://maps.google.com/?q=Lower+Parel+Mumbai",
              upiId: "zoyamotion@upi",
              ctaLabel: "Send Launch Brief",
              background: "#09090B",
              textColor: "#FAFAFA",
              hidden: false,
            },
          },
          {
            type: "Footer",
            props: {
              id: makeBlockId("Footer", 9),
              businessName: "ZOYA.LAB",
              tagline: "Mumbai · Creative Technologist & Motion Studio",
              background: "#18181B",
              textColor: "#FAFAFA",
              hidden: false,
            },
          },
        ],
      },
    },
    {
      id: "tpl-portfolio-kinetic",
      slug: "portfolio-kinetic",
      name: "Kinetic Motion & Product Agency",
      category: "portfolio",
      description:
        "21st.dev light editorial agency style on warm ivory paper with cobalt blue accents, Aurora 3D hero, marquee ribbon, spotlight cases, and scroll timeline.",
      specialSections: [
        "Light Aurora 3D hero",
        "Client ticker ribbon",
        "Spotlight case studies",
        "Scroll-linked sprint roadmap",
        "FAQ & brief",
      ],
      thumbnail:
        "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=900&q=80",
      theme: {
        ...DEFAULT_THEME,
        primaryColor: "#0F172A",
        accentColor: "#2563EB",
        bgColor: "#FFFFFF",
        surfaceColor: "#F8FAFC",
        textColor: "#0F172A",
        fontPair: "swiss-grotesk",
      },
      defaultBusinessInfo: {
        businessName: "Northstar Digital — Product & Brand Studio",
        tagline: "High-converting websites, design systems & growth sprints for modern companies",
        category: "portfolio",
        phone: "+91 98100 44221",
        whatsapp: "919810044221",
        email: "hello@northstardigital.in",
        address: "Cyber Hub, Gurugram",
        city: "Gurugram",
        mapUrl: "https://maps.google.com/?q=Cyber+Hub+Gurugram",
        upiId: "northstar@upi",
        timings: "Mon-Fri: 10:00 AM - 7:00 PM IST",
        leadName: "Anirudh Khanna",
        leadRole: "Managing Partner",
        heroImage:
          "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=80",
        galleryImages: [
          "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
        ],
        servicesText:
          "Flagship Website Redesign|₹90,000|Research, copywriting, UI design & Next.js build\nBrand Identity Refresh|₹45,000|Logo system, typography, pitch deck & social kit\nConversion Rate Sprint|₹30,000|Landing page experiments & funnel analytics\nMonthly Growth Partner|₹50,000/mo|Dedicated senior design + engineering pod",
      },
      data: {
        root: { props: { title: "Northstar Digital — Product & Brand Studio" } },
        content: [
          {
            type: "Navbar",
            props: {
              id: makeBlockId("Navbar", 1),
              brandName: "NORTHSTAR",
              ctaText: "Book Discovery",
              ctaHref: "#contact",
              sticky: true,
              links: [
                { label: "Results", href: "#highlights" },
                { label: "Process", href: "#journey" },
                { label: "Packages", href: "#services" },
                { label: "FAQ", href: "#faq" },
              ],
              background: "#FFFDF7",
              textColor: "#0F172A",
              hidden: false,
            },
          },
          {
            type: "Hero",
            props: {
              id: makeBlockId("Hero", 2),
              layout: "aurora-kinetic",
              badge: "Gurugram · Senior Product Studio",
              title: "We turn ambitious brands into category leaders online",
              subtitle:
                "Senior product strategists and engineers shipping crisp marketing sites and web apps in focused 2-week sprints.",
              buttonText: "Chat on WhatsApp",
              buttonHref: "https://wa.me/919810044221",
              secondaryText: "See Sprint Process",
              secondaryHref: "#services",
              background: "#FFFDF7",
              textColor: "#0F172A",
              imageUrl:
                "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1400&q=80",
              stats: [
                { value: "3.1x", label: "Avg conversion lift" },
                { value: "50+", label: "Teams served" },
                { value: "14 days", label: "First live release" },
              ],
              hidden: false,
            },
          },
          {
            type: "VelocityMarquee",
            props: {
              id: makeBlockId("VelocityMarquee", 3),
              eyebrow: "Trusted Across Industries",
              speed: 25,
              items: [
                { text: "FinTech Platforms" },
                { text: "Healthcare Networks" },
                { text: "D2C Consumer Brands" },
                { text: "B2B SaaS" },
                { text: "Architecture Studios" },
              ],
              background: "#FFFFFF",
              textColor: "#0F172A",
              hidden: false,
            },
          },
          {
            type: "SpotlightBento",
            props: {
              id: makeBlockId("SpotlightBento", 4),
              eyebrow: "Case Impact",
              heading: "Outcomes backed by numbers",
              subheading: "Transparent metrics across our recent partner launches.",
              cards: [
                {
                  tag: "Featured Launch",
                  title: "Series A FinTech Rebrand & Web Platform",
                  metric: "3.1x inbound",
                  description:
                    "Unified 4 product lines into one interactive storytelling experience.",
                },
                {
                  tag: "Healthcare",
                  title: "Multi-City Dental Booking Portal",
                  metric: "< 0.8s LCP",
                  description:
                    "Mobile-first patient intake reducing appointment drop-offs.",
                },
                {
                  tag: "SaaS",
                  title: "Modular Component Library",
                  metric: "40+ templates",
                  description:
                    "Empowered marketing teams to launch campaigns without dev bottlenecks.",
                },
              ],
              background: "#FFFDF7",
              textColor: "#0F172A",
              animation: "slide-skew",
              hidden: false,
            },
          },
          {
            type: "TimelineJourney",
            props: {
              id: makeBlockId("TimelineJourney", 5),
              eyebrow: "Studio Rhythm",
              heading: "A clear two-week sprint from kickoff to live",
              steps: [
                {
                  phase: "Days 1 – 3",
                  title: "Positioning & Wireframe Narrative",
                  description:
                    "Align on customer objections, pricing clarity, and mobile conversion flow.",
                },
                {
                  phase: "Days 4 – 9",
                  title: "Visual Craft & Responsive Motion",
                  description:
                    "Design tokens, animated sections, and full device testing across iOS & Android.",
                },
                {
                  phase: "Days 10 – 14",
                  title: "Performance QA & Custom Domain Launch",
                  description:
                    "SEO metadata, analytics, WhatsApp lead routing, and live handoff.",
                },
              ],
              background: "#FFFFFF",
              textColor: "#0F172A",
              animation: "fade-up",
              hidden: false,
            },
          },
          {
            type: "FAQ",
            props: {
              id: makeBlockId("FAQ", 6),
              heading: "Working With Northstar",
              items: [
                {
                  question: "Can we start with just a flagship landing page?",
                  answer:
                    "Yes. Most partners kick off with a 2-week landing + lead flow sprint before expanding.",
                },
                {
                  question: "Do you handle copywriting and imagery too?",
                  answer:
                    "Yes—every sprint includes messaging structure, headline drafts, and visual curation.",
                },
              ],
              background: "#FFFDF7",
              textColor: "#0F172A",
              hidden: false,
            },
          },
          {
            type: "Contact",
            props: {
              id: makeBlockId("Contact", 7),
              heading: "Book a Discovery Call",
              subheading: "Tell us what you're launching this quarter.",
              phone: "+91 98100 44221",
              whatsapp: "919810044221",
              address: "Cyber Hub, Gurugram",
              mapUrl: "https://maps.google.com/?q=Cyber+Hub+Gurugram",
              upiId: "northstar@upi",
              ctaLabel: "Request Proposal",
              background: "#FFFFFF",
              textColor: "#0F172A",
              hidden: false,
            },
          },
          {
            type: "Footer",
            props: {
              id: makeBlockId("Footer", 8),
              businessName: "Northstar Digital",
              tagline: "Gurugram · Senior Product & Brand Studio",
              background: "#1E3A8A",
              textColor: "#FFFFFF",
              hidden: false,
            },
          },
        ],
      },
    },
    {
      id: "tpl-clinic-aura",
      slug: "clinic-aura",
      name: "Lumina Aura Wellness Clinic",
      category: "clinic",
      description:
        "Animated Aqua & Teal wellness clinic template with Aurora 3D hero, spotlight care pillars, scroll-scrubbed patient journey, and OPD timings.",
      specialSections: [
        "Aurora wellness hero",
        "Spotlight care pillars",
        "Patient visit timeline",
        "Bento treatment pricing",
        "OPD timings & booking",
      ],
      thumbnail:
        "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=900&q=80",
      theme: {
        ...DEFAULT_THEME,
        primaryColor: "#1E3A8A",
        accentColor: "#06B6D4",
        bgColor: "#EFF6FF",
        surfaceColor: "#FFFFFF",
        textColor: "#0F172A",
        fontPair: "swiss-grotesk",
      },
      defaultBusinessInfo: {
        businessName: "Lumina Dental, Skin & Wellness Clinic",
        tagline: "Preventive dentistry, dermatology & calm family care in Jubilee Hills, Hyderabad",
        category: "clinic",
        phone: "+91 98490 33221",
        whatsapp: "919849033221",
        email: "care@luminaclinic.in",
        address: "Road No. 36, Jubilee Hills, Hyderabad",
        city: "Hyderabad",
        mapUrl: "https://maps.google.com/?q=Jubilee+Hills+Hyderabad",
        upiId: "luminaclinic@upi",
        timings: "Mon-Sat: 10:00 AM - 8:00 PM | Sun: 10:30 AM - 1:30 PM",
        leadName: "Dr. Kavya Reddy, MDS",
        leadRole: "Clinical Director & Cosmetic Dentist",
        heroImage:
          "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=80",
        galleryImages: [
          "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80",
        ],
        servicesText:
          "3D Digital Smile Assessment|₹600|Intraoral scan & zero-radiation treatment plan\nPain-Free Laser Cleaning|₹1,200|Guided biofilm therapy with enamel polish\nDermatology Skin Consult|₹700|Acne, pigmentation & preventive barrier care\nClear Aligners Consultation|₹1,000|Full digital orthodontic simulation",
      },
      data: {
        root: { props: { title: "Lumina Dental, Skin & Wellness Clinic" } },
        content: [
          {
            type: "Navbar",
            props: {
              id: makeBlockId("Navbar", 1),
              brandName: "Lumina Care",
              ctaText: "Book Slot",
              ctaHref: "#contact",
              sticky: true,
              links: [
                { label: "Care Pillars", href: "#highlights" },
                { label: "Visit Flow", href: "#journey" },
                { label: "Treatments", href: "#services" },
                { label: "Timings", href: "#timings" },
              ],
              background: "#F0FDFA",
              textColor: "#0F172A",
              hidden: false,
            },
          },
          {
            type: "Hero",
            props: {
              id: makeBlockId("Hero", 2),
              layout: "aurora-kinetic",
              badge: "Jubilee Hills · Pain-Free Modern Care",
              title: "Calm dentistry & skin care built around patient comfort",
              subtitle:
                "Digital 3D diagnostics, transparent treatment estimates, and gentle specialists who explain every option clearly.",
              buttonText: "Book via WhatsApp",
              buttonHref: "https://wa.me/919849033221",
              secondaryText: "Call Clinic Desk",
              secondaryHref: "tel:+919849033221",
              background: "#F0FDFA",
              textColor: "#0F172A",
              imageUrl:
                "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1400&q=80",
              stats: [
                { value: "4.9★", label: "2,100+ patient reviews" },
                { value: "10 min", label: "Max wait time" },
                { value: "100%", label: "Digital sterilization" },
              ],
              hidden: false,
            },
          },
          {
            type: "SpotlightBento",
            props: {
              id: makeBlockId("SpotlightBento", 3),
              eyebrow: "Why Families Trust Lumina",
              heading: "Modern diagnostics, zero anxiety",
              subheading: "Hospital hygiene standards inside a serene neighbourhood clinic.",
              cards: [
                {
                  tag: "Featured Tech",
                  title: "3D Intraoral Scanning & Preview",
                  metric: "Zero messy moulds",
                  description:
                    "See your teeth and smile simulation in real time on screen before deciding.",
                },
                {
                  tag: "Hygiene",
                  title: "Class-B Autoclave Protocol",
                  metric: "Sealed pouches",
                  description:
                    "Every instrument pack is opened in front of the patient at chairside.",
                },
                {
                  tag: "Transparency",
                  title: "Written Estimate Before Treatment",
                  metric: "No surprises",
                  description:
                    "Exact itemized costs shared upfront on WhatsApp with UPI & card receipts.",
                },
              ],
              background: "#FFFFFF",
              textColor: "#0F172A",
              animation: "blur-rise",
              hidden: false,
            },
          },
          {
            type: "TimelineJourney",
            props: {
              id: makeBlockId("TimelineJourney", 4),
              eyebrow: "Your First Visit",
              heading: "What happens in 30 calm minutes",
              steps: [
                {
                  phase: "Step 01",
                  title: "Quick WhatsApp Check-In",
                  description:
                    "Confirm your preferred morning or evening token with zero reception paperwork.",
                },
                {
                  phase: "Step 02",
                  title: "Visual Scan & Honest Discussion",
                  description:
                    "Review high-res intraoral scans with Dr. Kavya so every recommendation makes sense.",
                },
                {
                  phase: "Step 03",
                  title: "Gentle Care & Follow-Up Plan",
                  description:
                    "Pain-managed care and clear home-routine reminders sent straight to your phone.",
                },
              ],
              background: "#F0FDFA",
              textColor: "#0F172A",
              animation: "fade-up",
              hidden: false,
            },
          },
          {
            type: "Services",
            props: {
              id: makeBlockId("Services", 5),
              eyebrow: "Treatment Menu",
              heading: "Popular Consultations",
              subheading: "Transparent pricing with diagnostic scan clarity.",
              layout: "bento",
              items: [
                {
                  title: "3D Digital Smile Assessment",
                  description: "Intraoral scan & zero-radiation treatment plan.",
                  price: "₹600",
                },
                {
                  title: "Pain-Free Laser Cleaning",
                  description: "Guided biofilm therapy with enamel polish.",
                  price: "₹1,200",
                },
                {
                  title: "Dermatology Skin Consult",
                  description: "Acne, pigmentation & preventive barrier care.",
                  price: "₹700",
                },
              ],
              background: "#FFFFFF",
              textColor: "#0F172A",
              hidden: false,
            },
          },
          {
            type: "Timings",
            props: {
              id: makeBlockId("Timings", 6),
              heading: "OPD Hours",
              note: "Same-day emergency pain relief slots reserved daily.",
              slots: [
                { day: "Monday – Saturday", hours: "10:00 AM – 8:00 PM" },
                { day: "Sunday", hours: "10:30 AM – 1:30 PM" },
              ],
              background: "#F0FDFA",
              textColor: "#0F172A",
              hidden: false,
            },
          },
          {
            type: "Contact",
            props: {
              id: makeBlockId("Contact", 7),
              heading: "Schedule Your Visit",
              subheading: "Book in 1 minute via WhatsApp or the form below.",
              phone: "+91 98490 33221",
              whatsapp: "919849033221",
              address: "Road No. 36, Jubilee Hills, Hyderabad",
              mapUrl: "https://maps.google.com/?q=Jubilee+Hills+Hyderabad",
              upiId: "luminaclinic@upi",
              ctaLabel: "Confirm Slot Request",
              background: "#FFFFFF",
              textColor: "#0F172A",
              hidden: false,
            },
          },
          {
            type: "Footer",
            props: {
              id: makeBlockId("Footer", 8),
              businessName: "Lumina Dental & Wellness",
              tagline: "Jubilee Hills, Hyderabad · +91 98490 33221",
              background: "#0F766E",
              textColor: "#F0FDFA",
              hidden: false,
            },
          },
        ],
      },
    },
    {
      id: "tpl-medical-247",
      slug: "medical-247",
      name: "Care 24x7 Smart Pharmacy",
      category: "medical-store",
      description:
        "Built on the 8pt grid & 60-30-10 palette with an interactive Three.js 3D card Hero, GSAP Night-to-Morning scroll, and instant WhatsApp medicine selector.",
      specialSections: [
        "Three.js 3D Hero",
        "GSAP Night-to-Morning",
        "Micro-interaction Rx deck",
        "Store timings",
        "UPI QR & Contact",
      ],
      thumbnail:
        "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=900&q=80",
      theme: {
        ...DEFAULT_THEME,
        primaryColor: "#0F1D2C",
        accentColor: "#14B8A6",
        bgColor: "#071019",
        surfaceColor: "#0F1D2C",
        textColor: "#F0FDFA",
        fontPair: "cyber-mono",
      },
      defaultBusinessInfo: {
        businessName: "Care24x7 Neighbourhood Pharmacy",
        tagline: "Verified medicines, cold-chain insulin & 30-min home delivery round the clock",
        category: "medical-store",
        phone: "+91 98220 77881",
        whatsapp: "919822077881",
        email: "orders@care247rx.in",
        address: "FC Road, Shivajinagar, Pune",
        city: "Pune",
        mapUrl: "https://maps.google.com/?q=FC+Road+Pune",
        upiId: "care247@upi",
        timings: "Open 24 Hours · All 7 Days | Emergency Night Window Active",
        leadName: "Ramesh Kulkarni, B.Pharm",
        leadRole: "Registered Pharmacist",
        heroImage:
          "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=1200&q=80",
        galleryImages: [
          "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80",
        ],
        servicesText:
          "Prescription Refill (WhatsApp Photo)|₹0 Delivery|Send Rx slip photo for genuine batch-checked strips\nCold-Chain Insulin & Vaccines|In Stock|2-8°C medical storage with insulated delivery\nBP, Sugar & Nebulizer Devices|15% Off MRP|calibrated glucometers, cuffs & strips\nSenior Citizen Monthly Refill|Auto Reminder|Sorted weekly packs with GST bill",
      },
      data: {
        root: { props: { title: "Care24x7 Neighbourhood Pharmacy" } },
        content: [
          {
            type: "Navbar",
            props: {
              id: makeBlockId("Navbar", 1),
              brandName: "Care24x7 Rx",
              ctaText: "Send Rx on WhatsApp",
              ctaHref: "#contact",
              sticky: true,
              links: [
                { label: "Night to Day", href: "#daybreak" },
                { label: "Catalogue", href: "#micro" },
                { label: "Hours", href: "#timings" },
                { label: "Order", href: "#contact" },
              ],
              background: "#071019",
              textColor: "#F0FDFA",
              hidden: false,
            },
          },
          {
            type: "Hero",
            props: {
              id: makeBlockId("Hero", 2),
              layout: "three-cards",
              badge: "Pune · 24x7 Licensed Pharmacy",
              title: "Trusted medicines at your doorstep in 30 minutes",
              subtitle:
                "Upload your prescription photo on WhatsApp—genuine batch-verified strips, cold-chain care, and instant UPI billing.",
              buttonText: "Order on WhatsApp",
              buttonHref: "https://wa.me/919822077881",
              secondaryText: "Call Counter",
              secondaryHref: "tel:+919822077881",
              background: "#071019",
              textColor: "#F0FDFA",
              imageUrl:
                "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=1400&q=80",
              stats: [
                { value: "24/7", label: "Night counter open" },
                { value: "30 min", label: "Local dispatch" },
                { value: "100%", label: "GST batch bill" },
              ],
              hidden: false,
            },
          },
          {
            type: "DaybreakScroll",
            props: {
              id: makeBlockId("DaybreakScroll", 3),
              eyebrow: "24x7 Care · Night to Morning",
              nightTitle: "2:00 AM fever or urgent inhaler? We stay open.",
              nightCaption:
                "Night pharmacist on duty for urgent prescriptions, nebulizers, and hospital essentials.",
              dawnTitle: "6:00 AM cold-chain & diabetic stock sorted",
              dawnCaption:
                "Overnight WhatsApp refill slips are packed and verified before morning tea.",
              morningTitle: "9:00 AM full counter & same-hour family delivery",
              morningCaption:
                "Walk in on FC Road or pay by UPI QR on delivery—zero counterfeit risk.",
              ctaText: "Message Night / Day Counter",
              ctaHref: "https://wa.me/919822077881",
              background: "#070B18",
              textColor: "#F8FAFC",
              hidden: false,
            },
          },
          {
            type: "MicroDeck",
            props: {
              id: makeBlockId("MicroDeck", 4),
              eyebrow: "Interactive Pharmacy",
              heading: "Select essentials & enquire in one tap",
              subheading: "Every tap gives instant selection feedback and opens a pre-filled WhatsApp slip.",
              whatsapp: "919822077881",
              items: [
                {
                  category: "Prescriptions",
                  title: "Prescription Refill via Photo",
                  price: "Free Delivery",
                  details: "Genuine batch-verified tablets & syrups billed with GST.",
                },
                {
                  category: "Devices",
                  title: "Digital BP & Glucometer Kit",
                  price: "15% Off MRP",
                  details: "Includes warranty card and spare lancet pack.",
                },
                {
                  category: "Diabetes",
                  title: "Cold-Chain Insulin Pen Refill",
                  price: "2-8°C Pack",
                  details: "Sent with ice gel pouch and batch expiry check.",
                },
                {
                  category: "Care",
                  title: "Senior Monthly Medicine Organizer",
                  price: "Weekly Packs",
                  details: "Pre-sorted morning/night strips with WhatsApp reminder.",
                },
              ],
              background: "#0F1D2C",
              textColor: "#F0FDFA",
              hidden: false,
            },
          },
          {
            type: "Timings",
            props: {
              id: makeBlockId("Timings", 5),
              heading: "Counter & Delivery Hours",
              note: "Emergency night window operates seamlessly from 11 PM to 7 AM.",
              slots: [
                { day: "Monday – Sunday", hours: "Open 24 Hours" },
                { day: "Home Delivery", hours: "8:00 AM – 11:00 PM (Emergency till 2 AM)" },
              ],
              background: "#071019",
              textColor: "#F0FDFA",
              hidden: false,
            },
          },
          {
            type: "Contact",
            props: {
              id: makeBlockId("Contact", 6),
              heading: "Send Your Prescription",
              subheading: "WhatsApp your doctor's slip or visit our FC Road counter.",
              phone: "+91 98220 77881",
              whatsapp: "919822077881",
              address: "FC Road, Shivajinagar, Pune",
              mapUrl: "https://maps.google.com/?q=FC+Road+Pune",
              upiId: "care247@upi",
              ctaLabel: "Request Medicine Availability",
              background: "#0F1D2C",
              textColor: "#F0FDFA",
              hidden: false,
            },
          },
          {
            type: "Footer",
            props: {
              id: makeBlockId("Footer", 7),
              layout: "studio",
              businessName: "Care24x7 Pharmacy",
              tagline: "Licensed Chemist · FC Road, Pune",
              ctaText: "Send Rx Now",
              ctaHref: "https://wa.me/919822077881",
              background: "#040A10",
              textColor: "#F0FDFA",
              hidden: false,
            },
          },
        ],
      },
    },
    {
      id: "tpl-cafe-daybreak",
      slug: "cafe-daybreak",
      name: "Daybreak Craft Bakery & Brunch",
      category: "cafe",
      description:
        "Warm 60-30-10 bakery template featuring Three.js 3D cards Hero, GSAP Night-to-Morning oven scroll story, and interactive pastry selector.",
      specialSections: [
        "Three.js 3D Hero",
        "GSAP Night-to-Morning oven story",
        "Micro-interaction pastry deck",
        "Bakery gallery",
        "Table booking",
      ],
      thumbnail:
        "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=80",
      theme: {
        ...DEFAULT_THEME,
        primaryColor: "#451A03",
        accentColor: "#F59E0B",
        bgColor: "#FFFBEB",
        surfaceColor: "#FFFFFF",
        textColor: "#451A03",
        fontPair: "bricolage-inter",
      },
      defaultBusinessInfo: {
        businessName: "Daybreak Sourdough & Brunch Bar",
        tagline: "Wood-fired croissants, filter kaapi & sunlit courtyard brunch from 7 AM",
        category: "cafe",
        phone: "+91 98452 66119",
        whatsapp: "919845266119",
        email: "bake@daybreakcafe.in",
        address: "100 Feet Road, Indiranagar, Bengaluru",
        city: "Bengaluru",
        mapUrl: "https://maps.google.com/?q=Indiranagar+Bengaluru",
        upiId: "daybreak@upi",
        timings: "Daily: 7:00 AM - 10:00 PM | Morning Bakes at 7:00 AM Sharp",
        leadName: "Chef Tara Menon",
        leadRole: "Head Baker & Founder",
        heroImage:
          "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80",
        galleryImages: [
          "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
        ],
        servicesText:
          "48-Hour Country Sourdough|₹290|Crackling blistered crust baked at 6 AM\nCardamom Butter Croissant|₹180|Laminated French butter & crushed Malabar cardamom\nEstate Cold Brew Tonic|₹210|20-hour Chikmagalur steep over orange peel\nWeekend Brunch Platter|₹480|Avocado toast, poached eggs & sourdough",
      },
      data: {
        root: { props: { title: "Daybreak Sourdough & Brunch Bar" } },
        content: [
          {
            type: "Navbar",
            props: {
              id: makeBlockId("Navbar", 1),
              brandName: "Daybreak",
              ctaText: "Reserve Table",
              ctaHref: "#contact",
              sticky: true,
              links: [
                { label: "Bake Story", href: "#daybreak" },
                { label: "Menu", href: "#micro" },
                { label: "Gallery", href: "#gallery" },
                { label: "Hours", href: "#timings" },
              ],
              background: "#FBF7EE",
              textColor: "#1C1917",
              hidden: false,
            },
          },
          {
            type: "Hero",
            props: {
              id: makeBlockId("Hero", 2),
              layout: "three-cards",
              badge: "Indiranagar · 7 AM Fresh Bakes",
              title: "Warm sourdough & estate coffee crafted before sunrise",
              subtitle:
                "Naturally leavened loaves, flaky laminated pastries, and sunlit garden tables for quiet mornings.",
              buttonText: "Pre-Order on WhatsApp",
              buttonHref: "https://wa.me/919845266119",
              secondaryText: "See Morning Menu",
              secondaryHref: "#services",
              background: "#FBF7EE",
              textColor: "#1C1917",
              imageUrl:
                "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1400&q=80",
              stats: [
                { value: "7:00 AM", label: "First warm batch" },
                { value: "48 hrs", label: "Cold fermentation" },
                { value: "4.9★", label: "Local brunch spot" },
              ],
              hidden: false,
            },
          },
          {
            type: "DaybreakScroll",
            props: {
              id: makeBlockId("DaybreakScroll", 3),
              eyebrow: "Inside the Bakery · 3 AM to 9 AM",
              nightTitle: "3:30 AM — Ovens roar while Bengaluru sleeps",
              nightCaption:
                "Dough proofed for 48 hours hits stone decks in quiet darkness.",
              dawnTitle: "5:45 AM — Croissants glaze as the sky turns amber",
              dawnCaption:
                "First cardamom butter pastries come off cooling racks right before dawn.",
              morningTitle: "7:30 AM — Courtyard doors open to warm sun & aroma",
              morningCaption:
                "Fresh filter kaapi, espresso, and toasted tartines served warm all morning.",
              ctaText: "Reserve Breakfast Table",
              ctaHref: "https://wa.me/919845266119",
              background: "#070B18",
              textColor: "#F8FAFC",
              hidden: false,
            },
          },
          {
            type: "MicroDeck",
            props: {
              id: makeBlockId("MicroDeck", 4),
              eyebrow: "Daily Bakehouse Menu",
              heading: "Tap to reserve warm loaves & coffee",
              subheading: "Select any item to message our pastry counter directly on WhatsApp.",
              whatsapp: "919845266119",
              items: [
                {
                  category: "Loaves",
                  title: "48-Hour Country Sourdough",
                  price: "₹290",
                  details: "Open crumb organic wheat loaf baked at 6 AM.",
                },
                {
                  category: "Pastries",
                  title: "Cardamom Butter Croissant",
                  price: "₹180",
                  details: "Honeycomb lamination with freshly crushed cardamom.",
                },
                {
                  category: "Coffee",
                  title: "Estate Cold Brew Tonic",
                  price: "₹210",
                  details: "Crisp citrus over single-origin Chikmagalur steep.",
                },
                {
                  category: "Brunch",
                  title: "Herb Avocado Tartine",
                  price: "₹420",
                  details: "Thick toasted sourdough, chilli oil & microgreens.",
                },
              ],
              background: "#FFFFFF",
              textColor: "#1C1917",
              hidden: false,
            },
          },
          {
            type: "Timings",
            props: {
              id: makeBlockId("Timings", 5),
              heading: "Bakehouse Timings",
              note: "Pre-order sourdough loaves by WhatsApp before noon so we hold yours.",
              slots: [
                { day: "Monday – Friday", hours: "7:00 AM – 10:00 PM" },
                { day: "Saturday – Sunday", hours: "7:00 AM – 11:00 PM" },
              ],
              background: "#FBF7EE",
              textColor: "#1C1917",
              hidden: false,
            },
          },
          {
            type: "Contact",
            props: {
              id: makeBlockId("Contact", 6),
              heading: "Visit Daybreak",
              subheading: "Book a garden table or pre-reserve celebratory pastry boxes.",
              phone: "+91 98452 66119",
              whatsapp: "919845266119",
              address: "100 Feet Road, Indiranagar, Bengaluru",
              mapUrl: "https://maps.google.com/?q=Indiranagar+Bengaluru",
              upiId: "daybreak@upi",
              ctaLabel: "Reserve Table / Box",
              background: "#FFFFFF",
              textColor: "#1C1917",
              hidden: false,
            },
          },
          {
            type: "Footer",
            props: {
              id: makeBlockId("Footer", 7),
              businessName: "Daybreak Sourdough",
              tagline: "Indiranagar, Bengaluru · Open 7 AM Daily",
              background: "#1C1917",
              textColor: "#FBF7EE",
              hidden: false,
            },
          },
        ],
      },
    },
    {
      id: "tpl-salon-prism",
      slug: "salon-prism",
      name: "Prism Hair & Couture Studio",
      category: "salon",
      description:
        "Modern 60-30-10 pearl-and-magenta studio with Three.js 3D cursor hero, infinite marquee, micro-interaction booking deck, and spotlight rituals.",
      specialSections: [
        "Three.js 3D Hero",
        "Studio marquee ticker",
        "Micro-interaction booking deck",
        "Spotlight signature services",
        "Reviews & Contact",
      ],
      thumbnail:
        "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80",
      theme: {
        ...DEFAULT_THEME,
        primaryColor: "#2E1065",
        accentColor: "#EC4899",
        bgColor: "#F5F3FF",
        surfaceColor: "#FFFFFF",
        textColor: "#2E1065",
        fontPair: "swiss-grotesk",
      },
      defaultBusinessInfo: {
        businessName: "Prism Editorial Hair & Makeup Studio",
        tagline: "Precision cuts, gloss colour & modern bridal styling in Bandra, Mumbai",
        category: "salon",
        phone: "+91 98211 33990",
        whatsapp: "919821133990",
        email: "book@prismstudio.in",
        address: "Pali Hill, Bandra West, Mumbai",
        city: "Mumbai",
        mapUrl: "https://maps.google.com/?q=Pali+Hill+Bandra+Mumbai",
        upiId: "prismstudio@upi",
        timings: "Tue-Sun: 10:30 AM - 8:30 PM | Mon Closed",
        leadName: "Mehek Malhotra",
        leadRole: "Creative Director & Senior Stylist",
        heroImage:
          "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80",
        galleryImages: [
          "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=800&q=80",
        ],
        servicesText:
          "Director Cut & Texture Sculpt|₹1,600|Custom consultation, botanical wash & finish\nGloss Balayage & Olaplex|₹5,500|Ammonia-free tone blended for effortless grow-out\nModern Soft-Glam Makeup|₹6,500|Skin-like radiance for cocktails & shoots\nBridal Couture Trial & Look|₹22,000|Private suite session with hair & draping",
      },
      data: {
        root: { props: { title: "Prism Editorial Hair & Makeup Studio" } },
        content: [
          {
            type: "Navbar",
            props: {
              id: makeBlockId("Navbar", 1),
              brandName: "PRISM STUDIO",
              ctaText: "Book Chair",
              ctaHref: "#contact",
              sticky: true,
              links: [
                { label: "Services", href: "#micro" },
                { label: "Highlights", href: "#highlights" },
                { label: "Reviews", href: "#reviews" },
                { label: "Contact", href: "#contact" },
              ],
              background: "#FAF5FF",
              textColor: "#1E1B4B",
              hidden: false,
            },
          },
          {
            type: "Hero",
            props: {
              id: makeBlockId("Hero", 2),
              layout: "three-cards",
              badge: "Bandra West · Appointment Studio",
              title: "Sculpted hair, glossy colour, effortless confidence",
              subtitle:
                "Senior stylists specializing in low-maintenance colour, curly & wavy textures, and skin-first bridal artistry.",
              buttonText: "Book on WhatsApp",
              buttonHref: "https://wa.me/919821133990",
              secondaryText: "Explore Rate Card",
              secondaryHref: "#services",
              background: "#FAF5FF",
              textColor: "#1E1B4B",
              imageUrl:
                "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1400&q=80",
              stats: [
                { value: "4.9★", label: "Bandra favourites" },
                { value: "Olaplex", label: "Bond-safe colour" },
                { value: "100%", label: "Transparent menu" },
              ],
              hidden: false,
            },
          },
          {
            type: "VelocityMarquee",
            props: {
              id: makeBlockId("VelocityMarquee", 3),
              eyebrow: "Signature Craft",
              speed: 22,
              items: [
                { text: "Precision Texture Cuts" },
                { text: "Lived-In Balayage" },
                { text: "Keratin Gloss" },
                { text: "Curly Hair Specialists" },
                { text: "Bridal Suites" },
              ],
              background: "#1E1B4B",
              textColor: "#FAF5FF",
              hidden: false,
            },
          },
          {
            type: "MicroDeck",
            props: {
              id: makeBlockId("MicroDeck", 4),
              eyebrow: "Interactive Studio Menu",
              heading: "Pick your treatment & confirm in one tap",
              subheading: "Filter by Hair, Colour or Bridal to pre-fill your WhatsApp slot request.",
              whatsapp: "919821133990",
              items: [
                {
                  category: "Hair",
                  title: "Director Cut & Texture Sculpt",
                  price: "₹1,600",
                  details: "Personal face-shape consult, detox wash & blowout.",
                },
                {
                  category: "Colour",
                  title: "Lived-In Gloss Balayage",
                  price: "₹5,500",
                  details: "Ammonia-free seamless ribbons with Olaplex shield.",
                },
                {
                  category: "Bridal",
                  title: "Soft-Glam Event Makeup",
                  price: "₹6,500",
                  details: "Breathable luminous skin finish with hair styling.",
                },
                {
                  category: "Repair",
                  title: "Botanical Scalp & Silk Spa",
                  price: "₹2,100",
                  details: "Steam hydration mask & pressure-point massage.",
                },
              ],
              background: "#FFFFFF",
              textColor: "#1E1B4B",
              hidden: false,
            },
          },
          {
            type: "SpotlightBento",
            props: {
              id: makeBlockId("SpotlightBento", 5),
              eyebrow: "The Prism Standard",
              heading: "Designed for real hair & unhurried visits",
              subheading: "Hover to explore what makes our Bandra studio different.",
              cards: [
                {
                  tag: "Texture Experts",
                  title: "Dry-Cut & Curl Friendly",
                  metric: "All hair types",
                  description:
                    "We shape curls and waves around natural fall rather than fighting them.",
                },
                {
                  tag: "Clean Formulas",
                  title: "Zero Harsh Sulphates",
                  metric: "Bond-protected",
                  description: "Salon care safe for colour-treated and sensitive scalps.",
                },
                {
                  tag: "Privacy",
                  title: "Dedicated Bridal Suite",
                  metric: "By booking",
                  description: "Quiet, sunlit private suite for bridal parties and shoots.",
                },
              ],
              background: "#FAF5FF",
              textColor: "#1E1B4B",
              hidden: false,
            },
          },
          {
            type: "Reviews",
            props: {
              id: makeBlockId("Reviews", 6),
              heading: "Client Love",
              reviews: [
                {
                  author: "Rhea N., Bandra",
                  rating: "5/5",
                  quote:
                    "Best balayage in Mumbai—grew out seamlessly for 5 months without brassiness.",
                },
                {
                  author: "Aanya P., Juhu",
                  rating: "5/5",
                  quote: "They actually listen before picking up the scissors!",
                },
              ],
              background: "#FFFFFF",
              textColor: "#1E1B4B",
              hidden: false,
            },
          },
          {
            type: "Contact",
            props: {
              id: makeBlockId("Contact", 7),
              heading: "Reserve Your Chair",
              subheading: "Send a photo inspiration & preferred day on WhatsApp.",
              phone: "+91 98211 33990",
              whatsapp: "919821133990",
              address: "Pali Hill, Bandra West, Mumbai",
              mapUrl: "https://maps.google.com/?q=Pali+Hill+Bandra+Mumbai",
              upiId: "prismstudio@upi",
              ctaLabel: "Book Studio Slot",
              background: "#FAF5FF",
              textColor: "#1E1B4B",
              hidden: false,
            },
          },
          {
            type: "Footer",
            props: {
              id: makeBlockId("Footer", 8),
              businessName: "Prism Studio",
              tagline: "Pali Hill, Bandra West · +91 98211 33990",
              background: "#1E1B4B",
              textColor: "#FAF5FF",
              hidden: false,
            },
          },
        ],
      },
    },
    {
      id: "tpl-medical-ayurveda",
      slug: "medical-ayurveda",
      name: "Prana Ayurveda & Apothecary",
      category: "medical-store",
      description:
        "Calm 60-30-10 linen-and-olive botanical apothecary featuring Aurora Kinetic hero, scroll-linked healing journey, and WhatsApp herbal catalogue.",
      specialSections: [
        "Aurora botanical hero",
        "Scroll healing journey",
        "Filterable herbal store",
        "FAQ accordion",
        "Vaidya consult contact",
      ],
      thumbnail:
        "https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=900&q=80",
      theme: {
        ...DEFAULT_THEME,
        primaryColor: "#3D2C1D",
        accentColor: "#D97706",
        bgColor: "#F6F1E7",
        surfaceColor: "#FFFFFF",
        textColor: "#3D2C1D",
        fontPair: "luxury-editorial",
      },
      defaultBusinessInfo: {
        businessName: "Prana Ayurveda Pharmacy & Wellness",
        tagline: "Classical Ayurvedic formulations, pulse consultations & pure herbal oils",
        category: "medical-store",
        phone: "+91 94470 55442",
        whatsapp: "919447055442",
        email: "care@pranaayurveda.in",
        address: "MG Road, Kochi",
        city: "Kochi",
        mapUrl: "https://maps.google.com/?q=MG+Road+Kochi",
        upiId: "pranaayurveda@upi",
        timings: "Mon-Sat: 9:00 AM - 8:00 PM | Vaidya OPD 10 AM - 5 PM",
        leadName: "Vaidya Madhavan Menon, BAMS",
        leadRole: "Chief Ayurvedic Physician",
        heroImage:
          "https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=1200&q=80",
        galleryImages: [
          "https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=800&q=80",
        ],
        servicesText:
          "Nadi Pariksha Wellness Consult|₹400|Personal prakriti assessment & diet guide\nKottakal Classical Oils (200ml)|₹320|Joint, hair & restorative herbal tailams\nImmunity Chyawanprash (500g)|₹480|Small-batch forest amla & honey blend\n30-Day Sleep & Stress Kit|₹1,250|Ashwagandha, Brahmi & calming decoction",
      },
      data: {
        root: { props: { title: "Prana Ayurveda Pharmacy & Wellness" } },
        content: [
          {
            type: "Navbar",
            props: {
              id: makeBlockId("Navbar", 1),
              brandName: "Prana Apothecary",
              ctaText: "Ask Vaidya",
              ctaHref: "#contact",
              sticky: true,
              links: [
                { label: "Process", href: "#journey" },
                { label: "Apothecary", href: "#catalogue" },
                { label: "FAQ", href: "#faq" },
                { label: "Contact", href: "#contact" },
              ],
              background: "#F7F4EB",
              textColor: "#1A3628",
              hidden: false,
            },
          },
          {
            type: "Hero",
            props: {
              id: makeBlockId("Hero", 2),
              layout: "aurora-kinetic",
              badge: "Kochi · Authentic Classical Ayurveda",
              title: "Pure botanical formulations, guided by qualified Vaidyas",
              subtitle:
                "Lab-tested classical herbs, cold-pressed oils, and personalized root-cause consultations shipped across India.",
              buttonText: "Consult on WhatsApp",
              buttonHref: "https://wa.me/919447055442",
              secondaryText: "Browse Remedies",
              secondaryHref: "#catalogue",
              background: "#F7F4EB",
              textColor: "#1A3628",
              imageUrl:
                "https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=1400&q=80",
              stats: [
                { value: "40+ yrs", label: "Kerala heritage" },
                { value: "AYUSH", label: "GMP certified" },
                { value: "Zero", label: "Heavy metals" },
              ],
              hidden: false,
            },
          },
          {
            type: "TimelineJourney",
            props: {
              id: makeBlockId("TimelineJourney", 3),
              eyebrow: "Healing Rhythm",
              heading: "How Prana restores balance naturally",
              steps: [
                {
                  phase: "Step 01",
                  title: "Prakriti & Lifestyle Assessment",
                  description:
                    "Speak with Dr. Madhavan in clinic or over video to map digestion, sleep, and dosha balance.",
                },
                {
                  phase: "Step 02",
                  title: "Freshly Dispensed Formulations",
                  description:
                    "GMP-certified kashayams, tailams, and churnas matched strictly to your constitution.",
                },
                {
                  phase: "Step 03",
                  title: "21-Day WhatsApp Follow-Up",
                  description:
                    "Simple kitchen routines and dosage adjustments checked cleanly after 3 weeks.",
                },
              ],
              background: "#FFFFFF",
              textColor: "#1A3628",
              hidden: false,
            },
          },
          {
            type: "MenuOrProducts",
            props: {
              id: makeBlockId("MenuOrProducts", 4),
              heading: "Apothecary & Remedies",
              subheading: "Enquire directly on WhatsApp for doorstep shipping.",
              mode: "catalogue",
              whatsapp: "919447055442",
              items: [
                {
                  category: "Consult",
                  name: "Nadi Pariksha Wellness Consult",
                  price: "₹400",
                  description: "30-minute consultation with customized herbal & diet chart.",
                },
                {
                  category: "Oils",
                  name: "Dhanwantharam Herbal Tailam",
                  price: "₹320",
                  description: "Traditional muscle & joint nourishment oil prepared in Kerala.",
                },
                {
                  category: "Immunity",
                  name: "Forest Amla Chyawanprash",
                  price: "₹480",
                  description: "Slow-cooked classical rasayana in copper vessels.",
                },
                {
                  category: "Wellness Kit",
                  name: "Deep Rest & Stress Support Kit",
                  price: "₹1,250",
                  description: "30-day gentle botanical support without grogginess.",
                },
              ],
              background: "#F7F4EB",
              textColor: "#1A3628",
              hidden: false,
            },
          },
          {
            type: "FAQ",
            props: {
              id: makeBlockId("FAQ", 5),
              heading: "Common Questions",
              items: [
                {
                  question: "Are products AYUSH GMP & lab tested?",
                  answer:
                    "Yes. Every batch undergoes heavy-metal and microbial screening before reaching our shelves.",
                },
                {
                  question: "Do you ship medicines outside Kochi?",
                  answer:
                    "Yes—WhatsApp orders ship within 24 hours across India via tracked courier.",
                },
              ],
              background: "#FFFFFF",
              textColor: "#1A3628",
              hidden: false,
            },
          },
          {
            type: "Contact",
            props: {
              id: makeBlockId("Contact", 6),
              heading: "Visit Prana Apothecary",
              subheading: "Walk into MG Road or send a WhatsApp enquiry to our Vaidya desk.",
              phone: "+91 94470 55442",
              whatsapp: "919447055442",
              address: "MG Road, Kochi",
              mapUrl: "https://maps.google.com/?q=MG+Road+Kochi",
              upiId: "pranaayurveda@upi",
              ctaLabel: "Ask Vaidya / Order",
              background: "#F7F4EB",
              textColor: "#1A3628",
              hidden: false,
            },
          },
          {
            type: "Footer",
            props: {
              id: makeBlockId("Footer", 7),
              businessName: "Prana Ayurveda",
              tagline: "MG Road, Kochi · GMP Certified Apothecary",
              background: "#1A3628",
              textColor: "#F7F4EB",
              hidden: false,
            },
          },
        ],
      },
    },
    {
      id: "tpl-portfolio-cinema",
      slug: "portfolio-cinema",
      name: "Monolith 3D Cinema & Depth",
      category: "portfolio",
      description:
        "Full-bleed low-key Three.js cinema hero with Type in the Scene, optical depth of field, scroll camera dolly, 3D Exploded View architecture, and studio footer.",
      specialSections: [
        "Full-bleed low-key 3D Hero",
        "Type in the Scene & DOF",
        "Scroll Camera Exploded View",
        "GSAP Night-to-Morning",
        "Studio multi-column Footer",
      ],
      thumbnail:
        "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=900&q=80",
      theme: {
        ...DEFAULT_THEME,
        primaryColor: "#101715",
        accentColor: "#F23D2A",
        bgColor: "#060908",
        surfaceColor: "#101715",
        textColor: "#F0E4CC",
        fontPair: "serif-sans",
      },
      defaultBusinessInfo: {
        businessName: "Monolith Studio — 3D & Interactive Brand Lab",
        tagline: "Low-key WebGL experiences, architectural film direction & interactive product launches",
        category: "portfolio",
        phone: "+91 98201 77441",
        whatsapp: "919820177441",
        email: "director@monolith3d.in",
        address: "Worli Sea Face, Mumbai",
        city: "Mumbai",
        mapUrl: "https://maps.google.com/?q=Worli+Mumbai",
        upiId: "monolith@upi",
        timings: "Booking Q1-Q2 Creative Direction & 3D Web Launches",
        leadName: "Raghavendra Rao",
        leadRole: "Creative Director & WebGL Architect",
        heroImage:
          "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
        galleryImages: [
          "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=800&q=80",
        ],
        servicesText:
          "3D Product Launch Experience|₹95,000|Three.js scene, low-key lighting & GSAP scroll camera\nArchitectural Brand Film|₹70,000|4K cinema shoot, exploded product frames & colour grade\nInteractive Design System|₹50,000|Locked 8pt grid & micro-interaction component kit\nCreative Retainer|₹60,000/mo|Ongoing campaign visuals & motion direction",
      },
      data: {
        root: { props: { title: "Monolith Studio — 3D & Interactive Brand Lab" } },
        content: [
          {
            type: "Navbar",
            props: {
              id: makeBlockId("Navbar", 1),
              brandName: "MONOLITH",
              ctaText: "Book Sprint",
              ctaHref: "#contact",
              sticky: true,
              links: [
                { label: "Architecture", href: "#exploded" },
                { label: "Services", href: "#services" },
                { label: "Showcase", href: "#gallery" },
                { label: "Contact", href: "#contact" },
              ],
              background: "#060908",
              textColor: "#F0E4CC",
              hidden: false,
            },
          },
          {
            type: "Hero",
            props: {
              id: makeBlockId("Hero", 2),
              layout: "cinema-dof",
              badge: "Mumbai · Three.js + GSAP Studio",
              sceneWord: "monolith.",
              title: "Interactive websites lit like cinema sets",
              subtitle:
                "Real-time WebGL depth of field, scroll-driven cameras, and tactile micro-interactions crafted for category-leading launches.",
              buttonText: "Chat on WhatsApp",
              buttonHref: "https://wa.me/919820177441",
              secondaryText: "Inspect Stack",
              secondaryHref: "#services",
              background: "#060908",
              textColor: "#F0E4CC",
              imageUrl:
                "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1400&q=80",
              stats: [
                { value: "60fps", label: "WebGL Depth" },
                { value: "8pt", label: "Locked Grid" },
                { value: "3 wks", label: "Launch Sprint" },
              ],
              hidden: false,
            },
          },
          {
            type: "ExplodedView",
            props: {
              id: makeBlockId("ExplodedView", 3),
              eyebrow: "Scroll Camera · Exploded View",
              heading: "Four layers separating cleanly as you scroll",
              subheading:
                "Click any layer plate or scroll down to explore the isometric stack from lighting to conversion.",
              ctaText: "Start a Launch Brief",
              ctaHref: "#contact",
              layers: [
                {
                  tag: "Lighting Rig",
                  title: "Low-Key Three.js Atmosphere",
                  detail: "Warm directional key lights & subtle depth-of-field bokeh.",
                },
                {
                  tag: "Typography",
                  title: "Type Inside the 3D Scene",
                  detail: "Display words layered cleanly behind crisp foreground glass cards.",
                },
                {
                  tag: "Scroll Camera",
                  title: "GSAP ScrollTrigger Choreography",
                  detail: "Continuous scrub camera motion calibrated for desktop & mobile.",
                },
                {
                  tag: "Conversion",
                  title: "Micro-Interactions & WhatsApp Leads",
                  detail: "Instant tactile response on every click plus scannable UPI QR.",
                },
              ],
              background: "#0B110F",
              textColor: "#F0E4CC",
              hidden: false,
            },
          },
          {
            type: "DaybreakScroll",
            props: {
              id: makeBlockId("DaybreakScroll", 4),
              eyebrow: "GSAP ScrollTrigger · Night to Morning",
              nightTitle: "Low-key moody launch atmosphere at dusk",
              nightCaption:
                "Visitors step into dramatic rim-lit contrast with zero visual clutter.",
              dawnTitle: "Golden transition as curiosity builds",
              dawnCaption:
                "ScrollTrigger scrubs sky gradients and typography warmth effortlessly.",
              morningTitle: "Crisp morning clarity right before action",
              morningCaption:
                "By the time they reach your offer, every detail reads clear and trustworthy.",
              ctaText: "Book Your Discovery Call",
              ctaHref: "https://wa.me/919820177441",
              background: "#070B18",
              textColor: "#F8FAFC",
              hidden: false,
            },
          },
          {
            type: "Services",
            props: {
              id: makeBlockId("Services", 5),
              eyebrow: "Studio Scope",
              heading: "Interactive Packages",
              subheading: "Transparent fixed pricing for launches & rebrands.",
              layout: "bento",
              items: [
                {
                  title: "3D Product Launch Experience",
                  description:
                    "Full-bleed Three.js scene, low-key lighting, ScrollTrigger camera & micro-interactions.",
                  price: "₹95,000",
                },
                {
                  title: "Architectural Brand Film",
                  description: "4K cinema shoot, exploded frames & film grade.",
                  price: "₹70,000",
                },
                {
                  title: "Interactive Design System",
                  description: "Locked 8pt grid & animated component library.",
                  price: "₹50,000",
                },
              ],
              background: "#060908",
              textColor: "#F0E4CC",
              hidden: false,
            },
          },
          {
            type: "Contact",
            props: {
              id: makeBlockId("Contact", 6),
              heading: "Start a Studio Brief",
              subheading: "Share your target launch date and moodboard.",
              phone: "+91 98201 77441",
              whatsapp: "919820177441",
              address: "Worli Sea Face, Mumbai",
              mapUrl: "https://maps.google.com/?q=Worli+Mumbai",
              upiId: "monolith@upi",
              ctaLabel: "Send Creative Brief",
              background: "#101715",
              textColor: "#F0E4CC",
              hidden: false,
            },
          },
          {
            type: "Footer",
            props: {
              id: makeBlockId("Footer", 7),
              layout: "studio",
              businessName: "MONOLITH STUDIO",
              tagline: "Worli Sea Face, Mumbai · 3D & Interactive Brand Lab",
              ctaText: "Book Launch Call",
              ctaHref: "#contact",
              background: "#060908",
              textColor: "#F0E4CC",
              hidden: false,
            },
          },
        ],
      },
    },
    {
      id: "tpl-portfolio-motion",
      slug: "portfolio-motion",
      name: "Kinetix Studio — Text Mask & Trail",
      category: "portfolio",
      description:
        "Editorial lime-and-carbon studio with video-inside-letters Text Mask hero, non-stop marquee, mouse Image Trail, sideways horizontal scroll gallery, and View cursor tilt cards.",
      specialSections: [
        "Video Text Mask hero",
        "Mouse Image Trail",
        "Sideways horizontal scroll",
        "3D Tilt + View cursor label",
        "Printed Film Grain",
      ],
      thumbnail:
        "https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=900&q=80",
      theme: {
        ...DEFAULT_THEME,
        primaryColor: "#1C2024",
        accentColor: "#A3E635",
        bgColor: "#111315",
        surfaceColor: "#1A1E22",
        textColor: "#F4F4F5",
        fontPair: "swiss-grotesk",
        grain: true,
      },
      defaultBusinessInfo: {
        businessName: "Kinetix Studio — Interactive Brand Craft",
        tagline: "High-energy creative direction, interactive launches & tactile web products",
        category: "portfolio",
        phone: "+91 98209 88771",
        whatsapp: "919820988771",
        email: "hello@kinetixlab.in",
        address: "Kamala Mills, Lower Parel, Mumbai",
        city: "Mumbai",
        mapUrl: "https://maps.google.com/?q=Lower+Parel+Mumbai",
        upiId: "kinetix@upi",
        timings: "Mon-Fri · Booking Interactive Campaign Launches",
        leadName: "Arjun & Tanya",
        leadRole: "Creative Engineering Duo",
        heroImage:
          "https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=1200&q=80",
        galleryImages: [
          "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=800&q=80",
        ],
        servicesText:
          "Interactive Launch Microsite|₹80,000|Text mask, sideways reels & cursor motion\nBrand Motion Guidelines|₹45,000|Print grain, kinetic type & social templates\n3D Product Configurator|₹1,10,000|WebGL showcase built for D2C launches",
      },
      data: {
        root: { props: { title: "Kinetix Studio — Interactive Brand Craft" } },
        content: [
          {
            type: "Navbar",
            props: {
              id: makeBlockId("Navbar", 1),
              brandName: "KINETIX",
              ctaText: "Start Brief",
              ctaHref: "#contact",
              sticky: true,
              links: [
                { label: "Image Trail", href: "#trail" },
                { label: "Sideways", href: "#sideways" },
                { label: "Tilt Works", href: "#tilt" },
                { label: "Contact", href: "#contact" },
              ],
              background: "#111315",
              textColor: "#F4F4F5",
              hidden: false,
            },
          },
          {
            type: "Hero",
            props: {
              id: makeBlockId("Hero", 2),
              layout: "text-mask",
              badge: "Mumbai · Kinetic Brand Studio",
              sceneWord: "KINETIX",
              title: "Motion-first brand worlds people remember",
              subtitle:
                "Text masks, mouse trails, sideways galleries, and tactile micro-interactions shipped for founders who refuse templates that look flat.",
              buttonText: "Chat on WhatsApp",
              buttonHref: "https://wa.me/919820988771",
              secondaryText: "See Showcase",
              secondaryHref: "#sideways",
              videoUrl:
                "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
              imageUrl:
                "https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=1400&q=80",
              background: "#111315",
              textColor: "#F4F4F5",
              hidden: false,
            },
          },
          {
            type: "VelocityMarquee",
            props: {
              id: makeBlockId("VelocityMarquee", 3),
              eyebrow: "Capabilities",
              speed: 18,
              items: [
                { text: "TEXT MASKS" },
                { text: "SIDEWAYS SCROLL" },
                { text: "IMAGE TRAIL" },
                { text: "TILT CARDS" },
                { text: "PRINT GRAIN" },
              ],
              background: "#1A1E22",
              textColor: "#F4F4F5",
              hidden: false,
            },
          },
          {
            type: "ImageTrail",
            props: {
              id: makeBlockId("ImageTrail", 4),
              eyebrow: "01 · Interactive Canvas",
              heading: "Move your cursor to trail archive frames",
              subheading: "Pictures follow your mouse cleanly, then fade like film.",
              images: [
                {
                  url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=700&q=80",
                },
                {
                  url: "https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=700&q=80",
                },
                {
                  url: "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=700&q=80",
                },
              ],
              background: "#111315",
              textColor: "#F4F4F5",
              hidden: false,
            },
          },
          {
            type: "SidewaysScroll",
            props: {
              id: makeBlockId("SidewaysScroll", 5),
              eyebrow: "02 · Horizontal Track",
              heading: "Scroll down to glide through launches",
              slides: [
                {
                  tag: "Fintech",
                  title: "NeoVault Interactive Launch",
                  caption: "Video-cutout headline and real-time fee calculators.",
                  imageUrl:
                    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
                },
                {
                  tag: "D2C",
                  title: "Kanso Watchmaking Lookbook",
                  caption: "Sideways scroll editorial photography with cursor labels.",
                  imageUrl:
                    "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80",
                },
                {
                  tag: "Audio",
                  title: "Sonics Flagship Microsite",
                  caption: "Scroll-scrubbed studio hardware showcase.",
                  imageUrl:
                    "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=900&q=80",
                },
                {
                  tag: "Design",
                  title: "Atelier Modular Token System",
                  caption: "Locked 8pt spacing with printed film grain aesthetic.",
                  imageUrl:
                    "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=900&q=80",
                },
              ],
              background: "#1A1E22",
              textColor: "#F4F4F5",
              hidden: false,
            },
          },
          {
            type: "TiltCursor",
            props: {
              id: makeBlockId("TiltCursor", 6),
              eyebrow: "03 · Tactile Inspection",
              heading: "Selected studio projects",
              cursorLabel: "View",
              cards: [
                {
                  tag: "Case 01",
                  title: "Aura Fragrance Digital Room",
                  caption: "Hover for 3D cursor tilt & specular highlight.",
                  href: "#contact",
                  imageUrl:
                    "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
                },
                {
                  tag: "Case 02",
                  title: "Pulse Health Design Language",
                  caption: "Clean responsive system tested across devices.",
                  href: "#contact",
                  imageUrl:
                    "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=800&q=80",
                },
                {
                  tag: "Case 03",
                  title: "Monolith Hardware Pre-Order",
                  caption: "Scroll-scrubbed frame transitions & instant lead capture.",
                  href: "#contact",
                  imageUrl:
                    "https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=800&q=80",
                },
              ],
              background: "#111315",
              textColor: "#F4F4F5",
              hidden: false,
            },
          },
          {
            type: "Contact",
            props: {
              id: makeBlockId("Contact", 7),
              heading: "Book Your Launch",
              subheading: "Send a 3-line project brief on WhatsApp or via the form.",
              phone: "+91 98209 88771",
              whatsapp: "919820988771",
              address: "Kamala Mills, Lower Parel, Mumbai",
              mapUrl: "https://maps.google.com/?q=Lower+Parel+Mumbai",
              upiId: "kinetix@upi",
              ctaLabel: "Send Project Scope",
              background: "#1A1E22",
              textColor: "#F4F4F5",
              hidden: false,
            },
          },
          {
            type: "Footer",
            props: {
              id: makeBlockId("Footer", 8),
              layout: "studio",
              businessName: "KINETIX STUDIO",
              tagline: "Kamala Mills, Mumbai · Kinetic Brand Craft",
              ctaText: "Book Sprint",
              ctaHref: "#contact",
              background: "#0B0D0F",
              textColor: "#F4F4F5",
              hidden: false,
            },
          },
        ],
      },
    },
    {
      id: "tpl-salon-editorial",
      slug: "salon-editorial",
      name: "Saffron & Silk — Colour Shift & Stack",
      category: "salon",
      description:
        "Rosewater clay and deep oxblood luxury salon with Video Text Mask hero, Scroll Colour-Shift story, Sticky Stack treatment cards, and printed grain.",
      specialSections: [
        "Video Text Mask hero",
        "Scroll Colour Shift",
        "Sticky Stack treatments",
        "View Look cursor tilt cards",
        "Printed Film Grain",
      ],
      thumbnail:
        "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=900&q=80",
      theme: {
        ...DEFAULT_THEME,
        primaryColor: "#4A1922",
        accentColor: "#B91C1C",
        bgColor: "#F6EBE8",
        surfaceColor: "#FFF9F7",
        textColor: "#2D1117",
        fontPair: "luxury-editorial",
        grain: true,
      },
      defaultBusinessInfo: {
        businessName: "Saffron & Silk Hair Atelier",
        tagline: "Editorial bridal beauty, botanical gloss & organic scalp therapy in Udaipur",
        category: "salon",
        phone: "+91 98290 44118",
        whatsapp: "919829044118",
        email: "atelier@saffronsilk.in",
        address: "Saheli Marg, Panchwati, Udaipur",
        city: "Udaipur",
        mapUrl: "https://maps.google.com/?q=Panchwati+Udaipur",
        upiId: "saffronsilk@upi",
        timings: "Tue-Sun: 10:00 AM - 8:30 PM | Private Bridal Suite",
        leadName: "Ruhani Singhania",
        leadRole: "Founder & Bridal Hair Director",
        heroImage:
          "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=1200&q=80",
        galleryImages: [
          "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80",
        ],
        servicesText:
          "Bridal Hair & Draping Ritual|₹18,500|Custom consultation, flower craft & secure pinning\nSilk Botanical Hair Spa|₹2,200|Warm rosewater & saffron oil scalp therapy\nEditorial Cut & Shine Gloss|₹1,500|Precision shaping with mirror gloss finish",
      },
      data: {
        root: { props: { title: "Saffron & Silk Hair Atelier" } },
        content: [
          {
            type: "Navbar",
            props: {
              id: makeBlockId("Navbar", 1),
              brandName: "Saffron & Silk",
              ctaText: "Book Ritual",
              ctaHref: "#contact",
              sticky: true,
              links: [
                { label: "Story", href: "#colour-shift" },
                { label: "Rituals", href: "#stack" },
                { label: "Lookbook", href: "#tilt" },
                { label: "Visit", href: "#contact" },
              ],
              background: "#4A1922",
              textColor: "#FFF9F7",
              hidden: false,
            },
          },
          {
            type: "Hero",
            props: {
              id: makeBlockId("Hero", 2),
              layout: "text-mask",
              badge: "Udaipur · Heritage Beauty House",
              sceneWord: "SILK",
              title: "Unhurried hair & bridal rituals steeped in craft",
              subtitle:
                "Private garden salon chairs featuring botanical oil infusions, delicate hand-draping, and translucent skin artistry.",
              buttonText: "Reserve on WhatsApp",
              buttonHref: "https://wa.me/919829044118",
              secondaryText: "See Menu",
              secondaryHref: "#stack",
              videoUrl:
                "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
              imageUrl:
                "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=1400&q=80",
              background: "#4A1922",
              textColor: "#FFF9F7",
              hidden: false,
            },
          },
          {
            type: "ColourShift",
            props: {
              id: makeBlockId("ColourShift", 3),
              eyebrow: "Atelier Atmosphere · Scroll Colour Shift",
              stages: [
                {
                  label: "01 · Arrival",
                  heading: "Warm saffron tea & personal hair consultation",
                  body: "Every visit starts unhurried with a consultation around hair porosity, face structure, and your occasion.",
                  bgColor: "#F6EBE8",
                  textColor: "#2D1117",
                },
                {
                  label: "02 · Treatment",
                  heading: "Steam rituals & gentle ammonia-free toning",
                  body: "Pure herbal oils and bond-building masks restore silkiness without heavy silicone coating.",
                  bgColor: "#881337",
                  textColor: "#FFF1F2",
                },
                {
                  label: "03 · Finish",
                  heading: "Photogenic hold built for Udaipur evenings",
                  body: "Lightweight pinning and breathable finishes engineered to glow from pheras through dinner.",
                  bgColor: "#2D1117",
                  textColor: "#FDE68A",
                },
              ],
              background: "#F6EBE8",
              textColor: "#2D1117",
              hidden: false,
            },
          },
          {
            type: "StickyStack",
            props: {
              id: makeBlockId("StickyStack", 4),
              eyebrow: "Layered Care",
              heading: "Signature studio rituals",
              cards: [
                {
                  tag: "Bridal",
                  title: "Bridal Hair & Draping Suite",
                  price: "₹18,500",
                  description:
                    "Full hair styling trial, floral styling, saree/lehenga draping, and backstage touchup kit.",
                },
                {
                  tag: "Scalp Ritual",
                  title: "Silk Botanical Rosewater Spa",
                  price: "₹2,200",
                  description:
                    "60-minute warm oil infusion, acupressure scalp massage, and herbal steam mist.",
                },
                {
                  tag: "Styling",
                  title: "Precision Cut & Mirror Gloss",
                  price: "₹1,500",
                  description:
                    "Tailored haircut finished with botanical serum blow-dry.",
                },
              ],
              background: "#F6EBE8",
              textColor: "#2D1117",
              hidden: false,
            },
          },
          {
            type: "TiltCursor",
            props: {
              id: makeBlockId("TiltCursor", 5),
              eyebrow: "Lookbook",
              heading: "Recent studio transformations",
              cursorLabel: "View Look",
              cards: [
                {
                  tag: "Bridal",
                  title: "Lake Palace Winter Look",
                  caption: "Soft gajra bun & radiant warm complexion.",
                  href: "#contact",
                  imageUrl:
                    "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=800&q=80",
                },
                {
                  tag: "Texture",
                  title: "Natural Curl Hydration",
                  caption: "Botanical mask bringing bounce without frizz.",
                  href: "#contact",
                  imageUrl:
                    "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
                },
                {
                  tag: "Studio",
                  title: "Editorial Wash Lounge",
                  caption: "Sunlit private sanctuary on Saheli Marg.",
                  href: "#contact",
                  imageUrl:
                    "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80",
                },
              ],
              background: "#FFF9F7",
              textColor: "#2D1117",
              hidden: false,
            },
          },
          {
            type: "Contact",
            props: {
              id: makeBlockId("Contact", 6),
              heading: "Book Private Appointment",
              subheading: "Message us with your wedding or salon date.",
              phone: "+91 98290 44118",
              whatsapp: "919829044118",
              address: "Saheli Marg, Panchwati, Udaipur",
              mapUrl: "https://maps.google.com/?q=Panchwati+Udaipur",
              upiId: "saffronsilk@upi",
              ctaLabel: "Request Salon Date",
              background: "#F6EBE8",
              textColor: "#2D1117",
              hidden: false,
            },
          },
          {
            type: "Footer",
            props: {
              id: makeBlockId("Footer", 7),
              businessName: "Saffron & Silk Atelier",
              tagline: "Panchwati, Udaipur · +91 98290 44118",
              background: "#4A1922",
              textColor: "#FFF9F7",
              hidden: false,
            },
          },
        ],
      },
    },
    {
      id: "tpl-cafe-cinema",
      slug: "cafe-cinema",
      name: "Veranda Bistro — Scrub & Sideways",
      category: "cafe",
      description:
        "Warm sand-and-slate bistro featuring scroll-scrubbed kitchen video, sideways dish showcase, sticky stack tasting courses, and colour-shift evening ambiance.",
      specialSections: [
        "Scroll Scrub kitchen reel",
        "Sideways dish gallery",
        "Sticky Stack tasting menu",
        "Colour Shift dining story",
        "Printed grain & Studio Footer",
      ],
      thumbnail:
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
      theme: {
        ...DEFAULT_THEME,
        primaryColor: "#1E293B",
        accentColor: "#D9534F",
        bgColor: "#F5EFE6",
        surfaceColor: "#FFFFFF",
        textColor: "#1E293B",
        fontPair: "serif-sans",
        grain: true,
      },
      defaultBusinessInfo: {
        businessName: "Veranda Seasonal Kitchen & Bar",
        tagline: "Wood-fired small plates, coastal curries & craft sodas in Panjim, Goa",
        category: "cafe",
        phone: "+91 98221 66778",
        whatsapp: "919822166778",
        email: "tables@verandagoa.in",
        address: "Fontainhas Heritage Quarter, Panjim, Goa",
        city: "Goa",
        mapUrl: "https://maps.google.com/?q=Fontainhas+Goa",
        upiId: "verandagoa@upi",
        timings: "Wed-Mon: 12:00 PM - 11:30 PM | Closed Tuesdays",
        leadName: "Chef Kabir & Maya",
        leadRole: "Co-Founders & Culinary Team",
        heroImage:
          "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
        galleryImages: [
          "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
        ],
        servicesText:
          "Chef's Coastal Tasting Menu|₹1,450|5-course seasonal Goan & sourdough tasting\nWood-Fired Kokum Flatbread|₹460|Burnt onion, local cheese & curry leaf oil\nArtisan Kokum Botanical Fizz|₹260|Zero-proof fermented botanical house tonic",
      },
      data: {
        root: { props: { title: "Veranda Seasonal Kitchen & Bar" } },
        content: [
          {
            type: "Navbar",
            props: {
              id: makeBlockId("Navbar", 1),
              brandName: "Veranda Goa",
              ctaText: "Book Table",
              ctaHref: "#contact",
              sticky: true,
              links: [
                { label: "Kitchen Scrub", href: "#scroll-reel" },
                { label: "Dishes", href: "#sideways" },
                { label: "Courses", href: "#stack" },
                { label: "Hours", href: "#timings" },
              ],
              background: "#F5EFE6",
              textColor: "#1E293B",
              hidden: false,
            },
          },
          {
            type: "Hero",
            props: {
              id: makeBlockId("Hero", 2),
              layout: "split",
              badge: "Fontainhas, Goa · Open 12 PM – 11:30 PM",
              title: "Wood-fired seasonal plates in a restored heritage veranda",
              subtitle:
                "Fresh morning catch, fermented kokum tonics, and stone-oven breads cooked live in an open Portuguese courtyard.",
              buttonText: "Reserve on WhatsApp",
              buttonHref: "https://wa.me/919822166778",
              secondaryText: "Call Desk",
              secondaryHref: "tel:+919822166778",
              background: "#1E293B",
              textColor: "#F5EFE6",
              imageUrl:
                "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=80",
              stats: [
                { value: "4.9★", label: "2,400+ diners" },
                { value: "100%", label: "Local coastal produce" },
                { value: "11:30 PM", label: "Kitchen open till" },
              ],
              hidden: false,
            },
          },
          {
            type: "ScrollReel",
            props: {
              id: makeBlockId("ScrollReel", 3),
              eyebrow: "Scroll Video Scrub",
              heading: "The video plays strictly as you scroll",
              videoUrl:
                "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
              frames: [
                {
                  label: "01 · Hearth Fire",
                  headline: "Live wood-fired oven & open kitchen",
                  caption: "Scroll slowly to scrub through our kitchen motion clip.",
                  imageUrl:
                    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
                },
              ],
              background: "#F5EFE6",
              textColor: "#1E293B",
              hidden: false,
            },
          },
          {
            type: "SidewaysScroll",
            props: {
              id: makeBlockId("SidewaysScroll", 4),
              eyebrow: "Seasonal Plates",
              heading: "Glide sideways through tonight's specials",
              slides: [
                {
                  tag: "Wood Fired",
                  title: "Burnt Onion & Kokum Flatbread",
                  caption: "48-hr fermented dough blistered in tamarind wood fire.",
                  imageUrl:
                    "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=80",
                },
                {
                  tag: "Courtyard Bar",
                  title: "Single-Origin Nitro Cold Brew",
                  caption: "Pulled fresh with jaggery foam and roasted spice.",
                  imageUrl:
                    "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80",
                },
                {
                  tag: "Afternoon",
                  title: "Heritage Veranda Espresso Service",
                  caption: "Quiet sunlit corners for work, reading, and slow brunches.",
                  imageUrl:
                    "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80",
                },
                {
                  tag: "Evening",
                  title: "Candlelit Courtyard Dining",
                  caption: "Acoustic evenings from 7:30 PM onward.",
                  imageUrl:
                    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
                },
              ],
              background: "#1E293B",
              textColor: "#F5EFE6",
              hidden: false,
            },
          },
          {
            type: "StickyStack",
            props: {
              id: makeBlockId("StickyStack", 5),
              eyebrow: "Tasting Menu",
              heading: "Three courses piling into an evening",
              cards: [
                {
                  tag: "Course 01",
                  title: "Small Plates & Wood-Oven Breads",
                  price: "₹360 – ₹480",
                  description:
                    "Charred greens, smoked eggplant dip, and crisp sourdough flatbreads.",
                },
                {
                  tag: "Course 02",
                  title: "Coastal Mains & Claypot Rice",
                  price: "₹580 – ₹790",
                  description:
                    "Roasted coconut curries, crisp sea bass, and heirloom red rice.",
                },
                {
                  tag: "Course 03",
                  title: "Warm Jaggery Tart & Filter Coffee",
                  price: "₹340",
                  description:
                    "Salted palm jaggery tart paired with Chikmagalur espresso.",
                },
              ],
              background: "#F5EFE6",
              textColor: "#1E293B",
              hidden: false,
            },
          },
          {
            type: "Contact",
            props: {
              id: makeBlockId("Contact", 6),
              heading: "Reserve a Veranda Table",
              subheading: "Walk in for coffee or book evening courtyard seating on WhatsApp.",
              phone: "+91 98221 66778",
              whatsapp: "919822166778",
              address: "Fontainhas Heritage Quarter, Panjim, Goa",
              mapUrl: "https://maps.google.com/?q=Fontainhas+Goa",
              upiId: "verandagoa@upi",
              ctaLabel: "Confirm Table Request",
              background: "#FFFFFF",
              textColor: "#1E293B",
              hidden: false,
            },
          },
          {
            type: "Footer",
            props: {
              id: makeBlockId("Footer", 7),
              layout: "studio",
              businessName: "Veranda Seasonal Kitchen",
              tagline: "Fontainhas, Goa · Wed–Mon 12 PM – 11:30 PM",
              ctaText: "Book Table",
              ctaHref: "#contact",
              background: "#1E293B",
              textColor: "#F5EFE6",
              hidden: false,
            },
          },
        ],
      },
    },
    {
      id: "tpl-clinic-kinetic",
      slug: "clinic-kinetic",
      name: "Sattva Spine & Physio — Sticky & Trail",
      category: "clinic",
      description:
        "Travertine stone and deep moss rehabilitation clinic with Swiss typography hero, marquee specialties, Sticky Stack recovery roadmap, Tilt Cursor cards, and printed grain.",
      specialSections: [
        "Minimal Swiss clinic hero",
        "Continuous specialty marquee",
        "Sticky Stack recovery phases",
        "Explore Tilt Cards",
        "Scroll Colour Shift story",
      ],
      thumbnail:
        "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=80",
      theme: {
        ...DEFAULT_THEME,
        primaryColor: "#263A29",
        accentColor: "#15803D",
        bgColor: "#EFECE4",
        surfaceColor: "#FAF8F3",
        textColor: "#1A241B",
        fontPair: "bricolage-inter",
        grain: true,
      },
      defaultBusinessInfo: {
        businessName: "Sattva Spine, Sports & Physio Center",
        tagline: "Evidence-led physiotherapy, posture recovery & pain rehabilitation in Ahmedabad",
        category: "clinic",
        phone: "+91 98250 11882",
        whatsapp: "919825011882",
        email: "care@sattvaphysio.in",
        address: "Sindhu Bhavan Road, Bodakdev, Ahmedabad",
        city: "Ahmedabad",
        mapUrl: "https://maps.google.com/?q=Sindhu+Bhavan+Road+Ahmedabad",
        upiId: "sattvaphysio@upi",
        timings: "Mon-Sat: 8:00 AM - 8:00 PM | Morning Athlete Slots Available",
        leadName: "Dr. Siddharth Patel, MPT",
        leadRole: "Sports & Spine Physiotherapist",
        heroImage:
          "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=80",
        galleryImages: [
          "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80",
        ],
        servicesText:
          "60-Min Spine & Posture Assessment|₹700|Full movement screening & root-cause map\nSports Injury Rehab Session|₹900|Manual therapy, cupping & dry needling\nPost-Surgery Knee & Shoulder Care|₹1,000|Guided strength milestones week by week",
      },
      data: {
        root: { props: { title: "Sattva Spine, Sports & Physio Center" } },
        content: [
          {
            type: "Navbar",
            props: {
              id: makeBlockId("Navbar", 1),
              brandName: "Sattva Physio",
              ctaText: "Book Assessment",
              ctaHref: "#contact",
              sticky: true,
              links: [
                { label: "Recovery Stack", href: "#stack" },
                { label: "Modalities", href: "#tilt" },
                { label: "Timings", href: "#timings" },
                { label: "Contact", href: "#contact" },
              ],
              background: "#EFECE4",
              textColor: "#1A241B",
              hidden: false,
            },
          },
          {
            type: "Hero",
            props: {
              id: makeBlockId("Hero", 2),
              layout: "minimal-type",
              badge: "Bodakdev · One-on-One Rehab",
              title: "Move without pain. Recover with science, not guesswork.",
              subtitle:
                "Private 45-minute physiotherapy sessions combining manual release, movement retraining, and custom home videos.",
              buttonText: "Book Assessment",
              buttonHref: "https://wa.me/919825011882",
              secondaryText: "Call Clinic",
              secondaryHref: "tel:+919825011882",
              background: "#EFECE4",
              textColor: "#1A241B",
              imageUrl:
                "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1400&q=80",
              stats: [
                { value: "45 min", label: "Dedicated 1-on-1 slot" },
                { value: "4,500+", label: "Patients recovered" },
                { value: "100%", label: "Evidence-led rehab" },
              ],
              hidden: false,
            },
          },
          {
            type: "VelocityMarquee",
            props: {
              id: makeBlockId("VelocityMarquee", 3),
              eyebrow: "Clinical Focus",
              speed: 22,
              items: [
                { text: "Back & Neck Pain" },
                { text: "ACL Knee Rehab" },
                { text: "Ergonomic Posture" },
                { text: "Dry Needling" },
                { text: "Runner Screening" },
              ],
              background: "#263A29",
              textColor: "#FAF8F3",
              hidden: false,
            },
          },
          {
            type: "StickyStack",
            props: {
              id: makeBlockId("StickyStack", 4),
              eyebrow: "Recovery Roadmap",
              heading: "Three progressive phases that stack cleanly",
              cards: [
                {
                  tag: "Phase 01",
                  title: "Pain Relief & Gentle Mobility",
                  price: "Weeks 1 – 2",
                  description:
                    "Targeted manual therapy, dry needling, and decompression to settle acute inflammation.",
                },
                {
                  tag: "Phase 02",
                  title: "Joint Stability & Strength",
                  price: "Weeks 3 – 5",
                  description:
                    "Guided resistance drills calibrated to rebuild load tolerance safely.",
                },
                {
                  tag: "Phase 03",
                  title: "Return to Sport & Daily Life",
                  price: "Week 6+",
                  description:
                    "Ergonomic desk checks and preventive maintenance routines on WhatsApp.",
                },
              ],
              background: "#EFECE4",
              textColor: "#1A241B",
              hidden: false,
            },
          },
          {
            type: "TiltCursor",
            props: {
              id: makeBlockId("TiltCursor", 5),
              eyebrow: "Inside Sattva",
              heading: "Clinical zones built for recovery",
              cursorLabel: "Explore",
              cards: [
                {
                  tag: "Suite 01",
                  title: "Biomechanics & Posture Studio",
                  caption: "Video gait analysis and spine alignment checks.",
                  href: "#contact",
                  imageUrl:
                    "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80",
                },
                {
                  tag: "Suite 02",
                  title: "Private Manual Treatment Room",
                  caption: "Calm, unhurried 45-minute therapeutic care.",
                  href: "#contact",
                  imageUrl:
                    "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80",
                },
                {
                  tag: "Suite 03",
                  title: "Active Strength & Rehab Floor",
                  caption: "Progressive resistance tools for knees, hips & shoulders.",
                  href: "#contact",
                  imageUrl:
                    "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80",
                },
              ],
              background: "#FAF8F3",
              textColor: "#1A241B",
              hidden: false,
            },
          },
          {
            type: "ColourShift",
            props: {
              id: makeBlockId("ColourShift", 6),
              eyebrow: "Healing Philosophy · Colour Shift",
              stages: [
                {
                  label: "01 · Listen",
                  heading: "We treat the cause, never just the symptom",
                  body: "Pain in the knee or lower back often starts from ankle stiffness or desk ergonomics.",
                  bgColor: "#EFECE4",
                  textColor: "#1A241B",
                },
                {
                  label: "02 · Restore",
                  heading: "Hands-on care paired with simple daily drills",
                  body: "No bloated 20-session packages—you leave session one knowing what helps.",
                  bgColor: "#263A29",
                  textColor: "#FAF8F3",
                },
              ],
              background: "#EFECE4",
              textColor: "#1A241B",
              hidden: false,
            },
          },
          {
            type: "Timings",
            props: {
              id: makeBlockId("Timings", 7),
              heading: "Clinic Hours",
              note: "Early morning 8 AM slots open for runners & working professionals.",
              slots: [
                { day: "Monday – Saturday", hours: "8:00 AM – 8:00 PM" },
                { day: "Sunday", hours: "Emergency & Athlete Appointments" },
              ],
              background: "#EFECE4",
              textColor: "#1A241B",
              hidden: false,
            },
          },
          {
            type: "Contact",
            props: {
              id: makeBlockId("Contact", 8),
              heading: "Book Physiotherapy Slot",
              subheading: "Share your discomfort or MRI note on WhatsApp for quick triage.",
              phone: "+91 98250 11882",
              whatsapp: "919825011882",
              address: "Sindhu Bhavan Road, Bodakdev, Ahmedabad",
              mapUrl: "https://maps.google.com/?q=Sindhu+Bhavan+Road+Ahmedabad",
              upiId: "sattvaphysio@upi",
              ctaLabel: "Confirm Assessment",
              background: "#FAF8F3",
              textColor: "#1A241B",
              hidden: false,
            },
          },
          {
            type: "Footer",
            props: {
              id: makeBlockId("Footer", 9),
              layout: "studio",
              businessName: "Sattva Spine & Physio",
              tagline: "Bodakdev, Ahmedabad · +91 98250 11882",
              ctaText: "Book Slot",
              ctaHref: "#contact",
              background: "#263A29",
              textColor: "#FAF8F3",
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
      case "StickyStack":
        if (parsedServices.length > 0) {
          props.cards = parsedServices.map((item, idx) => ({
            tag: `Option ${String(idx + 1).padStart(2, "0")}`,
            title: item.title,
            price: item.price,
            description: item.description,
          }));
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
      case "MicroDeck":
        props.whatsapp = cleanWhatsapp;
        if (parsedServices.length > 0) {
          props.items = parsedServices.map((item) => ({
            category: info.category === "cafe" ? "Menu" : "Featured",
            title: item.title,
            details: item.description,
            price: item.price,
          }));
        }
        break;
      case "DaybreakScroll":
        if (cleanWhatsapp) {
          props.ctaHref = `https://wa.me/${cleanWhatsapp}`;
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
        if (cleanWhatsapp) {
          props.ctaHref = `https://wa.me/${cleanWhatsapp}`;
        }
        break;
      case "ExplodedView":
        if (cleanWhatsapp) {
          props.ctaHref = `https://wa.me/${cleanWhatsapp}`;
        }
        break;
      default:
        break;
    }
    return { ...block, props };
  });

  return cloned;
}
