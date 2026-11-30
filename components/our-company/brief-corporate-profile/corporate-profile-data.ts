export type CorporateSection = {
  id: string
  number: string
  title: string
  eyebrow: string
  paragraphs: string[]
  points?: string[]
  imageKey: keyof typeof corporateProfileImages
}

export const corporateProfileImages = {
  overview: "/images/qamaris Container 4.jpg",
  business: "/images/QSLU FE.SEA.jpg",
  services: "/images/shipping-services.png",
  connectivity: "/images/QSL.-World-map-01.jpg.jpeg",
  operations: "/images/operational-excellence.png",
  safety: "/images/safety-responsibility.png",
  customer: "/images/customer commitment.jpg",
  future: "/images/future direction.jpg",
} as const

export const corporateSections: CorporateSection[] = [
  {
    id: "company-overview",
    number: "01",
    title: "Company Overview",
    eyebrow: "A dependable link in global trade",
    paragraphs: [
      "Qamaris Shipping Lines is a shipping and logistics company focused on moving cargo with care, clarity, and consistency. Maritime transportation connects producers, businesses, and communities across borders, and we work to make each connection dependable.",
      "From the first shipment conversation through delivery coordination, our approach is grounded in considered operations and lasting customer relationships. We bring together shipping services and logistics support to help businesses move forward with confidence.",
    ],
    imageKey: "overview",
  },
  {
    id: "our-business",
    number: "02",
    title: "Our Business",
    eyebrow: "Moving business forward",
    paragraphs: [
      "Our business is built around international shipping and the coordination that makes cargo movement work. Container shipping and maritime transportation provide a reliable backbone for trade, linking origin and destination through port-to-port services.",
      "We coordinate the practical details around each movement—from shipment planning and documentation to the connections that support cargo in transit. The goal is straightforward: a clear, dependable experience at every stage of the journey.",
    ],
    imageKey: "business",
  },
  {
    id: "shipping-services",
    number: "03",
    title: "Shipping Services",
    eyebrow: "Solutions shaped around the shipment",
    paragraphs: [
      "Every cargo movement has its own requirements. Our service approach brings maritime transportation together with coordinated logistics support, helping customers identify the right way to move their goods.",
    ],
    points: [
      "Container liner services",
      "Multimodal transport services",
      "Project and breakbulk services",
      "Global logistics services",
      "Chartering and shipping solutions",
    ],
    imageKey: "services",
  },
  {
    id: "global-connectivity",
    number: "04",
    title: "Global Connectivity",
    eyebrow: "Connections that reach beyond the port",
    paragraphs: [
      "International shipping depends on more than a vessel and a destination. Strong port coordination, trusted agency relationships, and timely information all contribute to smooth cargo movement across complex trade routes.",
      "Qamaris Shipping Lines approaches connectivity as a shared effort—aligning the people, processes, and transport links involved in a shipment. This perspective helps businesses navigate changing needs while keeping cargo moving with purpose.",
    ],
    imageKey: "connectivity",
  },
  {
    id: "operational-excellence",
    number: "05",
    title: "Operational Excellence",
    eyebrow: "Thoughtful planning. Consistent delivery.",
    paragraphs: [
      "Reliable service is built through disciplined coordination. We focus on professional planning, clear communication, and accurate documentation so customers can understand what is happening and what comes next.",
      "Schedules, handoffs, and changing operational conditions require attention throughout a shipment. By staying informed and working consistently, we aim to make each interaction more predictable and each movement better coordinated.",
    ],
    imageKey: "operations",
  },
  {
    id: "safety-responsibility",
    number: "06",
    title: "Safety & Responsibility",
    eyebrow: "Care in every part of the journey",
    paragraphs: [
      "Responsible shipping starts with safety awareness and accountability. We value careful cargo handling, professional standards, and considered decision-making across the activities involved in maritime transportation.",
      "We also recognize the importance of environmental responsibility in a changing industry. Our commitment is to conduct business thoughtfully, work with care, and continue strengthening the practices that support responsible operations.",
    ],
    imageKey: "safety",
  },
  {
    id: "customer-commitment",
    number: "07",
    title: "Customer Commitment",
    eyebrow: "Built on relationships, not transactions",
    paragraphs: [
      "Good shipping relationships are built through listening, responsiveness, and follow-through. We work to understand each customer’s requirements and provide clear communication throughout the shipment journey.",
      "Dependable service means being present when details matter: sharing useful updates, coordinating next steps, and treating every cargo movement with care. These principles guide how we support customers and build relationships for the long term.",
    ],
    imageKey: "customer",
  },
  {
    id: "future-direction",
    number: "08",
    title: "Our Future Direction",
    eyebrow: "Progress with purpose",
    paragraphs: [
      "The future of shipping will be shaped by stronger connections, smarter coordination, and a continued focus on responsible business. Qamaris Shipping Lines is committed to improving operational efficiency and embracing innovation that adds practical value to the customer experience.",
      "As we move forward, our ambition remains grounded: strengthen the connections that make trade possible, serve customers with consistency, and build sustainable business relationships for the long term.",
    ],
    imageKey: "future",
  },
]

export const CORPORATE_PROFILE_PDF = "/documents/qamaris-corporate-profile.pdf"
