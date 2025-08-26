// Mock data for the SupplySight application

export interface Warehouse {
  code: string
  name: string
  city: string
  country: string
}

export interface Product {
  id: string
  name: string
  sku: string
  warehouse: string
  stock: number
  demand: number
}

export interface KPI {
  date: string
  stock: number
  demand: number
}

export const warehouses: Warehouse[] = [
  { code: 'BLR-A', name: 'Bangalore Manufacturing Hub', city: 'Bangalore', country: 'India' },
  { code: 'PNQ-C', name: 'Pune Central Distribution', city: 'Pune', country: 'India' },
  { code: 'DEL-B', name: 'Delhi North Operations', city: 'Delhi', country: 'India' },
  { code: 'NYC', name: 'New York Central', city: 'New York', country: 'USA' },
  { code: 'LAX', name: 'Los Angeles Hub', city: 'Los Angeles', country: 'USA' },
  { code: 'CHI', name: 'Chicago Distribution', city: 'Chicago', country: 'USA' },
  { code: 'MIA', name: 'Miami Southeast', city: 'Miami', country: 'USA' },
  { code: 'SEA', name: 'Seattle Northwest', city: 'Seattle', country: 'USA' },
  { code: 'LON', name: 'London European Hub', city: 'London', country: 'UK' },
  { code: 'TOK', name: 'Tokyo Asia Pacific', city: 'Tokyo', country: 'Japan' },
]

export const products: Product[] = [
  {
    id: 'P-1001',
    name: '12mm Hex Bolt',
    sku: 'HEX-12-100',
    warehouse: 'BLR-A',
    stock: 180,
    demand: 120,
  },
  {
    id: 'P-1002',
    name: 'Steel Washer',
    sku: 'WSR-08-500',
    warehouse: 'BLR-A',
    stock: 50,
    demand: 80,
  },
  { id: 'P-1003', name: 'M8 Nut', sku: 'NUT-08-200', warehouse: 'PNQ-C', stock: 80, demand: 80 },
  {
    id: 'P-1004',
    name: 'Bearing 608ZZ',
    sku: 'BRG-608-50',
    warehouse: 'DEL-B',
    stock: 24,
    demand: 120,
  },
  {
    id: 'P-1005',
    name: 'Stainless Steel Screw M6x30',
    sku: 'SCR-06-300',
    warehouse: 'BLR-A',
    stock: 250,
    demand: 180,
  },
  {
    id: 'P-1006',
    name: 'Rubber Gasket 50mm',
    sku: 'GSK-50-100',
    warehouse: 'MUM-D',
    stock: 95,
    demand: 45,
  },
  {
    id: 'P-1007',
    name: 'Ball Bearing 6202',
    sku: 'BRG-6202-25',
    warehouse: 'DEL-B',
    stock: 150,
    demand: 200,
  },
  {
    id: 'P-1008',
    name: 'Allen Key Set',
    sku: 'ALK-SET-10',
    warehouse: 'CHN-E',
    stock: 40,
    demand: 65,
  },
  {
    id: 'P-1009',
    name: 'PVC Pipe 20mm x 3m',
    sku: 'PVC-20-3000',
    warehouse: 'KOL-F',
    stock: 120,
    demand: 90,
  },
  {
    id: 'P-1010',
    name: 'Copper Wire 2.5mm²',
    sku: 'CWR-25-1000',
    warehouse: 'BLR-A',
    stock: 300,
    demand: 220,
  },
  {
    id: 'P-1011',
    name: 'Spring Lock Washer M10',
    sku: 'SLW-10-250',
    warehouse: 'PNQ-C',
    stock: 180,
    demand: 160,
  },
  {
    id: 'P-1012',
    name: 'Silicon Sealant 310ml',
    sku: 'SIL-310-50',
    warehouse: 'MUM-D',
    stock: 75,
    demand: 110,
  },
  {
    id: 'P-1013',
    name: 'Chain Link 8mm',
    sku: 'CHN-08-500',
    warehouse: 'DEL-B',
    stock: 200,
    demand: 85,
  },
  {
    id: 'P-1014',
    name: 'Pneumatic Fitting 6mm',
    sku: 'PNF-06-100',
    warehouse: 'CHN-E',
    stock: 60,
    demand: 95,
  },
  {
    id: 'P-1015',
    name: 'Metal Bracket L-Shape',
    sku: 'BRK-L-150',
    warehouse: 'KOL-F',
    stock: 45,
    demand: 75,
  },
  {
    id: 'P-1016',
    name: 'O-Ring 25x3mm',
    sku: 'ORG-25-1000',
    warehouse: 'BLR-A',
    stock: 400,
    demand: 320,
  },
  {
    id: 'P-1017',
    name: 'Toggle Switch SPDT',
    sku: 'TSW-SPDT-20',
    warehouse: 'PNQ-C',
    stock: 35,
    demand: 55,
  },
  {
    id: 'P-1018',
    name: 'Nylon Cable Tie 200mm',
    sku: 'CTI-200-500',
    warehouse: 'MUM-D',
    stock: 280,
    demand: 190,
  },
  {
    id: 'P-1019',
    name: 'Hydraulic Hose 10mm',
    sku: 'HYH-10-2000',
    warehouse: 'DEL-B',
    stock: 90,
    demand: 140,
  },
  {
    id: 'P-1020',
    name: 'Precision Gear 24T',
    sku: 'GER-24-10',
    warehouse: 'CHN-E',
    stock: 15,
    demand: 30,
  },
]

// Generate KPI data based on date range
export const generateKPIs = (range: string): KPI[] => {
  let days: number
  if (range === '7d') {
    days = 7
  } else if (range === '14d') {
    days = 14
  } else {
    days = 30
  }

  const kpis: KPI[] = []

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)

    const baseStock = products.reduce((sum, p) => sum + p.stock, 0)
    const baseDemand = products.reduce((sum, p) => sum + p.demand, 0)

    const stockVariation = Math.floor(Math.random() * 200) - 100 // ±100
    const demandVariation = Math.floor(Math.random() * 150) - 75 // ±75

    kpis.push({
      date: date.toISOString().split('T')[0],
      stock: Math.max(0, baseStock + stockVariation),
      demand: Math.max(0, baseDemand + demandVariation),
    })
  }

  return kpis
}

// Update product demand
export const updateProductDemand = (id: string, demand: number): Product | null => {
  const productIndex = products.findIndex((p) => p.id === id)
  if (productIndex === -1) return null

  products[productIndex] = { ...products[productIndex], demand }
  return products[productIndex]
}

// Transfer stock between warehouses
export const transferProductStock = (
  id: string,
  from: string,
  to: string,
  qty: number
): Product | null => {
  const productIndex = products.findIndex((p) => p.id === id && p.warehouse === from)
  if (productIndex === -1) return null

  const product = products[productIndex]

  if (product.stock < qty) return null

  if (!warehouses.find((w) => w.code === to)) return null

  products[productIndex] = {
    ...product,
    stock: product.stock - qty,
    warehouse: to,
  }

  return products[productIndex]
}
