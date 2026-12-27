export const services = [
  {
    id: 'basic',
    name: 'Basic Car Wash',
    price: 20,
    duration: '30 minutes',
    description: 'Exterior washing to remove dirt and dust.',
    includes: ['Exterior rinse', 'Shampoo hand wash', 'Wheel and tyre wash', 'Towel dry'],
  },
  {
    id: 'wash-vacuum',
    name: 'Wash and Vacuum',
    price: 30,
    duration: '45 minutes',
    description: 'Exterior washing and interior vacuuming.',
    includes: ['Full exterior wash', 'Towel dry', 'Seat and carpet vacuum', 'Floor mat cleaning'],
  },
  {
    id: 'interior',
    name: 'Interior Detailing',
    price: 100,
    duration: '2-3 hours',
    description: 'Detailed cleaning of seats, dashboard and interior surfaces.',
    includes: ['Full interior vacuum', 'Seat cleaning', 'Dashboard and console cleaning', 'Door panel and inside window cleaning'],
  },
  {
    id: 'full',
    name: 'Full Vehicle Detailing',
    price: 220,
    duration: '4-5 hours',
    description: 'Interior and exterior cleaning, including polishing and waxing.',
    includes: ['Full exterior wash', 'Full interior detailing', 'Paint polishing', 'Protective waxing'],
  },
]

export function getService(id) {
  return services.find((service) => service.id === id)
}
