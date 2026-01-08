export default function Why() {
  return (

<section className="bg-white py-20">
  <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

    <div className="flex justify-center">
      <img
        src="/img/image (23).png"
        alt="Student learning online"
        className="rounded-lg max-w-full h-auto"
      />
    </div>

    <div>
      <p className="text-sm uppercase tracking-wide text-gray-500 mb-2">
        Who we are
      </p>

      <h2 className="text-4xl font-bold text-gray-900 mb-6">
        Why Createx?
      </h2>

      <ul className="space-y-4 mb-8">
        <li className="flex gap-3">
          <span className="text-orange-500">✔</span>
          <p className="text-gray-700">
            A fermentum in morbi pretium aliquam adipiscing donec tempus.
          </p>
        </li>
        <li className="flex gap-3">
          <span className="text-orange-500">✔</span>
          <p className="text-gray-700">
            Vulputate placerat amet pulvinar lorem nisl.
          </p>
        </li>
        <li className="flex gap-3">
          <span className="text-orange-500">✔</span>
          <p className="text-gray-700">
            Consequat feugiat habitant gravida quisque elit bibendum.
          </p>
        </li>
        <li className="flex gap-3">
          <span className="text-orange-500">✔</span>
          <p className="text-gray-700">
            Etiam duis lobortis in fames ultrices commodo nibh.
          </p>
        </li>
        <li className="flex gap-3">
          <span className="text-orange-500">✔</span>
          <p className="text-gray-700">
            Tincidunt sagittis neque sem ac eget.
          </p>
        </li>
      </ul>

      <button className="bg-orange-500 text-white px-6 py-3 rounded-md hover:bg-orange-600 transition">
        More about us
      </button>
    </div>

  </div>
  
</section>

  )
}
