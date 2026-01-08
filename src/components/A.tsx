
export default function A() {
  return (
    <div className="bg-white">
      <section className="max-w-6xl mx-auto px-6 py-16">
        <p className="text-center text-sm text-gray-400 uppercase">
          Our benefits
        </p>
        <h2 className="text-center text-3xl font-bold mt-2">
          That’s how we do it
        </h2>

        <div className="mt-12 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-block mb-4 px-4 py-1 border border-orange-400 text-orange-500 rounded-full text-sm">
              Experienced tutors
            </span>

            <h3 className="text-xl font-semibold mb-3">
              Only practicing tutors
            </h3>

            <p className="text-gray-600">
              Unusual, accurate, and clear courses created by professionals.
            </p>
          </div>

          <div className="flex justify-center">
            <img
              src="/img/k.png"
              alt="illustration"
              className="max-w-sm"
            />
          </div>
        </div>
      </section>

      <section className="bg-orange-50 py-16">
        <div className="max-w-5xl mx-auto px-6">
          <p className="text-center text-sm text-gray-400 uppercase">
            Our events
          </p>
          <h2 className="text-center text-3xl font-bold mt-2 mb-10">
            Lectures & workshops
          </h2>

          <div className="space-y-4">
            <div className="bg-white rounded-xl p-5 flex items-center justify-between">
              <div className="flex gap-6">
                <div className="text-orange-500 font-bold text-xl">05</div>
                <div>
                  <p className="font-medium">
                    Formation of the organizational structure
                  </p>
                  <p className="text-sm text-gray-500">
                    Online master-class · 11:00 – 14:00
                  </p>
                </div>
              </div>
              <button className="px-4 py-2 border border-orange-400 text-orange-500 rounded-lg">
                View more
              </button>
              
            </div>
            <div className="space-y-4">
  <div className="flex items-center justify-between bg-white rounded-xl px-6 py-5 shadow-sm">
    <div className="flex items-center gap-6">
      <div className="text-center">
        <div className="text-2xl font-bold text-orange-500">24</div>
        <div className="text-sm text-gray-500">July</div>
      </div>

        <div>
        <p className="font-medium">
          Building a customer service department. Best Practices.
        </p>
        <p className="text-sm text-gray-500">
          11:00 – 12:30 · Online lecture
        </p>
      </div>
    </div>

   <button
      type="button"
      className="px-4 py-2 border border-orange-500 text-orange-500 rounded-lg hover:bg-orange-50 transition"
    >
      View more
    </button>
  </div>

  <div className="flex items-center justify-between bg-white rounded-xl px-6 py-5 shadow-sm">
    <div className="flex items-center gap-6">
      <div className="text-center">
        <div className="text-2xl font-bold text-orange-500">16</div>
        <div className="text-sm text-gray-500">July</div>
      </div>

      <div>
        <p className="font-medium">
          How to apply methods of speculative design in practice.
          Worldbuilding prototyping.
        </p>
        <p className="text-sm text-gray-500">
          10:00 – 13:00 · Online workshop
        </p>
      </div>
    </div>

    <button
      type="button"
      className="px-4 py-2 border border-orange-500 text-orange-500 rounded-lg hover:bg-orange-50 transition"
    >
      View more
    </button>
  </div>
</div>

          </div>
        </div>
        
      </section>
    </div>
  );
}
