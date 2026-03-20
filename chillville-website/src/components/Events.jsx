const eventTypes = [
  { emoji: '🎂', label: 'Birthday Parties' },
  { emoji: '🏢', label: 'Corporate Events & Team Appreciation' },
  { emoji: '🏫', label: 'School Events & Fundraisers' },
  { emoji: '🎪', label: 'Community Festivals & Block Parties' },
  { emoji: '🎓', label: 'Graduation Parties' },
  { emoji: '👶', label: 'Baby Showers & Gender Reveals' },
  { emoji: '💒', label: 'Weddings & Receptions' },
  { emoji: '⛪', label: 'Church & Nonprofit Events' },
]

export default function Events() {
  return (
    <section id="events" className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy text-center mb-2">
          We Specialize in Events!
        </h2>
        <p className="text-center text-soft-gray text-lg mb-10">
          Chillville brings the party to you with our mobile snow cone service.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-12">
          {eventTypes.map((e) => (
            <div
              key={e.label}
              className="frost-card p-5 text-center"
            >
              <div className="text-4xl mb-2" role="img" aria-label={e.label}>
                {e.emoji}
              </div>
              <p className="font-semibold text-navy text-sm">{e.label}</p>
            </div>
          ))}
        </div>

        <div className="frost-card p-8 text-center max-w-2xl mx-auto">
          <h3 className="font-heading font-bold text-navy text-xl mb-4">How to Book</h3>
          <p className="text-soft-gray mb-2">
            Call us at{' '}
            <a href="tel:5055760624" className="text-frosty-teal font-semibold hover:underline">
              505-576-0624
            </a>
            , email{' '}
            <a href="mailto:Chillville030@gmail.com" className="text-frosty-teal font-semibold hover:underline">
              Chillville030@gmail.com
            </a>
            , or DM us on Instagram{' '}
            <a
              href="https://instagram.com/chillville_505_snowcones"
              target="_blank"
              rel="noopener noreferrer"
              className="text-frosty-teal font-semibold hover:underline"
            >
              @chillville_505_snowcones
            </a>
            .
          </p>
          <p className="text-soft-gray mb-6 text-sm">
            We recommend booking at least 1–2 weeks in advance.
          </p>
          <a
            href="mailto:Chillville030@gmail.com?subject=Event%20Booking%20Inquiry"
            className="inline-block px-8 py-3 bg-gradient-to-r from-frosty-teal to-ice-blue text-white font-bold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all"
          >
            Book Your Event Now
          </a>
        </div>
      </div>
    </section>
  )
}
