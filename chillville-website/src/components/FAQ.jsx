import { useState } from 'react'
import { FaSnowflake, FaChevronDown } from 'react-icons/fa'

const funFacts = [
  'Shaved ice originated in Japan (known as kakigori) over 1,000 years ago.',
  'Snow cones and shaved ice are different — shaved ice has a finer, smoother texture that absorbs flavor better.',
  'The average American eats about 3–4 snow cones per summer.',
  'Shaved ice is one of the lowest-calorie frozen treats available.',
]

const faqs = [
  {
    q: 'Are your snow cones gluten-free?',
    a: 'Yes! Our standard shaved ice is naturally gluten-free and dairy-free. Cream and ice cream add-ons contain dairy.',
  },
  {
    q: 'Do you have sugar-free options?',
    a: 'Ask us about our sugar-free syrup flavors — we carry several for health-conscious customers.',
  },
  {
    q: 'Where are you located?',
    a: 'We are mobile! Follow us on Instagram and Facebook for our current location and schedule.',
  },
  {
    q: 'Do you serve year-round?',
    a: 'Our peak season is spring through fall, but follow our socials for winter pop-ups and holiday events!',
  },
]

function Accordion({ q, a }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="frost-card overflow-hidden">
      <button
        className="w-full flex items-center justify-between p-5 text-left"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span className="font-heading font-bold text-navy pr-4">{q}</span>
        <FaChevronDown
          className={`text-frosty-teal flex-shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>
      {open && (
        <div className="px-5 pb-5 text-soft-gray leading-relaxed">
          {a}
        </div>
      )}
    </div>
  )
}

export default function FAQ() {
  return (
    <section id="faq" className="py-20 bg-arctic-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy text-center mb-10">
          Cool Facts & FAQ
        </h2>

        {/* Fun Facts */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
          {funFacts.map((fact, i) => (
            <div key={i} className="frost-card p-5 text-center">
              <FaSnowflake className="text-frosty-teal text-2xl mx-auto mb-3" aria-hidden="true" />
              <p className="text-soft-gray text-sm leading-relaxed">{fact}</p>
            </div>
          ))}
        </div>

        {/* FAQ Accordion */}
        <h3 className="font-heading font-bold text-navy text-xl text-center mb-6">
          Frequently Asked Questions
        </h3>
        <div className="max-w-2xl mx-auto space-y-4">
          {faqs.map((item) => (
            <Accordion key={item.q} q={item.q} a={item.a} />
          ))}
        </div>
      </div>
    </section>
  )
}
