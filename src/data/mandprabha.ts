export const PHONE = '7507000745';
export const PHONE_TEL = '+917507000745';
export const WHATSAPP_NUMBER = '917507000745';
export const EMAIL = 'salesmandrabhafpc01@gmail.com';
export const WEBSITE = 'www.agrogems.in';

export const mailto = (product: string) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(`Bulk Enquiry — ${product} (via AgroGems / shreeanna.life)`)}&body=${encodeURIComponent('Hello AgroGems / Mandprabha FPC,\n\nI would like a quote for:\nProduct: ' + product + '\nQuantity: \nDelivery location: \n\nThank you.')}`;

export const whatsapp = (product: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi AgroGems / Mandprabha FPC, I found you on shreeanna.life. I'd like a quote for: ${product}. Quantity: __, Delivery location: __`)}`;

export const rajma = [
  { name: 'Varun Rajma',                 color: '#D9C69A', note: 'Large, pale kidney bean with a soft cook' },
  { name: 'Chitra Rajma',                color: '#A85A3B', note: 'Speckled brown-red, classic North Indian rajma' },
  { name: 'Dark Red Kidney Beans',       color: '#7A1F1F', note: 'The Delhi-market favourite — rich colour, soft texture' },
  { name: 'Black Kidney Beans',          color: '#1C1C1C', note: 'Dense, earthy, holds shape well in slow cooking' },
  { name: 'Light Speckled Kidney Beans', color: '#E8D5B0', note: 'Cream base with fine red speckling' },
  { name: 'Red Speckled Kidney Beans',   color: '#B5493B', note: 'Bold speckled pattern, strong flavour' },
  { name: 'Disco Kidney Beans',          color: '#C9A0A0', note: 'Pink-speckled, popular in export mixes' },
  { name: 'Cranberry Beans',             color: '#C94F4F', note: 'Cream with deep maroon streaks' },
];

export const pulses = [
  { name: 'Chana (Bengal Gram)',       color: '#8B5A2B' },
  { name: 'Kabuli Chana (Chickpeas)',  color: '#D8B978' },
  { name: 'Green Moong',               color: '#5C8A3A' },
  { name: 'Udid (Urad)',               color: '#2E2A26' },
  { name: 'Chavli (Lobia / Cowpea)',   color: '#E8DCC0' },
  { name: 'Hulga (Horse Gram)',        color: '#7A4A2B' },
];

export const grains = [
  { name: 'Jowar', color: '#C9B490' },
  { name: 'Bajra', color: '#8B6D3F' },
  { name: 'Ragi',  color: '#8B4A2B' },
  { name: 'Maize', color: '#E8B23D' },
];

export const valueAdded = [
  { name: 'Jaggery Powder',   color: '#B5651D' },
  { name: 'Jaggery Granules', color: '#A0522D' },
  { name: 'Jaggery Block',    color: '#7B3F1D' },
  { name: 'Turmeric Finger',  color: '#D98E2A' },
  { name: 'Turmeric Powder',  color: '#E8A317' },
];

export const buyers = ['Godrej Agrovet Ltd.', 'Yogeshwar International', 'Nihar Traders', 'Shriniwas Agro Industries', 'Marvel Agro'];

export const directors = ['Rupali Satpute', 'Priya Dombe', 'Aarti Nilakhe', 'Vasanti Honrao', 'Anju Todkar'];

export const stats = [
  { value: '439',   label: 'Shareholder farmers' },
  { value: '195',   label: 'Women members (44.4%)' },
  { value: '100%',  label: 'Women-led board' },
  { value: '97.3%', label: 'Small & marginal farmers' },
  { value: '1,080 MT', label: 'Warehouse capacity' },
  { value: '₹6.9 Cr', label: 'Turnover, FY24–25' },
  { value: '45 kWp', label: 'Rooftop solar-powered' },
];

export const facility = [
  { img: '/images/mandprabha/facility-aerial.jpg',        label: 'Our Facility, Shikhar Shinganapur', sub: 'Aerial view — warehouse & processing units' },
  { img: '/images/mandprabha/warehouse-exterior.jpg',      label: '1,080 MT Warehouse',      sub: 'Year-round supply & price stability' },
  { img: '/images/mandprabha/color-sorter-machine.jpg',    label: 'Colour-Sortex Line',       sub: '4–5 TPH, export-grade finish' },
  { img: '/images/mandprabha/machinery-hall.jpg',           label: 'Cleaning & Grading Hall',  sub: '4 TPH, uniform size & purity' },
  { img: '/images/mandprabha/weighbridge-2.jpg',            label: 'Digital Weighbridge',      sub: 'Accurate bulk-load measurement on-site' },
  { img: '/images/mandprabha/solar/rooftop-panels.jpg',     label: '45 kWp Rooftop Solar',     sub: 'Grid-connected, powers the processing line' },
  { img: '/images/mandprabha/team-social-audit.jpg',        label: 'Our Team',                 sub: 'Directors & members, social audit, Nov 2025' },
];

export const solar = {
  capacity: '45 kWp',
  inverterCapacity: '50 kW',
  type: 'Grid-Connected Rooftop Solar',
  commissioned: '15 May 2026',
  panels: 'Goldi 580W × 78 nos',
  inverter: 'Deye Solar On-Grid Inverter × 1',
  structure: 'Solar structure with FRP walkway',
  poNumber: 'PUR-ORD-2026-2027-00003',
  beneficiary: 'Aarti Nilakhe, Director, Mandprabha FPC',
  photos: [
    { img: '/images/mandprabha/solar/rooftop-panels.jpg',      label: '45 kWp array on the warehouse roof' },
    { img: '/images/mandprabha/solar/handover.jpg',            label: 'System handover — inverter & AC distribution box' },
    { img: '/images/mandprabha/solar/orientation-training.jpg', label: 'Operations & safety orientation for the team' },
  ],
  partners: [
    {
      name: 'SELCO Foundation',
      role: 'Grant support',
      logo: '/images/mandprabha/brand/selco-foundation-logo.png',
      url: 'https://selcofoundation.org',
    },
    {
      name: 'TechEdge Solar Power Energy (SPE) India Pvt. Ltd.',
      role: 'EPC & O&M partner, Bengaluru',
      logo: '/images/mandprabha/brand/techedge-logo.png',
      url: 'https://techedgeindia.co.in',
    },
  ],
};

export const faqs = [
  {
    q: 'Do you supply rajma and pulses in bulk / wholesale quantities?',
    a: 'Yes. Mandprabha FPC (trading as AgroGems) runs a 1,080 MT warehouse and a 4–5 TPH colour-sortex and cleaning line, so we regularly fulfil bulk B2B orders for traders, processors, and retailers — including buyers like Godrej Agrovet and Yogeshwar International. WhatsApp, email, or call us with your required quantity and delivery location for a quote.',
  },
  {
    q: 'What is the minimum order quantity (MOQ)?',
    a: 'We work with both trade-lot and smaller retail-pack quantities. Tell us your volume and use case (retail, food processing, export) and we\'ll confirm what we can fulfil from current stock or the next harvest cycle.',
  },
  {
    q: 'Is Satara Signature Rajma grown organically?',
    a: 'Our rajma and pulses are grown by smallholder women farmers in the drought-hill terrain of Man Taluka using low-input, traditional farming practices suited to the region\'s soil and rainfall. Ask us for specific lot details and farming-practice documentation for your order.',
  },
  {
    q: 'Where are you located, and can I visit?',
    a: 'Our warehouse and processing facility is at Gat No. 74/1, 74/2, Guptling Road, Shikhar Shinganapur, Taluka Man, District Satara, Maharashtra 415508. Buyers and partners are welcome to visit — contact us to schedule a visit.',
  },
  {
    q: 'How do I place an order or get a price quote?',
    a: `WhatsApp or call ${PHONE}, or email ${EMAIL}, with the product, quantity, and delivery location. We typically respond with pricing and lead time within a few business days.`,
  },
];

export const address = {
  line1: 'Gat No. 74/1, 74/2, Guptling Road, Shikhar Shinganapur',
  line2: 'Taluka Man, District Satara, Maharashtra 415508',
  lat: 17.842075,
  lng: 74.674676,
};
