import { useEffect, useMemo, useRef, useState, type FormEvent, type MouseEvent } from "react";
import { Link, Route, Routes, useLocation, useNavigate, useParams } from "react-router-dom";
import { properties, type Property } from "./data/properties";
import logo from "../images/logo nw stright color.png";
import aboutPurposeImage from "../images/Bright Modern Living Room with Blue Sofa.png";
import aboutHeroImage from "../images/Warm Modern Living Room Retreat.png";
import instagramIcon from "../images/instagram.png";
import youtubeIcon from "../images/youtube.png";
import phoneIcon from "../images/phone.png";
import locationPinIcon from "../images/location-pin.png";
import whatsappContactIcon from "../images/whatsapp (1).png";
import hulimavuLocationImage from "../images/Location1.jpg.jpeg";
import btmLocationImage from "../images/Location2.jpg.jpeg";
import akshayanagarLocationImage from "../images/Location3.jpg.jpeg";
import bilekahalliLocationImage from "../images/Location4.jpg.jpeg";
import arekereLocationImage from "../images/Location5.jpg.jpeg";
import zeroBrokerageFacilityImage from "../images/Amazing Facilities/Zero_brokerage.png";
import oneMonthDepositFacilityImage from "../images/Amazing Facilities/One_month_deposit.png";
import fullyFurnishedFacilityImage from "../images/Amazing Facilities/Fully_Furnished.png";
import propertyManagerFacilityImage from "../images/Amazing Facilities/Property_Manager.png";
import wifiFacilityImage from "../images/Amazing Facilities/wifi.png";
import noLockInFacilityImage from "../images/Amazing Facilities/No_lock_in_Period.png";
import maintenanceFacilityImage from "../images/Amazing Facilities/Maintance.png";
import secureLivingFacilityImage from "../images/Amazing Facilities/Secure_Living.png";
import premiumFurnishedAmenityImage from "../images/Whats Include/Premium_Furnished.png";
import essentialAppliancesAmenityImage from "../images/Whats Include/Essential_Home_Appliances.png";
import wifiAmenityImage from "../images/Whats Include/High_Speed_wifi.png";
import maintenanceAmenityImage from "../images/Whats Include/Professional_Maintance.png";
import managerAmenityImage from "../images/Whats Include/Property_Manager.png";
import secureLivingAmenityImage from "../images/Whats Include/Secure_Living.png";
import bookingAmountIcon from "../images/Thinks To/Booking_Amount.png";
import rentalAgreementIcon from "../images/Thinks To/Renatl_Agreement.png";
import additionalChargesIcon from "../images/Thinks To/Additional_Charges.png";
import identityVerificationIcon from "../images/Thinks To/Identity_verification.png";
import noticePeriodIcon from "../images/Thinks To/Notice_Period.png";
import checkInDateIcon from "../images/Thinks To/Check_in_Date.png";
import backButtonIcon from "../images/backbutton.png";
import primeLocationsReasonIcon from "../images/Why Residence Choose/Prime_Locations.png";
import flexibleTermsReasonIcon from "../images/Why Residence Choose/Flexible_rental_Terms.png";
import tenantSupportReasonIcon from "../images/Why Residence Choose/Tenant_Support.png";
import maintenanceReasonIcon from "../images/Why Residence Choose/Professional_Maintance.png";

const amenities = [
  "Premium Furnishings",
  "Essential Home Appliances",
  "High-Speed Wi-Fi",
  "Professional Maintenance",
  "Dedicated Property Manager",
  "Secure Living",
];

const amenityImages = [
  premiumFurnishedAmenityImage,
  essentialAppliancesAmenityImage,
  wifiAmenityImage,
  maintenanceAmenityImage,
  managerAmenityImage,
  secureLivingAmenityImage,
];

const bookingNoteIcons = [bookingAmountIcon, rentalAgreementIcon, noticePeriodIcon, identityVerificationIcon, additionalChargesIcon, checkInDateIcon];
const aboutReasonIcons = [primeLocationsReasonIcon, flexibleTermsReasonIcon, tenantSupportReasonIcon, maintenanceReasonIcon];

const propertyMarkets = [
  { name: "Hulimavu", image: hulimavuLocationImage },
  { name: "BTM Layout", image: btmLocationImage },
  { name: "Akshayanagar", image: akshayanagarLocationImage },
  { name: "Bilekahalli", image: bilekahalliLocationImage },
  { name: "Arekere", image: arekereLocationImage },
];

const allLocations = [
  "Arekere",
  "Hulimavu",
  "Bilekahalli",
  "Bommanahalli",
  "Akshaya Nagar",
  "BTM Layout",
  "JP Nagar (selected phases)",
  "Begur",
  "Hongasandra",
  "Gottigere",
  "Bannerghatta Road",
  "Devarachikkanahalli",
  "Mico Layout",
  "Kalena Agrahara",
  "Yelenahalli",
  "Tejaswini Nagar",
];

const propertiesByLocation: Record<string, string[]> = {
  "Arekere": ["shakthi-paradise", "topaz", "aurora"],
  "Hulimavu": ["maple", "hexora"],
  "Bilekahalli": ["delta", "pacific", "aurora"],
  "Bommanahalli": ["delta", "pentagon"],
  "Akshaya Nagar": ["pentagon", "marvel"],
  "BTM Layout": ["pacific", "delta", "aurora", "pentagon", "shakthi-paradise", "topaz", "marvel"],
  "JP Nagar (selected phases)": ["aurora", "pacific", "maple", "hexora"],
  Begur: ["marvel", "pentagon", "maple", "hexora"],
  Hongasandra: ["delta", "pacific", "shakthi-paradise", "topaz"],
  Gottigere: ["hexora", "maple"],
  "Bannerghatta Road": properties.map((property) => property.slug),
  Devarachikkanahalli: ["delta", "pentagon", "pacific"],
  "Mico Layout": ["aurora"],
  "Kalena Agrahara": ["hexora", "maple"],
  Yelenahalli: ["marvel", "pentagon"],
  "Tejaswini Nagar": ["hexora"],
};

const nearbyAmenitiesBySlug: Record<string, string[]> = {
  "shakthi-paradise": ["Metro stations", "BMTC bus stop", "Super markets", "Gym and fitness centre", "Parks"],
  topaz: ["Metro stations", "BMTC bus stop", "Super markets", "Gym and fitness centre", "Parks"],
  aurora: ["Metro stations", "BMTC bus stop", "Colleges & Universities", "Hospitals", "Gyms & Fitness Centres"],
  pentagon: ["BMTC Bus Stops", "Swimming Pools", "Supermarkets", "Hospitals", "Gyms & Fitness Centres"],
  maple: ["BMTC Bus Stops", "Parks & Walking Tracks", "Shopping Malls", "Metro Stations", "Gyms & Fitness Centres"],
  delta: ["BMTC Bus Stops", "Parks & Walking Tracks", "Shopping Malls", "IT Parks & Tech Parks", "Coworking Spaces"],
  pacific: ["BMTC Bus Stops", "Parks & Walking Tracks", "Shopping Malls", "IT Parks & Tech Parks", "Coworking Spaces"],
  hexora: ["Parks & Walking Tracks", "Schools", "BMTC Bus Stops", "Metro Stations", "Supermarkets"],
};

const testimonials = [
  {
    name: "Rohan Kulkarni",
    avatar: "RK",
    property: "Aurora · Arekere",
    quote: "Moved into Aurora with just one month's deposit and zero brokerage. The fiber Wi-Fi and work desk were ready on day one, which made remote work effortless.",
  },
  {
    name: "Ananya Nair",
    avatar: "person",
    property: "Pacific · BTM 2nd Stage",
    quote: "Everything from the modular kitchen to power backup works reliably. Whenever we needed maintenance, the local team resolved it the same afternoon.",
  },
  {
    name: "Vikramaditya Rao",
    avatar: "VR",
    property: "Hexora · Hulimavu",
    quote: "Finding a clean, furnished flat in South Bangalore without dealing with brokers felt impossible until Orville Stays. Transparent terms and a quiet street.",
  },
  {
    name: "Sneha Menon",
    avatar: "SM",
    property: "Topaz · Arekere",
    quote: "The one-month deposit policy and clean digital lease made shifting from Pune stress-free. Highly recommend for anyone working near Bannerghatta Road.",
  },
  {
    name: "Arjun Krishnan",
    avatar: "AK",
    property: "Delta · Bilekahalli",
    quote: "Bright rooms, great ventilation, and responsive support. Having everything furnished right down to the washing machine saved us weeks of setup.",
  },
];

testimonials.splice(0, testimonials.length,
  { name: "Deeksha Shetty", avatar: "DS", property: "Shakthi Paradise", quote: "I’ve been staying at Orville Stays for over a year now, and I have no complaints. All the facilities are well-maintained, and the owner is friendly and very helpful. I highly recommend reaching out to them if you’re looking for a 1BHK room in Bangalore." },
  { name: "Soumya Parasar", avatar: "SP", property: "Pentagon", quote: "I’ve had a great experience living here. The managers are very helpful, and the place feels quite safe. It’s also a very affordable option for anyone looking for a comfortable stay. Overall, it’s a nice place and everything has been good." },
  { name: "Vishnupriya Raj", avatar: "VR", property: "Aurora", quote: "I have been living in this apartment for approximately 1 and half years. The best part about this place is definitely the location. Although it is located slightly off the main road, it provides easy access to major places in the city. The apartment unit itself is spacious and gets good ventilation. Overall, I feel it is a good value for the rent paid, and I am satisfied with my living experience here." },
  { name: "Amish", avatar: "A", property: "Pacific", quote: "I have been living in this building. Tbh the amenities are excellent. The support is amazing. The fact that they get whatever you need done in a day is amazing. I asked for a tap to be replaced and it was done next day. I recommend if you are a working professional this is the stay for you. Orville Stays literally just outdid the service. Literally very happy with everything they have offered." },
  { name: "Vardhan Sai", avatar: "VS", property: "Shakthi Paradise", quote: "The house is spacious and located in a convenient area with nearby supermarkets and transportation. The stay was comfortable and the landlord was helpful throughout the rental period. A few small improvements could make it even better, but overall a very good rental experience." },
  { name: "Shruthi Koradhanyamath", avatar: "SK", property: "Hexora", quote: "The house is very good with sufficient ventilation and spacious. The crew members are very quick and make it convenient in solving any problems that comes up." },
  { name: "Diana Velorio", avatar: "DV", property: "Maple", quote: "Highly Recommend: Modern, Quiet, and Comfortable! Absolutely love living here. The building is new, modern, and beautifully designed, with high-quality finishings. It offers a wonderfully comfortable and quiet environment. The amenities are excellent. Highly recommend this location for a peaceful, modern home." },
);

const testimonialLocations: Record<string, string> = {
  "Shakthi Paradise": "BTS Layout, Bangalore",
  Pentagon: "Akshayanagar, Bangalore",
  Aurora: "Bilekahalli, Bangalore",
  Pacific: "Bilekahalli, Bangalore",
  Hexora: "Tejaswini Nagar, Bangalore",
  Maple: "Hulimavu, Bangalore",
};
testimonials.forEach((testimonial) => {
  const location = testimonialLocations[testimonial.property];
  if (location) testimonial.property = `${testimonial.property} - ${location}`;
});

const faqItems = [
  {
    question: "How much does an Orville Stays home cost?",
    answer: "Fully furnished 1BHK homes start at ₹15,000 a month and 1RK homes at ₹12,500. Every listing shows its own starting rent.",
  },
  {
    question: "How much is the security deposit?",
    answer: "One month’s rent, fully refundable within 90 working days of move-out.",
  },
  {
    question: "Is Orville Stays a PG or co-living?",
    answer: "Neither. You rent a whole furnished 1BHK or 1RK to yourself, with your own kitchen and bathroom. Orville manages the home, so you get the privacy of a flat without the setup.",
  },
  {
    question: "What is included in the monthly rent?",
    answer: "Rent covers furniture, fibre Wi-Fi, water, garbage collection and building maintenance. Electricity and cooking gas are billed separately at actual use from your own meter.",
  },
  {
    question: "Where are Orville Stays homes located?",
    answer: "In five South Bangalore neighbourhoods just off Bannerghatta Road: Arekere, Hulimavu, BTM Layout, Bilekahalli and Akshayanagar.",
  },
  {
    question: "Can couples, families and bachelors rent with Orville Stays?",
    answer: "Yes. Orville Stays homes are open to couples, families and bachelors, so you can rent a furnished 1BHK whether you’re moving alone or together.",
  },
  {
    question: "Are the apartments furnished and work-ready?",
    answer: "Yes. Every home has a bed and wardrobe, a work desk, a modular kitchen with fridge, a washing machine, fibre Wi-Fi and power backup, so you can work from home on day one.",
  },
  {
    question: "How long is the lease?",
    answer: "Leases run from 3 to 12 months, with a 3 month minimum. After that, you can extend month by month.",
  },
  {
    question: "How soon can I move in?",
    answer: "Most homes are available immediately. Visit the home, pay the booking amount and deposit, sign the agreement, and move in.",
  },
  {
    question: "How do I book a visit?",
    answer: "Send an enquiry on this page, call or WhatsApp +91 7899 298 916, or walk into our Arekere office.",
  },
  {
    question: "Is parking available?",
    answer: "Two-wheeler parking is guaranteed at every Orville home. Car parking depends on the property, so ask when you enquire and we’ll tell you which homes have space.",
  },
  {
    question: "Are pets allowed?",
    answer: "No. Pets aren’t allowed in Orville Stays homes.",
  },
  {
    question: "How is renting with Orville different from going through a broker?",
    answer: "You deal with one company from viewing to move-out. There’s no brokerage, the deposit is one month’s rent, and repairs go to our team in Arekere.",
  },
  {
    question: "What is the notice period to move out?",
    answer: "30 days. Let us know a month before you plan to leave.",
  },
  {
    question: "Is the rental agreement digital?",
    answer: "Yes. You sign a digital agreement before move-in, with every term in writing.",
  },
  {
    question: "Do you have 1RK homes as well as 1BHK?",
    answer: "Yes. Most homes are 1BHK, with a few 1RK homes from ₹12,500 a month. Use the filter on the listings page to see each type.",
  },
  {
    question: "How does Orville Stays verify each property?",
    answer: "Our team inspects every home in person before it is listed, checking water pressure, power backup and internet speed.",
  },
];

Object.assign(faqItems[0], { answer: "Fully furnished 1BHK homes start at ₹15,000 a month and 1RK homes at ₹12,500. Every listing shows its own starting rent." });
Object.assign(faqItems[1], { answer: "We at Orville, charges only one month rent as security deposit." });
Object.assign(faqItems[5], { answer: "Yes. Orville Stays homes are open to couples, families and bachelors, so you can rent a furnished homes whether you’re moving alone or together." });
Object.assign(faqItems[7], { answer: "There is no lock in period for the stay, however you have to give a notice of 30 days before vacating." });
Object.assign(faqItems[14], { answer: "No, You sign a transparent agreement before move in." });
Object.assign(faqItems[15], { answer: "Yes. Most homes are 1BHK, with a few 1RK homes and 2BHK homes. Use the filter on the listings page to see each type." });

type FacilityIconName = "handshake" | "wallet" | "chair" | "wifi" | "shield" | "calendar" | "maintenance" | "secureLiving";

const facilities = [
  {
    title: "Zero Brokerage",
    description: "You rent straight from Orville. No middlemen, no commission, and transparent digital agreements.",
    icon: "handshake",
  },
  {
    title: "One-Month Deposit",
    description: "Move into a rental apartment in Bangalore with just one month's rent as the security deposit.",
    icon: "wallet",
  },
  {
    title: "Fully Furnished Homes",
    description: "Choose fully furnished flats for rent in Bangalore, ready to move in with furniture and everyday essentials.",
    icon: "chair",
  },
  {
    title: "Dedicated Property Manager",
    description: "A dedicated property manager looks after your rental home in Bangalore, from move-in to maintenance.",
    icon: "shield",
  },
  {
    title: "High-Speed Wi-Fi",
    description: "Fiber broadband is live before you arrive, with a proper desk for the days you work from home.",
    icon: "wifi",
  },
  {
    title: "No Lock-in Period",
    description: "Rent a 1 BHK or 2 BHK in Bangalore with no mandatory lock-in, subject to your rental agreement.",
    icon: "calendar",
  },
  {
    title: "Professional Maintenance",
    description: "Get timely repair and maintenance support so your Bangalore rental home stays comfortable and well kept.",
    icon: "maintenance",
  },
  {
    title: "Secure Living",
    description: "Live safely in rental apartments in BTS Layout, Bommanahalli, Hulimavu and more, with CCTV and security-focused facilities.",
    icon: "secureLiving",
  },
] satisfies { title: string; description: string; icon: FacilityIconName }[];

const facilityImages: Record<FacilityIconName, string> = {
  handshake: zeroBrokerageFacilityImage,
  wallet: oneMonthDepositFacilityImage,
  chair: fullyFurnishedFacilityImage,
  shield: propertyManagerFacilityImage,
  wifi: wifiFacilityImage,
  calendar: noLockInFacilityImage,
  maintenance: maintenanceFacilityImage,
  secureLiving: secureLivingFacilityImage,
};

const aboutMetrics = [
  { value: "100+", title: "Homes", description: "In & around Arekere, Hulimavu, BTM, Bilekahalli & JP Nagar" },
  { value: "1 Month", title: "Security Deposit", description: "Refundable deposit held under clear digital terms" },
  { value: "0%", title: "Brokerage Fee", description: "Direct leasing with zero middleman commissions" },
  { value: "24/7 Maintanance", title: "Handi Man", description: "Solution to all your hassls one call away" },
];

const aboutReasons = [
  {
    title: "Prime Bangalore Locations",
    description: "Find comfortable rental homes in well-connected neighbourhoods across Bangalore, close to workplaces and everyday conveniences.",
    icon: "handshake",
  },
  {
    title: "Flexible Rental Terms",
    description: "Enjoy rental flexibility without a mandatory lock-in period.",
    icon: "shield",
  },
  {
    title: "Dedicated Tenant Support",
    description: "Get reliable assistance whenever you need help during your stay.",
    icon: "calendar",
  },
  {
    title: "Professional Maintenance",
    description: "Enjoy timely maintenance and repair assistance for a hassle-free living experience.",
    icon: "wifi",
  },
] satisfies { title: string; description: string; icon: FacilityIconName }[];

function FacilityIcon({ name }: { name: FacilityIconName }) {
  return <img src={facilityImages[name]} alt="" aria-hidden="true" />;
}

function useScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { pathname } = useLocation();
  const isHomePage = pathname === "/";

  useEffect(() => {
    if (!isHomePage) {
      setIsScrolled(false);
      return;
    }

    const updateScrollState = () => setIsScrolled(window.scrollY > 24);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, [isHomePage]);

  return (
    <header className={`site-header${isHomePage ? " home-header" : ""}${isScrolled ? " is-scrolled" : ""}`}>
      <div className="header-inner">
        <Link className="brand" to="/" aria-label="Orville Stays home" onClick={() => setMenuOpen(false)}>
          <img src={logo} alt="Orville Stays" />
        </Link>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
          <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/properties" onClick={() => setMenuOpen(false)}>Properties</Link>
          <Link to="/about" onClick={() => setMenuOpen(false)}>About</Link>
        </nav>
        <div className="header-actions">
          <Link className="button button-primary nav-contact" to="/#contact" onClick={() => setMenuOpen(false)}>
            Contact us
          </Link>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <Link className="brand" to="/" aria-label="Orville Stays home">
          <img src={logo} alt="Orville Stays" />
        </Link>
        <div className="footer-meta">
          <div className="footer-links">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms-of-use">Terms of Use</Link>
          </div>
          <small>© 2027 Orville Stays. All rights reserved.</small>
        </div>
      </div>
    </footer>
  );
}

function LegalPage({ title, sections }: { title: string; sections: { heading: string; content: string }[] }) {
  return (
    <main className="legal-page">
      <h1>{title}</h1>
      {sections.map((section) => (
        <section key={section.heading}>
          <h2>{section.heading}</h2>
          <p>{section.content}</p>
        </section>
      ))}
    </main>
  );
}

const privacySections = [
  { heading: "Effective date", content: "20 December 2026" },
  { heading: "About this policy", content: "This Privacy Policy explains how Orville Stays collects, uses and protects your personal data when you use orvillestays.com, send us an enquiry, or contact us by phone, WhatsApp or email. We follow the Digital Personal Data Protection Act, 2023 and the rules made under it.\n\nOrville Stays is operated by Orville Stays Pvt Ltd, with its office at No. 93/3/25, Channakeshava Nagar, 1st Cross, BTS Main Road, Arekere, Bengaluru, Karnataka 560076. For this policy, Orville Stays is the data fiduciary: the business that decides how your personal data is used." },
  { heading: "Information we collect", content: "When you send an enquiry through the website, phone, WhatsApp or email, we collect:\n\n• Your name\n• Your phone number\n• Your email address\n• Anything you tell us in your message, such as where you work, when you want to move, or the kind of home you’re looking for\n\nWhen you visit the website, we may automatically collect your IP address, browser and device type, pages visited and how you reached the site. We don’t use analytics or advertising trackers at the moment. If we add them, we’ll update this policy before they go live.\n\nIf you book a home with us, we may ask for further details needed for the rental agreement, such as identity documents. We never ask for card or bank details through the website." },
  { heading: "How we use your data", content: "We use your personal data only to:\n\n• Reply to your enquiry and share suitable homes\n• Arrange and confirm property visits\n• Prepare your booking and rental agreement\n• Improve the website and understand which pages are useful\n• Meet our legal obligations\n\nWe’ll only send offers or updates about new homes if you’ve agreed to it. You can stop them at any time." },
  { heading: "Consent", content: "By sending an enquiry, you agree to us using your details for the purposes above. You can withdraw your consent at any time by emailing support@orvillestays.com. Withdrawing consent won’t affect anything we did before you withdrew it, but we may no longer be able to help with your enquiry or rental." },
  { heading: "Sharing your data", content: "We don’t sell or rent your personal data. We share it only with:\n\n• Our team, so the right person can help with your enquiry\n• Service providers such as our website host, email provider, Google Forms and WhatsApp\n• The property owner, only if needed to complete your rental agreement\n• Government or law enforcement, when the law requires it" },
  { heading: "Security and data breaches", content: "We use reasonable security safeguards, including encrypted HTTPS connections, limited access and secure accounts. No system is completely secure, but we work to keep your data safe and fix problems quickly. If a personal data breach happens, we’ll inform you and the Data Protection Board of India as the law requires." },
  { heading: "How long we keep data", content: "• Enquiries: up to 12 months from your last contact, unless you become a resident\n• Residents: for as long as your rental agreement runs, and afterwards only as long as the law requires\n• Website data: server logs are kept only as long as needed for security and maintenance\n\nAfter that, we delete it." },
  { heading: "Your rights", content: "You have the right to:\n\n• Ask what personal data we hold and how we use it\n• Ask us to correct, complete or update it\n• Ask us to delete it, unless we have to keep it by law\n• Withdraw your consent\n• Nominate someone to exercise these rights for you if you’re unable to\n• Raise a complaint with us, and if you’re not satisfied, with the Data Protection Board of India\n\nTo use these rights, email support@orvillestays.com with your name and phone number. We’ll respond within 30 days." },
  { heading: "Cookies", content: "Our website uses cookies needed for it to work properly. We don’t use analytics or advertising cookies at the moment. You can block or delete cookies in your browser settings." },
  { heading: "Children’s data", content: "Our website and homes are meant for adults. We don’t knowingly collect personal data from anyone under 18. If you believe a child has sent us their details, contact us and we’ll delete them." },
  { heading: "Third-party services", content: "Our site links to Google Maps, WhatsApp, Instagram and other services. Their own privacy policies apply when you use them." },
  { heading: "Changes to this policy", content: "We may update this policy from time to time. The latest version will always be on this page, with the date it took effect." },
  { heading: "Grievance Officer", content: "Nisthul T, Grievance Officer\nOrville Stays, No. 93/3/25, Channakeshava Nagar, 1st Cross, BTS Main Road, Arekere, Bengaluru, Karnataka 560076\nEmail: support@orvillestays.com\nPhone: +91 7899 298 916" },
];

const termsSections = [
  { heading: "Effective date", content: "20 December 2026" },
  { heading: "Introduction", content: "These Terms of Use apply to orvillestays.com, run by Orville Stays Pvt Ltd (\"Orville Stays\", \"we\", \"us\"). By using the website, you agree to these terms. If you don’t agree, please don’t use the site." },
  { heading: "1. What this website is for", content: "The website gives information about furnished homes managed by Orville Stays in South Bangalore and lets you send us an enquiry. Nothing on the website is an offer to rent or a binding agreement. Renting a home with us is governed only by the booking terms and rental agreement you sign with us." },
  { heading: "2. Listings and information", content: "We work to keep property details, photos, amenities, availability and rent accurate and up to date. Still:\n\n• Photos and descriptions are a guide, and individual units can differ slightly\n• Availability and rent can change at any time until your booking is confirmed in writing\n• Please confirm the details that matter to you during your visit" },
  { heading: "3. Enquiries and bookings", content: "Sending an enquiry doesn’t reserve a home. A home is reserved only when you pay the booking amount and we confirm the booking in writing. The booking amount, deposit, refund and cancellation terms are set out in your booking confirmation and rental agreement. The booking amount is collected in person, at our office or at the property. We never ask for payment through this website, and no one from Orville Stays will ask you to pay through a link." },
  { heading: "4. Your responsibilities", content: "When you use the website, you agree to:\n\n• Give us accurate details when you send an enquiry\n• Use the website only for lawful purposes\n• Not send spam, false enquiries or enquiries on someone else’s behalf without their permission\n• Not copy, scrape or collect data from the website using automated tools\n• Not try to hack, disrupt or upload harmful code to the website" },
  { heading: "5. Our content", content: "The text, photos, logos, design and other content on this website belong to Orville Stays or are used with permission. You may view and share links to our pages, but you may not copy, reproduce or use our content for commercial purposes without our written permission." },
  { heading: "6. Other websites and services", content: "The website links to services run by others, such as Google Maps, WhatsApp and Instagram. We don’t control them and aren’t responsible for their content or how they handle your data." },
  { heading: "7. Availability of the website", content: "We try to keep the website running smoothly, but we can’t promise it will always be available or free of errors. We may update, change or pause any part of it at any time." },
  { heading: "8. Limitation of liability", content: "We provide the website as is. To the extent the law allows, Orville Stays isn’t liable for any loss that comes from using the website or relying on its information. Nothing in these terms limits any rights you have under Indian consumer protection law." },
  { heading: "9. Privacy", content: "How we handle your personal data is explained in our Privacy Policy." },
  { heading: "10. Changes to these terms", content: "We may update these terms from time to time. The latest version will always be on this page, with the date it took effect. Continuing to use the website after a change means you accept the updated terms." },
  { heading: "11. Governing law", content: "These terms are governed by the laws of India. Any dispute will be handled by the courts in Bengaluru, Karnataka." },
  { heading: "12. Contact", content: "For questions about these terms, contact us at:\n\nOrville Stays, No. 93/3/25, Channakeshava Nagar, 1st Cross, BTS Main Road, Arekere, Bengaluru, Karnataka 560076\nEmail: support@orvillestays.com\nPhone: +91 7899 298 916" },
];

function useEnquiryForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const formData = new FormData(form);
    const value = (name: string) => String(formData.get(name) ?? "").trim();
    setStatus("sending");
    try {
      const response = await fetch("/.netlify/functions/submit-enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: value("fullName"),
          phone: value("phone"),
          email: value("email"),
          apartmentType: value("apartmentType"),
          preferredLocation: value("preferredLocation"),
          website: value("website"),
        }),
      });
      if (!response.ok) throw new Error("Enquiry failed");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return { status, onSubmit, reset: () => setStatus("idle") };
}

function EnquiryFormFooter({ status, buttonClassName, onClose }: { status: ReturnType<typeof useEnquiryForm>["status"]; buttonClassName: string; onClose: () => void }) {
  return (
    <>
      <button className={buttonClassName} type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send enquiry"}
      </button>
      {status === "error" && (
        <p className="enquiry-form-error" role="alert">
          We couldn&apos;t send your enquiry. Please try again or call us on +91 7899 298 916.
        </p>
      )}
      {status === "sent" && <EnquirySuccessModal onClose={onClose} />}
    </>
  );
}

function EnquirySuccessModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="enquiry-modal-backdrop" role="presentation">
      <div className="enquiry-success-modal" role="dialog" aria-modal="true" aria-labelledby="enquiry-success-title">
        <div className="enquiry-modal-content">
          <button className="enquiry-modal-close" type="button" aria-label="Close pop-up" onClick={onClose}>×</button>
          <div className="enquiry-success-icon" aria-hidden="true">✓</div>
          <h2 id="enquiry-success-title">Good Choice. Great Living Awaits!</h2>
          <p>Your interest made our day! Let&apos;s find your perfect space.</p>
          <div className="enquiry-contact-summary">
            <div><span>☎&nbsp; Need an urgent callback?</span><a href="tel:+917899298916">+91 7899 298 916</a></div>
            <div><span>✉&nbsp; Support email</span><a href="mailto:support@orvillestays.com">support@orvillestays.com</a></div>
          </div>
          <div className="enquiry-modal-actions">
            <Link className="enquiry-browse-button" to="/properties" onClick={onClose}>Browse Homes</Link>
            <button className="button button-primary" type="button" onClick={onClose}>Done</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function PropertyCard({ property, featured = false }: { property: Property; featured?: boolean }) {
  const [activeImage, setActiveImage] = useState(0);
  const previous = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setActiveImage((index) => (index - 1 + property.images.length) % property.images.length);
  };
  const next = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setActiveImage((index) => (index + 1) % property.images.length);
  };

  return (
    <article className={featured ? "property-card property-card-featured" : "property-card"}>
      <div className={property.comingSoon ? "card-photo card-photo-coming-soon" : "card-photo"}>
        {property.comingSoon ? (
          <div aria-label={`${property.name} coming soon`}>
            <img src={property.images[activeImage]} alt={`orville-${property.name}-image ${activeImage + 1}`} />
          </div>
        ) : (
          <Link to={`/properties/${property.slug}`} aria-label={`View ${property.name} property`}>
            <img src={property.images[activeImage]} alt={`orville-${property.name}-image ${activeImage + 1}`} />
          </Link>
        )}
        {featured && <span className="card-unit-badge">{property.configuration}</span>}
        <button className="photo-arrow photo-previous" type="button" onClick={previous} aria-label="Previous photo">‹</button>
        <button className="photo-arrow photo-next" type="button" onClick={next} aria-label="Next photo">›</button>
        <div className="photo-dots" aria-label="Choose a photo">
          {property.images.map((image, index) => (
            <button
              key={image}
              className={index === activeImage ? "photo-dot is-active" : "photo-dot"}
              type="button"
              onClick={() => setActiveImage(index)}
              aria-label={`Show photo ${index + 1}`}
              aria-pressed={index === activeImage}
            />
          ))}
        </div>
      </div>
      {property.comingSoon ? (
        <div className="property-card-body">
          <div className="property-card-heading">
            <h3>{property.name}</h3>
            {!featured && <span>{property.configuration}</span>}
          </div>
          <p className="muted">{property.neighborhood}</p>
          <div className="property-card-price"><strong>{property.price}</strong></div>
        </div>
      ) : (
      <Link className="property-card-body" to={`/properties/${property.slug}`}>
        <div className="property-card-heading">
          <h3>{property.name}</h3>
          {!featured && <span>{property.configuration}</span>}
        </div>
        <p className="muted">{property.neighborhood}</p>
        <div className="property-card-price">
          {featured ? (
            <>
              <strong>{property.price}/-</strong>
              <small>starting from</small>
            </>
          ) : (
            <>
              <strong>{property.price}<small> / month</small></strong>
              <span className="text-link">View home <span aria-hidden="true">→</span></span>
            </>
          )}
        </div>
      </Link>
      )}
    </article>
  );
}

function PropertyGrid({ items, featured = false }: { items: Property[]; featured?: boolean }) {
  return (
    <div className={featured ? "property-grid property-grid-featured" : "property-grid"}>
      {items.map((property) => <PropertyCard key={property.slug} property={property} featured={featured} />)}
    </div>
  );
}

function HomePage() {
  const navigate = useNavigate();
  const [location, setLocation] = useState("");
  const enquiry = useEnquiryForm();
  const [marketIndex, setMarketIndex] = useState(0);
  const marketTrackRef = useRef<HTMLDivElement>(null);
  const [testimonialStartIndex, setTestimonialStartIndex] = useState(0);
  const testimonialGridRef = useRef<HTMLDivElement>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [showAllFaqs, setShowAllFaqs] = useState(false);
  const [showAllFacilities, setShowAllFacilities] = useState(false);
  const locations = useMemo(() => allLocations, []);
  const isVisibleTestimonial = (index: number) =>
    (index - testimonialStartIndex + testimonials.length) % testimonials.length < 3;

  function moveTestimonials(direction: -1 | 1) {
    if (window.matchMedia("(max-width: 700px)").matches) {
      const grid = testimonialGridRef.current;
      if (grid) grid.scrollBy({ left: direction * grid.clientWidth, behavior: "smooth" });
      return;
    }
    setTestimonialStartIndex((current) => (current + direction + testimonials.length) % testimonials.length);
  }

  function moveMarket(direction: -1 | 1) {
    const nextIndex = (marketIndex + direction + propertyMarkets.length) % propertyMarkets.length;
    setMarketIndex(nextIndex);
    const track = marketTrackRef.current;
    const firstCard = track?.firstElementChild as HTMLElement | null | undefined;
    const targetCard = track?.children[nextIndex] as HTMLElement | undefined;
    if (track && firstCard && targetCard) {
      track.scrollTo({ left: targetCard.offsetLeft - firstCard.offsetLeft, behavior: "smooth" });
    }
  }

  function syncMarketIndex() {
    const track = marketTrackRef.current;
    const firstCard = track?.firstElementChild as HTMLElement | null | undefined;
    const secondCard = track?.children[1] as HTMLElement | undefined;
    if (!track || !firstCard || !secondCard) return;
    const cardStride = secondCard.offsetLeft - firstCard.offsetLeft;
    if (cardStride <= 0) return;
    const index = Math.max(0, Math.min(propertyMarkets.length - 1, Math.round(track.scrollLeft / cardStride)));
    setMarketIndex((current) => current === index ? current : index);
  }

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (location) params.set("location", location);
    navigate(`/properties${params.size ? `?${params.toString()}` : ""}`);
  }

  return (
    <>
      <section className="hero">
        <div className="hero-shade" />
        <div className="hero-content">
          <h1>LIVE PREMIUM</h1>
          <p className="hero-subtitle">Furnished Apartments · One month rent as deposit · No brokerage</p>
        </div>
        <form className="home-search" role="search" onSubmit={submitSearch}>
          <label className="search-field location-field">
            <img className="location-pin-icon" src={locationPinIcon} alt="" aria-hidden="true" />
            <select value={location} onChange={(event) => setLocation(event.target.value)} aria-label="Choose a location">
              <option value="">All locations</option>
              {locations.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
          <button className="button button-primary search-submit" type="submit">Find Home</button>
        </form>
      </section>

      <main>
        <section className="section section-recent" id="featured-properties">
          <div className="section-heading">
            <h2>Recently added properties</h2>
          </div>
          <PropertyGrid items={[properties[1], properties[2], properties[3], properties[8]]} featured />
        </section>

        <section className="section home-properties-section">
          <div className="section-heading">
            <div>
              <h2>Our properties</h2>
            </div>
            <Link className="button button-primary" to="/properties">View all</Link>
          </div>
          <PropertyGrid items={[properties[5], properties[0], properties[4], properties[2]]} featured />
        </section>

        <section className="market-section" aria-labelledby="market-heading">
          <div className="market-section-inner">
            <div className="market-copy">
              <h2 id="market-heading">Find Orville Stays Near You</h2>
              <p>Five neighbourhoods along Bannerghatta Road. Find the perfect place to call home.</p>
            </div>
            <div className="market-carousel-track" ref={marketTrackRef} onScroll={syncMarketIndex}>
              {propertyMarkets.map((market, index) => (
                <Link
                  className={`market-card${index === marketIndex ? " market-card-active" : ""}`}
                  key={market.name}
                  to={`/properties?location=${encodeURIComponent(market.name)}`}
                  aria-label={`View properties in ${market.name}`}
                >
                  <img src={market.image} alt="" />
                  <span aria-hidden="true">{market.name}</span>
                </Link>
              ))}
            </div>
            <div className="market-carousel-controls" role="group" aria-label="Neighborhood carousel controls">
              <button
                type="button"
                aria-label="Previous neighborhood"
                onClick={() => moveMarket(-1)}
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
              <span aria-live="polite">{marketIndex + 1} / {propertyMarkets.length}</span>
              <button
                type="button"
                aria-label="Next neighborhood"
                onClick={() => moveMarket(1)}
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>
        </section>

        <section className="facilities-section" aria-labelledby="facilities-heading">
          <div className="facilities-inner">
            <header className="facilities-header">
              <h2 id="facilities-heading">
                Explore All The <span className="facilities-heading-highlight">Amazing Facilities</span>
                <br /> We Provide At Orville Stays.
              </h2>
              <p>Fully furnished 1BHK and 1RK homes across South Bangalore, with zero brokerage and clear terms. Moving in takes a suitcase and an afternoon.</p>
            </header>
            <div className={`facilities-grid${showAllFacilities ? " facilities-grid-expanded" : ""}`}>
              {facilities.map((facility) => (
                <article className="facility-card" key={facility.title}>
                  <span className="facility-icon">
                    <FacilityIcon name={facility.icon} />
                  </span>
                  <div className="facility-card-copy">
                    <h3>{facility.title}</h3>
                    <p>{facility.description}</p>
                  </div>
                </article>
              ))}
            </div>
            <button className="facilities-see-more" type="button" onClick={() => setShowAllFacilities((current) => !current)}>
              {showAllFacilities ? "Show less" : "See more"}
            </button>
          </div>
        </section>

        <section className="about-section" aria-labelledby="about-heading">
          <div className="about-inner">
            <div className="about-image-frame">
              <img src={aboutHeroImage} alt="Warm modern living room at an Orville Stays home" />
            </div>
            <div className="about-content">
              <span className="about-badge about-badge-label">About us</span>
              <h2 id="about-heading">
                Understand <span>Orville Stays Purpose</span> And What We Proudly Offer You
              </h2>
              <div className="about-body">
                <p>Orville Stays makes renting a furnished home in South Bangalore simple. Choose from verified 1BHK and 1RK homes in Arekere, Hulimavu, BTM Layout, Bilekahalli and Akshayanagar, compare them side by side, and move in with zero brokerage.</p>
                <p>We lease furnished 1BHK and 1RK homes directly, keep every term on one page, and handle maintenance from our own office down the road. Rent from ₹15,000 a month, one month’s rent as deposit, zero brokerage.</p>
              </div>
              <Link className="about-read-more" to="/about">
                Read More About Us
              </Link>
            </div>
          </div>
        </section>

        <section className="testimonials-section" aria-labelledby="testimonials-heading">
          <div className="testimonials-inner">
            <header className="testimonials-header">
              <h2 id="testimonials-heading">
                What Our <span>Residents</span> Say
              </h2>
              <p>What residents say about moving in, living here and getting things fixed.</p>
            </header>
            <div className="testimonial-carousel" role="group" aria-label="Resident testimonials" aria-roledescription="carousel">
              <button
                className="testimonial-arrow"
                type="button"
                aria-label="Previous testimonials"
                aria-controls="testimonial-grid"
                onClick={() => moveTestimonials(-1)}
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
              <div className="testimonial-grid" id="testimonial-grid" ref={testimonialGridRef}>
                {testimonials.map((testimonial, index) => (
                  <article
                    className={`testimonial-card${isVisibleTestimonial(index) ? "" : " testimonial-card-hidden"}`}
                    key={testimonial.name}
                  >
                    <div className="testimonial-quote">
                      <span className="testimonial-quote-mark" aria-hidden="true">“</span>
                      <p>{testimonial.quote}</p>
                    </div>
                    <footer className="testimonial-author">
                      <span className={`testimonial-avatar${testimonial.avatar === "person" ? " testimonial-avatar-person" : ""}`}>
                        {testimonial.avatar === "person" ? (
                          <svg aria-hidden="true" viewBox="0 0 24 24">
                            <circle cx="12" cy="8" r="4" fill="currentColor" />
                            <path d="M4.5 21c.7-4.1 3.2-6 7.5-6s6.8 1.9 7.5 6" fill="currentColor" />
                          </svg>
                        ) : testimonial.avatar}
                      </span>
                      <span className="testimonial-author-copy">
                        <strong>{testimonial.name}</strong>
                        <span>{testimonial.property}</span>
                      </span>
                    </footer>
                  </article>
                ))}
              </div>
              <button
                className="testimonial-arrow"
                type="button"
                aria-label="Next testimonials"
                aria-controls="testimonial-grid"
                onClick={() => moveTestimonials(1)}
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>
        </section>

        <section className="faq-section" id="faq" aria-labelledby="faq-heading">
          <div className="faq-inner">
            <header className="faq-intro">
              <h2 id="faq-heading">Frequently asked questions</h2>
              <p>Straight answers on rent, deposits, leases and move-in. Still unsure? Call or WhatsApp our Arekere office.</p>
              <div>
                <button
                  className="button button-primary"
                  type="button"
                  onClick={() => setShowAllFaqs((prev) => !prev)}
                >
                  {showAllFaqs ? "Show fewer FAQs" : "View all FAQ"}
                </button>
              </div>
            </header>
            <div className="faq-group">
              {(showAllFaqs ? faqItems : faqItems.slice(0, 5)).map((item, index) => {
                const isOpen = openFaqIndex === index;
                const questionId = `faq-question-${index + 1}`;
                const answerId = `faq-answer-${index + 1}`;
                return (
                  <div className="faq-item" key={item.question}>
                    <h3 className="faq-question-heading">
                      <button
                        className="faq-question"
                        type="button"
                        id={questionId}
                        aria-expanded={isOpen}
                        aria-controls={answerId}
                        onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                      >
                        <span>{item.question}</span>
                        <svg className={`faq-chevron${isOpen ? " is-open" : ""}`} aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                      </button>
                    </h3>
                    <div className="faq-answer" id={answerId} role="region" aria-labelledby={questionId} hidden={!isOpen}>
                      <p>{item.answer}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-copy">
            <p className="eyebrow">We’re here to help You</p>
            <h2>Send us an enquiry</h2>
            <p>Tell us what you’re looking for and our team will help you find a home.</p>
            <div className="contact-details">
              <a href="tel:+917899298916"><img className="contact-phone-icon" src={phoneIcon} alt="" /> +91 7899 298 916</a>
              <p><img src={locationPinIcon} alt="" /> #25, Ground floor, First Main, BTS Layout,<br></br> Arekere, Bangalore - 560076</p>
            </div>
            <div className="social-links">
              <a className="button button-primary whatsapp-chat-button" href="https://wa.me/917899298916" target="_blank" rel="noreferrer">
                <img src={whatsappContactIcon} alt="" />
                <span>Chat on WhatsApp</span>
              </a>
              <a href="https://www.instagram.com/orville_stays_bangalore?igsh=MTRrbWY0Znh6MHVx" target="_blank" rel="noreferrer" aria-label="Instagram">
                <img src={instagramIcon} alt="" />
              </a>
              <a href="https://www.youtube.com/@OrvilleStays" target="_blank" rel="noreferrer" aria-label="YouTube">
                <img src={youtubeIcon} alt="" />
              </a>
            </div>
          </div>
          <form className="enquiry-form" onSubmit={enquiry.onSubmit}>
            <input className="form-honeypot" name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <label>
              <span>Full name *</span>
              <input name="fullName" type="text" autoComplete="name" placeholder="Your name" maxLength={15} pattern="[A-Za-z. ]{2,15}" onInput={(event) => { event.currentTarget.value = event.currentTarget.value.replace(/[^A-Za-z. ]/g, ""); }} required />
            </label>
            <div className="form-row">
              <label>
                <span>Phone number *</span>
                <input name="phone" type="tel" inputMode="numeric" autoComplete="tel" placeholder="+91 XXXXXXXXXX" pattern="[+]91[ ]?[0-9]{10}" title="Enter +91 followed by 10 digits" onInput={(event) => { event.currentTarget.value = event.currentTarget.value.replace(/[^0-9+ ]/g, "").replace(/(?!^)\+/g, ""); }} required />
              </label>
              <label>
                <span>Email address</span>
                <input name="email" type="email" autoComplete="email" placeholder="you@example.com" maxLength={120} />
              </label>
            </div>
            <div className="form-row">
              <label>
                <span>Apartment type</span>
                <select name="apartmentType" defaultValue="">
                  <option value="" disabled>Select apartment type</option>
                  <option value="1 BHK">1 BHK</option>
                  <option value="2 BHK">2 BHK</option>
                  <option value="3 BHK">3 BHK</option>
                  <option value="1 RK">1 RK</option>
                </select>
              </label>
              <label>
                <span>Preferred location</span>
                <input name="preferredLocation" type="text" maxLength={120} placeholder="e.g., Hulimavu, BTM Layout, Arekere" />
              </label>
            </div>
            <EnquiryFormFooter status={enquiry.status} buttonClassName="button button-primary" onClose={enquiry.reset} />
          </form>
        </section>
      </main>
    </>
  );
}

function AboutPage() {
  return (
    <main className="about-page">
      <section className="about-story">
        <div className="about-page-inner about-story-grid">
          <div className="about-story-copy">
            <p className="about-page-kicker">About us</p>
            <h1>Homes Built Around How <span>Bangalore</span> Actually Lives</h1>
            <p>Bangalore moves fast. A new job, a new team, a new side of the city, sometimes with a week’s notice. Orville Stays keeps fully furnished homes ready across South Bangalore, so when your life moves, your home is already waiting. One month’s deposit. No broker. Just your keys.</p>
          </div>
          <div className="about-story-image">
            <img src={aboutHeroImage} alt="Warm modern living room at an Orville Stays home" />
          </div>
        </div>
      </section>

      <section className="about-story-text">
        <div className="about-page-inner">
          <h2>Our story</h2>
          <p>We started Orville Stays because renting in Bangalore was harder than it needed to be: broker fees, ten-month deposits, and empty flats that take two weeks to make liveable.</p>
          <p>So we do it differently. We lease buildings, apartments and independent floors directly from their owners on long-term agreements, then set up each home with what people actually use: a proper bed, a wardrobe, a desk you can work at, a modular kitchen, a fridge and a washing machine. Fibre Wi-Fi and power backup are on before you arrive. And we don’t disappear after move-in. Repairs, upkeep and questions all come to us, for as long as you stay.</p>
          <h3>What that means for you</h3>
          <p>You rent from one company that picks up the phone, not from a stranger with a spare flat. One month’s rent as deposit. Zero brokerage. A digital agreement with every term in writing. When something breaks, our Arekere team comes and fixes it.</p>
          <p className="about-story-closing">Moving to a new city is hard enough. Your home should be the easy part.</p>
        </div>
      </section>

      <section className="about-metrics" aria-label="Orville Stays key metrics">
        <div className="about-page-inner about-metrics-grid">
          {aboutMetrics.map((metric) => (
            <article className="about-metric-card" key={metric.title}>
              <strong>{metric.value}</strong>
              <h2>{metric.title}</h2>
              <p>{metric.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-purpose">
        <div className="about-page-inner">
          <header className="about-purpose-header">
            <h2>Why Residents Choose <span>Orville Stays</span></h2>
            <p>Moving to a new city or switching neighborhoods should not mean weeks of broker visits, furniture shopping, or unclear utility bills. We manage every residence end-to-end so your move-in takes a single afternoon.</p>
          </header>
          <div className="about-reasons-grid">
            <div className="about-purpose-image">
              <img src={aboutPurposeImage} alt="Bright modern living room with a blue sofa" />
            </div>
            <div className="about-reasons">
              {aboutReasons.map((reason, index) => (
                <article className="about-reason-card" key={reason.title}>
                  <span className="about-reason-icon"><img src={aboutReasonIcons[index]} alt="" /></span>
                  <div>
                    <h3>{reason.title}</h3>
                    <p>{reason.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="about-visit" id="visit-us">
        <div className="about-page-inner about-visit-grid">
          <div className="about-visit-copy">
            <h2>Visit Our Arekere Office or Schedule a Tour</h2>
            <p>Walk in to compare available 1BHK and 1RK homes or book an in-person viewing with our local team.</p>
            <div className="about-visit-actions">
              <Link className="button button-primary" to="/properties">Browse Available Homes</Link>
              <Link className="about-enquiry-button" to="/#contact">Send an Enquiry</Link>
            </div>
          </div>
          <div className="about-office-card">
            <div className="about-office-detail">
              <img src={locationPinIcon} alt="" aria-hidden="true" />
              <div><strong>Office Address</strong><p>No. 93/3/25, Arekere, Bengaluru - 560076</p></div>
            </div>
            <div className="about-office-detail">
              <img src={phoneIcon} alt="" aria-hidden="true" />
              <div><strong>Phone</strong><a href="tel:+917899298916">+91 7899 298 916</a></div>
            </div>
            <div className="about-office-detail">
              <span aria-hidden="true">✉</span>
              <div><strong>Email</strong><a href="mailto:support@orvillestays.com">support@orvillestays.com</a></div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function PropertiesPage() {
  const { search } = useLocation();
  const selectedLocation = new URLSearchParams(search).get("location")?.toLowerCase() ?? "";
  const filteredProperties = properties.filter((property) => {
    if (!selectedLocation) return true;
    const selectedLocationName = allLocations.find((location) => location.toLowerCase() === selectedLocation);
    if (selectedLocationName && propertiesByLocation[selectedLocationName]) {
      return propertiesByLocation[selectedLocationName].includes(property.slug);
    }
    const propertyLocation = `${property.location} ${property.neighborhood}`.toLowerCase();
    const normalizedLocation = selectedLocation.replace("akshaya nagar", "akshayanagar");
    if (normalizedLocation === "btm layout") return propertyLocation.includes("btm");
    if (normalizedLocation === "akshayanagar") return propertyLocation.includes("akshayanagar");
    return propertyLocation.includes(normalizedLocation);
  });

  return (
    <main className="listing-page">
      <section className="listing-intro">
        <div>
          <h1>Listed properties</h1>
          <p>Find a furnished home that feels right. Browse our current collection below.</p>
        </div>
      </section>
      <PropertyGrid items={[...filteredProperties.filter((property) => !property.comingSoon), ...filteredProperties.filter((property) => property.comingSoon)]} featured />
    </main>
  );
}

function PropertyDetailsPage() {
  const { slug } = useParams();
  const property = properties.find((item) => item.slug === slug);
  const [galleryImages, setGalleryImages] = useState<string[]>(() => property ? property.images.slice(0, 5) : []);
  const [mobileGalleryIndex, setMobileGalleryIndex] = useState(0);
  const mobileGalleryRef = useRef<HTMLDivElement>(null);
  const [expandedBookingNotes, setExpandedBookingNotes] = useState<number[]>([]);
  const [zoomedImageIndex, setZoomedImageIndex] = useState<number | null>(null);
  const [hasReachedEnquiry, setHasReachedEnquiry] = useState(false);
  const enquiryCardRef = useRef<HTMLElement | null>(null);
  const enquiry = useEnquiryForm();
  const [copiedShare, setCopiedShare] = useState(false);

  useEffect(() => {
    setGalleryImages(property ? property.images.slice(0, 5) : []);
    setMobileGalleryIndex(0);
    setExpandedBookingNotes([]);
    setZoomedImageIndex(null);
    setHasReachedEnquiry(false);
    enquiry.reset();
    setCopiedShare(false);
    if (property) {
      document.title = property.titleTag ?? `${property.name}, Furnished ${property.configuration} in Bangalore | Orville Stays`;
      let descriptionTag = document.querySelector('meta[name="description"]');
      if (!descriptionTag) {
        descriptionTag = document.createElement("meta");
        descriptionTag.setAttribute("name", "description");
        document.head.appendChild(descriptionTag);
      }
      descriptionTag.setAttribute("content", property.metaDescription ?? property.description);
    }
  }, [property]);

  useEffect(() => {
    const enquiryCard = enquiryCardRef.current;
    if (!enquiryCard || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.12)) {
        setHasReachedEnquiry(true);
      }
    }, { threshold: 0.12 });
    observer.observe(enquiryCard);
    return () => observer.disconnect();
  }, [property]);

  useEffect(() => {
    if (zoomedImageIndex === null || !property) return;
    const imageCount = Math.min(property.images.length, 5);
    if (imageCount === 0) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setZoomedImageIndex(null);
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      const direction = event.key === "ArrowLeft" ? -1 : 1;
      setZoomedImageIndex((current) => current === null ? null : (current + direction + imageCount) % imageCount);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [zoomedImageIndex, property]);

  const swapWithMain = (thumbIndex: number) => {
    setGalleryImages((prev) => {
      const next = [...prev];
      const targetIndex = thumbIndex + 1;
      if (!next[targetIndex]) return prev;
      [next[0], next[targetIndex]] = [next[targetIndex], next[0]];
      return next;
    });
  };

  const scrollMobileGallery = (direction: -1 | 1) => {
    const gallery = mobileGalleryRef.current;
    if (gallery) gallery.scrollBy({ left: direction * gallery.clientWidth, behavior: "smooth" });
  };

  if (!property) {
    return (
      <main className="not-found">
        <p className="eyebrow">Property not found</p>
        <h1>We couldn’t find that home.</h1>
        <Link className="button button-primary" to="/properties">Browse all homes</Link>
      </main>
    );
  }

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${property.name} | Orville Stays`,
          text: `Check out ${property.name} (${property.configuration}) in ${property.neighborhood}`,
          url: shareUrl,
        });
        return;
      } catch {
        // User cancelled or share failed; fall back to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2000);
    } catch {
      // Ignore clipboard errors
    }
  };

  const zoomedImageCount = Math.min(property.images.length, 5);

  return (
    <main className="detail-page">
      <div className="detail-back-wrap">
        <Link className="detail-back-link" to="/properties">
          <img src={backButtonIcon} alt="" aria-hidden="true" />
          <span>Back to all properties</span>
        </Link>
        <button className="button button-primary detail-share-button" type="button" onClick={handleShare}>
          <svg className="share-button-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="18" cy="5" r="3" />
            <circle cx="6" cy="12" r="3" />
            <circle cx="18" cy="19" r="3" />
            <path d="m8.6 13.5 6.8 4M15.4 6.5 8.6 10.5" />
          </svg>
          <span>{copiedShare ? "Link copied!" : "Share property"}</span>
        </button>
      </div>

      <section className="detail-gallery" aria-label={`${property.name} photo gallery`}>
        <div className="gallery-main">
          {galleryImages[0] && (
            <button
              className="gallery-main-zoom"
              type="button"
              aria-label="Open main photo full screen"
              onClick={() => setZoomedImageIndex(Math.max(0, property.images.slice(0, 5).indexOf(galleryImages[0])))}
            >
              <img key={galleryImages[0]} src={galleryImages[0]} alt={`orville-${property.name}-image ${property.images.indexOf(galleryImages[0]) + 1}`} />
            </button>
          )}
        </div>
        <div className="gallery-thumbnails">
          {galleryImages.slice(1, 5).map((image, index) => (
            <button
              className="gallery-thumbnail"
              key={image}
              type="button"
              onClick={() => swapWithMain(index)}
              aria-label={`Swap ${property.name} photo ${index + 2} with main photo`}
            >
              <img src={image} alt={`orville-${property.name}-image ${index + 2}`} />
            </button>
          ))}
        </div>
        <div className="gallery-mobile">
          <div
            className="gallery-mobile-track"
            id="property-gallery-track"
            ref={mobileGalleryRef}
            role="group"
            aria-label={`${property.name} photos`}
            aria-roledescription="carousel"
            onScroll={(event) => {
              const track = event.currentTarget;
              setMobileGalleryIndex(Math.round(track.scrollLeft / track.clientWidth));
            }}
          >
            {property.images.slice(0, 5).map((image, index) => (
              <div className="gallery-mobile-slide" key={image} role="group" aria-roledescription="slide" aria-label={`Photo ${index + 1} of ${Math.min(property.images.length, 5)}`}>
                <button className="gallery-mobile-zoom" type="button" aria-label={`Open photo ${index + 1} full screen`} onClick={() => setZoomedImageIndex(index)}>
                  <img src={image} alt={`orville-${property.name}-image ${index + 1}`} />
                </button>
              </div>
            ))}
          </div>
          {property.images.length > 1 && (
            <>
              <button
                className="gallery-mobile-arrow gallery-mobile-previous"
                type="button"
                aria-label="Previous photo"
                aria-controls="property-gallery-track"
                disabled={mobileGalleryIndex === 0}
                onClick={() => scrollMobileGallery(-1)}
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
              <button
                className="gallery-mobile-arrow gallery-mobile-next"
                type="button"
                aria-label="Next photo"
                aria-controls="property-gallery-track"
                disabled={mobileGalleryIndex >= Math.min(property.images.length, 5) - 1}
                onClick={() => scrollMobileGallery(1)}
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
              <span className="gallery-mobile-counter" aria-live="polite">
                {mobileGalleryIndex + 1} / {Math.min(property.images.length, 5)}
              </span>
            </>
          )}
        </div>
      </section>
      {zoomedImageIndex !== null && (
        <div className="gallery-lightbox-backdrop" role="presentation" onClick={() => setZoomedImageIndex(null)}>
          <div
            className="gallery-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`${property.name} photo viewer`}
            onClick={(event) => event.stopPropagation()}
          >
            <button className="gallery-lightbox-close" type="button" aria-label="Close photo viewer" autoFocus onClick={() => setZoomedImageIndex(null)}>×</button>
            {zoomedImageCount > 1 && (
              <button
                className="gallery-lightbox-arrow gallery-lightbox-previous"
                type="button"
                aria-label="Previous photo"
                onClick={() => setZoomedImageIndex((current) => current === null ? null : (current - 1 + zoomedImageCount) % zoomedImageCount)}
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
            )}
            <img className="gallery-lightbox-image" src={property.images[zoomedImageIndex]} alt={`orville-${property.name}-image ${zoomedImageIndex + 1}`} />
            {zoomedImageCount > 1 && (
              <button
                className="gallery-lightbox-arrow gallery-lightbox-next"
                type="button"
                aria-label="Next photo"
                onClick={() => setZoomedImageIndex((current) => current === null ? null : (current + 1) % zoomedImageCount)}
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            )}
            <span className="gallery-lightbox-counter" aria-live="polite">{zoomedImageIndex + 1} / {zoomedImageCount}</span>
          </div>
        </div>
      )}

      <section className="detail-heading">
        <div>
          <div className="detail-title-row">
            <h1>{property.name}</h1>
            <span className="detail-config-badge">{property.configuration}</span>
          </div>
          <p className="detail-address"><img src={locationPinIcon} alt="" aria-hidden="true" /> {property.neighborhood}</p>
        </div>
        <div className="detail-price-pill">
          <strong>{property.price}/-</strong>
          <span>starting from</span>
        </div>
      </section>

      <div className="detail-content">
        <div className="detail-main-column">
          <div className="detail-highlights">
            <div className="detail-highlight-item">
              <span>Configuration</span>
              <strong>Fully Furnished</strong>
            </div>
            <div className="detail-highlight-item">
              <span>Deposit</span>
              <strong>1 Month Rent</strong>
            </div>
            <div className="detail-highlight-item">
              <span>Brokerage</span>
              <strong className="is-accent">Zero Brokerage</strong>
            </div>
            <div className="detail-highlight-item">
              <span>Support</span>
              <strong>24/7 Building Manager</strong>
            </div>
          </div>

          <section className="detail-section">
            <h2>About this home</h2>
            <p>{property.description}</p>
          </section>

          <section className="detail-section">
            <h2>What is included</h2>
            <div className="detail-amenities">
              {amenities.map((amenity, index) => (
                <div className="detail-amenity" key={amenity}>
                  <span className="amenity-icon" aria-hidden="true"><img src={amenityImages[index]} alt="" /></span>
                  <span>{amenity}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="detail-section">
            <h2>Transparent Lease Terms</h2>
            <div className="lease-terms-table">
              <div className="lease-terms-row">
                <span>Security Deposit</span>
                <strong>1 Month Deposit</strong>
              </div>
              <div className="lease-terms-row">
                <span>Transparent Notice Period</span>
                <strong>30 days</strong>
              </div>
              <div className="lease-terms-row">
                <span>No Lock-in Period</span>
                <strong>Flexible rental living</strong>
              </div>
              <div className="lease-terms-row">
                <span>Clear Rental Agreement</span>
                <strong>With the moving</strong>
              </div>
            </div>
          </section>

          <section className="detail-section">
            <h2>Things to know before you book</h2>
            <div className="booking-notes-grid updated-booking-notes">
              {[
                { heading: ["Booking", "amount"], detail: "5000, non-refundable", expandable: false },
                { heading: ["Clear Rental", "Agreement"], detail: "Review rental terms.", expandable: false },
                { heading: ["Notice", "Period"], detail: "Transparent Notice Period of 30 days.", expandable: false },
                { heading: ["Identity", "Verification"], detail: "Valid Government-issued ID must be submitted before check-in.", expandable: true },
                { heading: ["Utility &", "Additional", "Charges"], detail: "Electricity and utility charges will be communicated before booking.", expandable: true },
                { heading: ["Check-In", "Date"], detail: "Confirm your move-in date in advance to ensure hassle-free check-in experience.", expandable: true },
              ].map(({ heading, detail, expandable }, index) => {
                const isExpanded = expandedBookingNotes.includes(index);
                const descriptionId = `booking-note-description-${index}`;
                const headingText = heading.join(" ");
                return (
                  <div className="booking-note-item" key={headingText}>
                    <span className="booking-note-icon" aria-hidden="true"><img src={bookingNoteIcons[index]} alt="" /></span>
                    <div>
                      <strong className="booking-note-heading">
                        {heading.map((line, lineIndex) => (
                          <span className="booking-note-heading-line" key={lineIndex}>
                            {line}{lineIndex < heading.length - 1 ? " " : ""}
                          </span>
                        ))}
                      </strong>
                      <span className={`booking-note-description${isExpanded ? " is-expanded" : ""}`} id={descriptionId}>{detail}</span>
                      {expandable && (
                        <button
                          className="booking-note-more"
                          type="button"
                          aria-expanded={isExpanded}
                          aria-controls={descriptionId}
                          onClick={() => setExpandedBookingNotes((current) =>
                            isExpanded ? current.filter((noteIndex) => noteIndex !== index) : [...current, index]
                          )}
                        >
                          {isExpanded ? "See less" : "See more"}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="booking-notes-grid">
              <div className="booking-note-item">
                <span className="booking-note-icon" aria-hidden="true">₹</span>
                <div>
                  <strong>Booking amount</strong>
                  <span>₹6,000, non-refundable</span>
                </div>
              </div>
              <div className="booking-note-item">
                <span className="booking-note-icon" aria-hidden="true">✓</span>
                <div>
                  <strong>Clear Rental Agreement</strong>
                  <span>Zero deposit against a rental guarantee, or 2 months’ rent</span>
                </div>
              </div>
              <div className="booking-note-item">
                <span className="booking-note-icon" aria-hidden="true">◷</span>
                <div>
                  <strong>Utility &amp; Additional Charges</strong>
                  <span>Electricity and utility charges will be communicated before booking.</span>
                </div>
              </div>
              <div className="booking-note-item">
                <span className="booking-note-icon" aria-hidden="true">◷</span>
                <div>
                  <strong>Identity Verification</strong>
                  <span>Valid Government-issued ID must be submitted before check-in.</span>
                </div>
              </div>
              <div className="booking-note-item">
                <span className="booking-note-icon" aria-hidden="true">✦</span>
                <div>
                  <strong>Notice Period</strong>
                  <span>₹2,999 + GST</span>
                </div>
              </div>
              <div className="booking-note-item">
                <span className="booking-note-icon" aria-hidden="true">↺</span>
                <div>
                  <strong>Check-In Date</strong>
                  <span>Confirm your move-in date in advance to ensure hassle-free check-in experience.</span>
                </div>
              </div>
            </div>
          </section>

          <section className="detail-section location-section">
            <h2>Location</h2>
            <p>{property.neighborhood}</p>
            <div className="map-placeholder map-embed-wrap">
              <iframe className="property-map-embed" title={`${property.name} location map`} src={`https://www.google.com/maps?q=${encodeURIComponent(property.neighborhood)}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              <div className="map-road map-road-one" />
              <div className="map-road map-road-two" />
              <div className="map-road map-road-three" />
              <div className="map-block map-block-one" />
              <div className="map-block map-block-two" />
              <div className="map-block map-block-three" />
              <div className="map-marker" aria-hidden="true">⌂</div>
              <a className="button button-primary map-link" href={property.mapUrl} target="_blank" rel="noreferrer">
                Open in Google Maps <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="nearby-amenities">
              <h3>Points of Interest</h3>
              <ul className="nearby-amenities-list">
                {(nearbyAmenitiesBySlug[property.slug] ?? []).map((amenity) => (
                  <li key={amenity}>{amenity}</li>
                ))}
              </ul>
            </div>
          </section>
        </div>
        <aside className="enquiry-card" id="schedule-visit" ref={enquiryCardRef}>
          <p className="eyebrow">Make it yours</p>
          <h2>Send Us an Enquiry</h2>
          <p>Interested in {property.name} at {property.neighborhood}? Leave your details and we’ll get right back to you.</p>
          <form className="enquiry-form" onSubmit={enquiry.onSubmit}>
            <input className="form-honeypot" name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <label>
              <span>Full name *</span>
              <input name="fullName" type="text" autoComplete="name" placeholder="Your name" maxLength={15} pattern="[A-Za-z. ]{2,15}" onInput={(event) => { event.currentTarget.value = event.currentTarget.value.replace(/[^A-Za-z. ]/g, ""); }} required />
            </label>
            <label>
              <span>Phone number *</span>
              <input name="phone" type="tel" inputMode="numeric" autoComplete="tel" placeholder="+91 XXXXXXXXXX" pattern="[+]91[ ]?[0-9]{10}" title="Enter +91 followed by 10 digits" onInput={(event) => { event.currentTarget.value = event.currentTarget.value.replace(/[^0-9+ ]/g, "").replace(/(?!^)\+/g, ""); }} required />
            </label>
            <label>
              <span>Email address</span>
              <input name="email" type="email" autoComplete="email" placeholder="you@example.com" maxLength={120} />
            </label>
            <label>
              <span>Apartment type</span>
              <select name="apartmentType" defaultValue={property.configuration}>
                <option value="" disabled>Select apartment type</option>
                <option value="1 BHK">1 BHK</option>
                <option value="2 BHK">2 BHK</option>
                <option value="3 BHK">3 BHK</option>
                <option value="1 RK">1 RK</option>
              </select>
            </label>
            <label>
              <span>Preferred location</span>
              <input name="preferredLocation" type="text" maxLength={120} defaultValue={property.neighborhood} placeholder="e.g., Hulimavu, BTM Layout, Arekere" />
            </label>
            <EnquiryFormFooter status={enquiry.status} buttonClassName="button button-primary enquiry-cta" onClose={enquiry.reset} />
          </form>
        </aside>
      </div>

      <section className="section similar-section">
        <div className="section-heading">
          <div><p className="eyebrow">Keep exploring</p><h2>More homes nearby</h2></div>
          <Link className="button button-primary" to="/properties">View all <span aria-hidden="true">→</span></Link>
        </div>
        <PropertyGrid items={properties.filter((item) => item.slug !== property.slug).slice(0, 4)} />
      </section>
      {!hasReachedEnquiry && <a className="mobile-enquiry-cta" href="#schedule-visit">Enquire about this home</a>}
    </main>
  );
}

export default function App() {
  useScrollToTop();

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/properties" element={<PropertiesPage />} />
        <Route path="/properties/:slug" element={<PropertyDetailsPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/privacy-policy" element={<LegalPage title="Privacy Policy" sections={privacySections} />} />
        <Route path="/terms-of-use" element={<LegalPage title="Terms of Use" sections={termsSections} />} />
        <Route path="*" element={<PropertyDetailsPage />} />
      </Routes>
      <Footer />
    </>
  );
}
