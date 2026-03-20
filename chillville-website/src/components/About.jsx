import { FaPhone, FaEnvelope, FaInstagram } from 'react-icons/fa'

const contacts = [
  {
    icon: <FaPhone className="text-3xl text-frosty-teal" />,
    label: 'Phone',
    value: '505-576-0624',
    href: 'tel:5055760624',
  },
  {
    icon: <FaEnvelope className="text-3xl text-frosty-teal" />,
    label: 'Email',
    value: 'Chillville030@gmail.com',
    href: 'mailto:Chillville030@gmail.com',
  },
  {
    icon: <FaInstagram className="text-3xl text-frosty-teal" />,
    label: 'Instagram',
    value: '@chillville_505_snowcones',
    href: 'https://instagram.com/chillville_505_snowcones',
  },
]

export default function About() {
  return (
    <section id="about" className="py-20 bg-arctic-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy text-center mb-6">
          About Chillville
        </h2>

        <p className="text-lg text-soft-gray text-center max-w-3xl mx-auto mb-12 leading-relaxed">
          Chillville Snowcones is a locally owned and operated shaved ice business proudly serving
          Albuquerque, New Mexico. We specialize in premium shaved ice made with high-quality syrups
          in over 60 flavors. Our mission is simple: bring joy, refreshment, and a little chill to
          every customer. From neighborhood kids to corporate events, Chillville is all about
          community, fun, and flavor.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {contacts.map((c) => (
            <a
              key={c.label}
              href={c.href}
              className="frost-card p-6 text-center"
              target={c.label === 'Instagram' ? '_blank' : undefined}
              rel={c.label === 'Instagram' ? 'noopener noreferrer' : undefined}
              aria-label={`${c.label}: ${c.value}`}
            >
              <div className="flex justify-center mb-3">{c.icon}</div>
              <h3 className="font-heading font-bold text-navy text-lg mb-1">{c.label}</h3>
              <p className="text-soft-gray text-sm break-all">{c.value}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
