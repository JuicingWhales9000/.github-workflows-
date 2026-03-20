import { FaSnowflake } from 'react-icons/fa'

const menuOptions = [
  {
    title: 'Menu Option 1 — Regular',
    features: [
      'Up to 2 flavors per snow cone',
      '30 classic flavors to pick from',
      'Served in 8oz or 12oz cups',
      'Perfect for a quick cool-down',
    ],
    price: '$5/hour per person',
    note: 'Min 2 hours for events',
    accent: 'from-ice-blue to-light-ice',
  },
  {
    title: 'Menu Option 2 — Full Menu',
    features: [
      'Includes ice cream and cream toppings',
      'Up to 3 flavors per snow cone',
      'Over 60+ flavors to choose from',
      'The ultimate Chillville experience',
    ],
    price: '$7/hour per person',
    note: 'Min 2 hours for events',
    accent: 'from-frosty-teal to-ice-blue',
  },
]

export default function Menu() {
  return (
    <section id="menu" className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy text-center mb-2">
          Our Menu
        </h2>
        <p className="text-center text-soft-gray mb-10 text-lg">Choose 1 of the 2 options</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {menuOptions.map((opt) => (
            <div key={opt.title} className="frost-card overflow-hidden">
              <div className={`bg-gradient-to-r ${opt.accent} p-5`}>
                <h3 className="font-heading font-bold text-white text-xl">{opt.title}</h3>
              </div>
              <div className="p-6">
                <ul className="space-y-3 mb-6">
                  {opt.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-soft-gray">
                      <FaSnowflake className="text-frosty-teal mt-1 flex-shrink-0" aria-hidden="true" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="border-t border-light-ice pt-4 text-center">
                  <span className="text-2xl font-heading font-bold text-navy">{opt.price}</span>
                  <p className="text-sm text-soft-gray mt-1">({opt.note})</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-soft-gray mt-8 text-sm italic">
          All event menus include unlimited snow cones in 8oz and 12oz cups.
        </p>
      </div>
    </section>
  )
}
