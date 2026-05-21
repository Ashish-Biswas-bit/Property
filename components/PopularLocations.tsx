'use client';

export default function PopularLocations() {
  const cityData = {
    Lahore: {
      Plots: [
        { name: 'DHA Defence', count: '11,341' },
        { name: 'Bahria Town', count: '8,923' },
        { name: 'Johar Town', count: '5,672' },
        { name: 'Gulberg', count: '4,231' },
        { name: 'Wapda Town', count: '3,892' },
      ],
      Flats: [
        { name: 'DHA Defence', count: '2,341' },
        { name: 'Gulberg', count: '1,892' },
        { name: 'Johar Town', count: '1,456' },
        { name: 'Bahria Town', count: '1,234' },
        { name: 'Cantt', count: '987' },
      ],
      Houses: [
        { name: 'DHA Defence', count: '6,789' },
        { name: 'Bahria Town', count: '5,432' },
        { name: 'Gulberg', count: '4,567' },
        { name: 'Johar Town', count: '3,890' },
        { name: 'Model Town', count: '2,345' },
      ],
    },
    Karachi: {
      Plots: [
        { name: 'DHA City', count: '9,876' },
        { name: 'Bahria Town', count: '7,654' },
        { name: 'Clifton', count: '4,321' },
        { name: 'Gulshan-e-Iqbal', count: '3,456' },
        { name: 'North Nazimabad', count: '2,789' },
      ],
      Flats: [
        { name: 'Clifton', count: '3,456' },
        { name: 'DHA Defence', count: '2,890' },
        { name: 'Gulshan-e-Iqbal', count: '2,345' },
        { name: 'Bahria Town', count: '1,876' },
        { name: 'PECHS', count: '1,543' },
      ],
      Houses: [
        { name: 'DHA Defence', count: '5,678' },
        { name: 'Clifton', count: '4,567' },
        { name: 'Bahria Town', count: '3,890' },
        { name: 'Gulshan-e-Iqbal', count: '2,345' },
        { name: 'North Nazimabad', count: '1,876' },
      ],
    },
    Islamabad: {
      Plots: [
        { name: 'DHA Islamabad', count: '7,890' },
        { name: 'Bahria Town', count: '6,543' },
        { name: 'Gulberg Greens', count: '4,321' },
        { name: 'F-11 Sector', count: '2,345' },
        { name: 'E-11 Sector', count: '1,876' },
      ],
      Flats: [
        { name: 'F-11 Sector', count: '1,234' },
        { name: 'G-10 Sector', count: '987' },
        { name: 'DHA Islamabad', count: '876' },
        { name: 'Bahria Town', count: '765' },
        { name: 'Blue Area', count: '654' },
      ],
      Houses: [
        { name: 'DHA Islamabad', count: '4,567' },
        { name: 'Bahria Town', count: '3,890' },
        { name: 'F-11 Sector', count: '2,345' },
        { name: 'E-11 Sector', count: '1,876' },
        { name: 'G-10 Sector', count: '1,543' },
      ],
    },
  };

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
          Popular Locations in Pakistan
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {Object.entries(cityData).map(([city, categories]) => (
            <div key={city} className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-emerald-600">
                {city}
              </h3>

              {Object.entries(categories).map(([category, locations]) => (
                <div key={category} className="mb-6 last:mb-0">
                  <h4 className="text-sm font-semibold text-emerald-700 mb-3 uppercase tracking-wide">
                    {category}
                  </h4>
                  <ul className="space-y-2">
                    {locations.map((location, index) => (
                      <li key={index}>
                        <a
                          href="#"
                          className="flex justify-between items-center text-sm text-gray-700 hover:text-emerald-700 transition-colors group"
                        >
                          <span className="group-hover:underline">
                            {category} for sale in {location.name}
                          </span>
                          <span className="bg-gray-100 text-gray-600 text-xs font-semibold px-2 py-1 rounded-full group-hover:bg-emerald-100 group-hover:text-emerald-700 transition-colors">
                            {location.count}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
