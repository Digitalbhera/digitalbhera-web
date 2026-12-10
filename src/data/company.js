export const COMPANY = {
  name: "Digital Bhera",
  legalName: "Digital Bhera Software & AI Solutions",
  domain: "https://digitalbhera.com",
  displayDomain: "digitalbhera.com",
  tagline: "We transform your ideas into products",
  eyebrow: "DIGITAL BHERA • SOFTWARE & AI STUDIO",
  shortBio:
    "Digital Bhera is a full-service software engineering, web development, digital marketing, and AI/ML solutions company helping startups and global enterprises turn bold ideas into high-performing digital products.",
  address: {
    line1: "Office No. 7, Outside Chak Wala Darwaza (Chak Wala Gate)",
    city: "Bhera",
    district: "Sargodha",
    province: "Punjab",
    country: "Pakistan",
    full: "Office No. 7, Outside Chak Wala Darwaza (Chak Wala Gate), Bhera, Sargodha, Punjab, Pakistan",
    mapEmbedUrl:
      "https://www.google.com/maps?q=Bhera,Sargodha,Punjab,Pakistan&output=embed",
    mapDirectionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Chak+Wala+Gate+Bhera+Sargodha+Pakistan",
  },
  contact: {
    primaryEmail: "info@digitalbhera.com",
    secondaryEmail: "digitalbhera@gmail.com",
    primaryPhone: "+92 370 9106309",
    primaryPhoneRaw: "+923709106309",
    secondaryPhone: "+92 339 0351536",
    secondaryPhoneRaw: "+923390351536",
    whatsappNumber: "923390351536",
    whatsappDisplay: "+92 339 0351536",
    whatsappDefaultMsg:
      "Hello Digital Bhera! I would like to discuss a project with your team.",
    workingHours: [
      { days: "Monday – Friday", hours: "9:00 AM – 7:00 PM (PKT)" },
      { days: "Saturday", hours: "10:00 AM – 4:00 PM (PKT)" },
      { days: "Sunday", hours: "Closed (24/7 Priority Client Support Active)" },
    ],
  },
  socials: {
    facebook: "https://facebook.com/fb.digitalbhera",
    linkedin: "https://linkedin.com/company/digitalbhera",
    github: "https://github.com/Digitalbhera",
    instagram: "https://instagram.com/digitalbhera",
  },
  stats: [
    {
      id: "years",
      value: 6,
      suffix: "+",
      decimals: 0,
      label: "Years of Excellence",
      icon: "Award",
    },
    {
      id: "projects",
      value: 180,
      suffix: "+",
      decimals: 0,
      label: "Delivered Projects",
      icon: "Briefcase",
    },
    {
      id: "rating",
      value: 4.9,
      suffix: "/5",
      decimals: 1,
      label: "Client Ratings",
      icon: "Star",
    },
  ],
  heroRotatingPhrases: [
    "Custom Software Development",
    "AI & Machine Learning",
    "High-Converting Web Design",
    "Scalable E-commerce",
  ],
  heroTrustBadges: [
    "Trusted by Global Clients",
    "24/7 Dedicated Tech Support",
    "High Performance Solutions",
  ],
  clientCountries: [
    "Pakistan",
    "UAE (Dubai)",
    "Saudi Arabia",
    "Qatar",
    "Oman",
    "UK",
    "USA",
    "Canada",
    "Germany",
    "France",
    "Australia",
    "Singapore",
    "Worldwide",
  ],
  budgetOptions: [
    "Under $500",
    "$500 - $1,500",
    "$1,500 - $5,000",
    "$5,000+",
    "To be discussed",
  ],
  aboutHighlights: [
    {
      title: "Customer Support Available",
      subtitle: "Always here to help you",
      icon: "Headphones",
    },
    {
      title: "Quality Web Services",
      subtitle: "Quick, safe & reliable",
      icon: "Laptop",
    },
    {
      title: "Custom Web Development",
      subtitle: "Modern & responsive designs",
      icon: "Code2",
    },
    {
      title: "Hosting & Maintenance",
      subtitle: "Complete technical support",
      icon: "Server",
    },
    {
      title: "Fast & Secure Solutions",
      subtitle: "Quality you can trust",
      icon: "Shield",
    },
    {
      title: "Client Satisfaction",
      subtitle: "Your success is our priority",
      icon: "Award",
    },
  ],
  homeFaqs: [
    {
      number: "01",
      question: "What services does Digital Bhera offer for startups and enterprises?",
      answer:
        "Digital Bhera provides end-to-end Website Design & Development, E-commerce stores (Shopify, Magento, WooCommerce, custom), Mobile App Development (React Native, Flutter, Android, iOS), SEO & Digital Marketing, and production AI/ML, LLM, and Data Science BI solutions.",
    },
    {
      number: "02",
      question: "How long does it take to design and launch a custom website or software product?",
      answer:
        "A high-converting corporate website or landing page typically launches in 2 to 3 weeks. Full E-commerce storefronts take 3 to 5 weeks, while custom SaaS platforms, mobile apps, or AI/ML integrations are delivered in agile 2-week milestones over 6 to 14 weeks with staging demos throughout.",
    },
    {
      number: "03",
      question: "Do you work with international clients outside Pakistan?",
      answer:
        "Yes. While our engineering headquarters is located in Bhera, Sargodha, Punjab, over 70% of our clients operate across the UAE (Dubai), Saudi Arabia, UK, USA, Canada, Europe, and Australia. We align sprint calls with your timezone and communicate transparently via Slack, WhatsApp, Zoom, and Jira.",
    },
    {
      number: "04",
      question: "Will my website be SEO-friendly, mobile-responsive, and fast to load?",
      answer:
        "Every project we ship is built mobile-first with clean semantic HTML, Core Web Vitals optimization, WebP asset compression, structured JSON-LD schema markup, SSL security, and clean URL architecture so search engines index your pages effortlessly.",
    },
    {
      number: "05",
      question: "Do you provide post-launch maintenance, hosting setup, and 24/7 support?",
      answer:
        "Absolutely. Every launch includes a complimentary stabilization warranty, cloud deployment (Vercel, AWS, DigitalOcean, or Hostinger), security monitoring, automated backups, and flexible monthly support retainers so your product runs without downtime.",
    },
  ],
};

export function getWhatsAppUrl(customMessage) {
  const msg = encodeURIComponent(
    customMessage || COMPANY.contact.whatsappDefaultMsg
  );
  return `https://wa.me/${COMPANY.contact.whatsappNumber}?text=${msg}`;
}