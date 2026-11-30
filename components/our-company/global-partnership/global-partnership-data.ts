export type GlobalPartnershipRegion = {
  id: string
  name: string
  coordinates: [number, number]
  description: string
  markets: string[]
  ports: string[]
}

export const dubaiHeadquarters: [number, number] = [55.2708, 25.2048]

export const globalPartnershipRegions: GlobalPartnershipRegion[] = [
  {
    id: 'far-east',
    name: 'The Far East',
    coordinates: [127, 36],
    description: 'Supporting cargo connections across established East Asian trade markets.',
    markets: ['China', 'South Korea', 'Japan', 'Taiwan'],
    ports: ['Shanghai', 'Ningbo', 'Qingdao', 'Busan'],
  },
  {
    id: 'southeast-asia',
    name: 'Southeast Asia',
    coordinates: [111, 7],
    description: 'Connecting businesses with key markets across Southeast Asia.',
    markets: ['Singapore', 'Malaysia', 'Thailand', 'Vietnam', 'Indonesia'],
    ports: ['Singapore', 'Port Klang', 'Tanjung Pelepas', 'Ho Chi Minh City'],
  },
  {
    id: 'south-asia',
    name: 'South Asia',
    coordinates: [78, 20],
    description: 'Supporting trade connections across South Asian markets.',
    markets: ['Bangladesh', 'Sri Lanka', 'India', 'Nepal'],
    ports: ['Chittagong', 'Colombo', 'Nhava Sheva', 'Mundra'],
  },
  {
    id: 'middle-east',
    name: 'Middle East',
    coordinates: [48, 29],
    description: 'Linking regional markets throughout the Middle East.',
    markets: ['UAE', 'Oman', 'Saudi Arabia', 'Qatar', 'Bahrain', 'Kuwait'],
    ports: ['Jebel Ali', 'Sohar', 'Salalah', 'Dammam'],
  },
  {
    id: 'east-africa',
    name: 'East Africa',
    coordinates: [39, -3],
    description: 'Supporting trade across East African markets and routes.',
    markets: ['Kenya', 'Tanzania', 'Djibouti', 'Ethiopia'],
    ports: ['Mombasa', 'Dar es Salaam', 'Djibouti'],
  },
  {
    id: 'south-africa',
    name: 'South Africa',
    coordinates: [25, -29],
    description: 'Connecting South Africa with surrounding Southern African markets.',
    markets: ['South Africa', 'Surrounding Southern African markets'],
    ports: ['Durban', 'Cape Town', 'Port Elizabeth'],
  },
  {
    id: 'central-africa',
    name: 'Central Africa',
    coordinates: [18, 2],
    description: 'Supporting trade links across Central African markets.',
    markets: ['Democratic Republic of Congo', 'Cameroon', 'Gabon', 'Surrounding Central African markets'],
    ports: ['Douala', 'Pointe-Noire', 'Matadi'],
  },
  {
    id: 'americas-beyond',
    name: 'Americas and Beyond',
    coordinates: [-86, 20],
    description: 'Connecting trade with North American, South American, and other international markets.',
    markets: ['North America', 'South America', 'Other international markets'],
    ports: ['New York', 'Los Angeles', 'Santos', 'Vancouver'],
  },
]
