const rows = [
  { nutrient: 'Calories', reg8: '70–100 kcal', cream8: '150–200 kcal', reg12: '100–150 kcal' },
  { nutrient: 'Total Fat', reg8: '0g', cream8: '3–5g', reg12: '0g' },
  { nutrient: 'Sodium', reg8: '5–15mg', cream8: '20–40mg', reg12: '10–20mg' },
  { nutrient: 'Total Carbs', reg8: '18–25g', cream8: '28–38g', reg12: '25–35g' },
  { nutrient: 'Sugars', reg8: '16–23g', cream8: '25–35g', reg12: '23–32g' },
  { nutrient: 'Protein', reg8: '0g', cream8: '1–2g', reg12: '0g' },
  { nutrient: 'Cholesterol', reg8: '0mg', cream8: '10–20mg', reg12: '0mg' },
]

const badges = [
  { icon: '✅', label: 'Gluten-Free' },
  { icon: '✅', label: 'Dairy-Free (without cream)' },
  { icon: '✅', label: 'Fat-Free (without cream)' },
  { icon: '✅', label: 'Nut-Free' },
  { icon: '⚡', label: 'Low Calorie' },
]

export default function Nutrition() {
  return (
    <section id="nutrition" className="py-20 bg-arctic-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy text-center mb-2">
          Nutritional Facts
        </h2>
        <p className="text-center text-soft-gray mb-10">Approximate values per serving</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full text-left border-collapse" role="table">
            <thead>
              <tr className="bg-gradient-to-r from-ice-blue to-frosty-teal text-white">
                <th className="p-3 rounded-tl-lg font-heading">Nutrient</th>
                <th className="p-3 font-heading">8oz Regular</th>
                <th className="p-3 font-heading">8oz with Cream</th>
                <th className="p-3 rounded-tr-lg font-heading">12oz Regular</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr
                  key={r.nutrient}
                  className={i % 2 === 0 ? 'bg-white' : 'bg-light-ice/30'}
                >
                  <td className="p-3 font-semibold text-navy">{r.nutrient}</td>
                  <td className="p-3 text-soft-gray">{r.reg8}</td>
                  <td className="p-3 text-soft-gray">{r.cream8}</td>
                  <td className="p-3 text-soft-gray">{r.reg12}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-sm text-soft-gray text-center mb-8 italic">
          Nutritional values are approximate estimates. Snow cones are naturally gluten-free,
          fat-free, and dairy-free unless cream or ice cream is added. Values vary by flavor,
          toppings, and portion size.
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          {badges.map((b) => (
            <span
              key={b.label}
              className="frost-card px-4 py-2 text-sm font-semibold text-navy inline-flex items-center gap-2"
            >
              <span aria-hidden="true">{b.icon}</span> {b.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
