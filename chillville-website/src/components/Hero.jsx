import { FaSnowflake } from 'react-icons/fa'

function Snowflakes() {
  const flakes = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 10}s`,
    duration: `${7 + Math.random() * 10}s`,
    size: `${0.6 + Math.random() * 1}rem`,
    opacity: 0.3 + Math.random() * 0.5,
  }))

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {flakes.map((f) => (
        <span
          key={f.id}
          className="snowflake text-white"
          style={{
            left: f.left,
            fontSize: f.size,
            opacity: f.opacity,
            animationDelay: f.delay,
            animationDuration: f.duration,
          }}
        >
          <FaSnowflake />
        </span>
      ))}
    </div>
  )
}

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #87CEEB 0%, #B8E4F0 40%, #5BC0CE 100%)',
      }}
    >
      <Snowflakes />

      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
        <div className="text-7xl sm:text-8xl mb-4 animate-float" role="img" aria-label="Penguin mascot">
          🐧
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-white drop-shadow-lg mb-4">
          Cool Down with Chillville Snowcones
        </h1>

        <p className="text-xl sm:text-2xl font-heading font-semibold text-white/90 mb-2">
          Stay Chill. Stay Sweet. Stay Chillville.
        </p>

        <p className="text-lg sm:text-xl text-white/80 mb-8 font-body">
          The finest shaved ice in the 505 — over 60+ flavors to choose from!
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#menu"
            className="px-8 py-3 bg-white text-frosty-teal font-bold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all"
          >
            View Our Menu
          </a>
          <a
            href="#events"
            className="px-8 py-3 bg-navy text-white font-bold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all"
          >
            Book an Event
          </a>
        </div>
      </div>
    </section>
  )
}
