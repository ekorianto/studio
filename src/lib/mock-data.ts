export type Sale = {
  month: string;
  region: 'North' | 'South' | 'East' | 'West';
  product: 'Gadget' | 'Widget' | 'Gizmo';
  quantity: number;
  revenue: number;
};

export const mockData: Sale[] = [
  { month: 'January', region: 'North', product: 'Gadget', quantity: 150, revenue: 15000 },
  { month: 'January', region: 'South', product: 'Widget', quantity: 120, revenue: 18000 },
  { month: 'February', region: 'East', product: 'Gizmo', quantity: 100, revenue: 25000 },
  { month: 'February', region: 'West', product: 'Gadget', quantity: 200, revenue: 20000 },
  { month: 'March', region: 'North', product: 'Widget', quantity: 180, revenue: 27000 },
  { month: 'March', region: 'South', product: 'Gizmo', quantity: 90, revenue: 22500 },
  { month: 'April', region: 'East', product: 'Gadget', quantity: 220, revenue: 22000 },
  { month: 'April', region: 'West', product: 'Widget', quantity: 130, revenue: 19500 },
  { month: 'May', region: 'North', product: 'Gizmo', quantity: 110, revenue: 27500 },
  { month: 'May', region: 'South', product: 'Gadget', quantity: 160, revenue: 16000 },
  { month: 'June', region: 'East', product: 'Widget', quantity: 190, revenue: 28500 },
  { month: 'June', region: 'West', product: 'Gizmo', quantity: 95, revenue: 23750 },
];

export const mockDataCSV = [
  "month,region,product,quantity,revenue",
  ...mockData.map(d => `${d.month},${d.region},${d.product},${d.quantity},${d.revenue}`)
].join('\n');
