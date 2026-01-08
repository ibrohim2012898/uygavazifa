
export const What = () => {
  return (
    <section className="bg-white py-20">
  <div className="max-w-7xl mx-auto px-6">

    <div className="flex items-center justify-between mb-12">
      <div>
        <p className="text-sm uppercase text-gray-500 mb-2">Ready to learn?</p>
        <h2 className="text-4xl font-bold text-gray-900">Featured Courses</h2>
      </div>

      <button className="hidden md:block px-5 py-2 border border-orange-500 text-orange-500 rounded-md hover:bg-orange-50 transition">
        View all courses
      </button>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

      <div className="flex bg-white rounded-lg shadow-sm border">
        <div className="bg-yellow-400 flex items-center justify-center p-6">
          <img src="/img/course-1.jpg" alt="" className="w-24 h-24 object-cover rounded-full" />
        </div>
        <div className="p-6">
          <span className="inline-block text-xs px-2 py-1 rounded bg-green-100 text-green-600 mb-3">
            Marketing
          </span>
          <h3 className="font-semibold text-lg mb-3">
            The Ultimate Google Ads Training Course
          </h3>
          <p className="text-sm text-gray-600">
            <span className="text-red-500 font-semibold">$100</span> | by Jerome Bell
          </p>
        </div>
      </div>

      <div className="flex bg-white rounded-lg shadow-sm border">
        <div className="bg-yellow-400 flex items-center justify-center p-6">
          <img src="/img/course-2.jpg" alt="" className="w-24 h-24 object-cover rounded-full" />
        </div>
        <div className="p-6">
          <span className="inline-block text-xs px-2 py-1 rounded bg-blue-100 text-blue-600 mb-3">
            Management
          </span>
          <h3 className="font-semibold text-lg mb-3">
            Product Management Fundamentals
          </h3>
          <p className="text-sm text-gray-600">
            <span className="text-red-500 font-semibold">$480</span> | by Marvin McKinney
          </p>
        </div>
      </div>

      <div className="flex bg-white rounded-lg shadow-sm border">
        <div className="bg-yellow-400 flex items-center justify-center p-6">
          <img src="/img/course-3.jpg" alt="" className="w-24 h-24 object-cover rounded-full" />
        </div>
        <div className="p-6">
          <span className="inline-block text-xs px-2 py-1 rounded bg-orange-100 text-orange-600 mb-3">
            HR & Recruiting
          </span>
          <h3 className="font-semibold text-lg mb-3">
            HR Management and Analytics
          </h3>
          <p className="text-sm text-gray-600">
            <span className="text-red-500 font-semibold">$200</span> | by Leslie Alexander
          </p>
        </div>
      </div>

      <div className="flex bg-white rounded-lg shadow-sm border">
        <div className="bg-yellow-400 flex items-center justify-center p-6">
          <img src="/img/course-4.jpg" alt="" className="w-24 h-24 object-cover rounded-full" />
        </div>
        <div className="p-6">
          <span className="inline-block text-xs px-2 py-1 rounded bg-green-100 text-green-600 mb-3">
            Marketing
          </span>
          <h3 className="font-semibold text-lg mb-3">
            Brand Management & PR Communications
          </h3>
          <p className="text-sm text-gray-600">
            <span className="text-red-500 font-semibold">$530</span> | by Kristin Watson
          </p>
        </div>
      </div>

      <div className="flex bg-white rounded-lg shadow-sm border">
        <div className="bg-yellow-400 flex items-center justify-center p-6">
          <img src="/img/course-5.jpg" alt="" className="w-24 h-24 object-cover rounded-full" />
        </div>
        <div className="p-6">
          <span className="inline-block text-xs px-2 py-1 rounded bg-blue-100 text-blue-600 mb-3">
            Management
          </span>
          <h3 className="font-semibold text-lg mb-3">
            Business Development Management
          </h3>
          <p className="text-sm text-gray-600">
            <span className="text-red-500 font-semibold">$400</span> | by Dianne Russell
          </p>
        </div>
      </div>

      <div className="flex bg-white rounded-lg shadow-sm border">
        <div className="bg-yellow-400 flex items-center justify-center p-6">
          <img src="/img/course-6.jpg" alt="" className="w-24 h-24 object-cover rounded-full" />
        </div>
        <div className="p-6">
          <span className="inline-block text-xs px-2 py-1 rounded bg-pink-100 text-pink-600 mb-3">
            Design
          </span>
          <h3 className="font-semibold text-lg mb-3">
            Graphic Design Basic
          </h3>
          <p className="text-sm text-gray-600">
            <span className="text-red-500 font-semibold">$500</span> | by Guy Hawkins
          </p>
        </div>
      </div>

    </div>
  </div>
</section>
  )
}
