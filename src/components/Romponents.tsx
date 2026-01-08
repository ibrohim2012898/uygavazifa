export default function Header() {
  return (
    <section className="bg-[#FEDCD1] pb-[1000px] py-20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 items-center gap-12">
        
        <div>
          <div className="flex items-center gap-2 mb-6">
            <div className="w-10 h-10 rounded-full bg-red-500 flex items-center justify-center">
              <span className="text-white text-sm">▶</span>
            </div>
            <span className="text-sm text-gray-600">Play showreel</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
            Enjoy studying <br />
            with Creat<span className="text-orange-500">ex</span> <br />
            Online Courses
          </h1>

          <div className="flex gap-4">
            <button className="border border-orange-500 text-orange-500 px-6 py-3 rounded-md hover:bg-orange-50 transition">
              About us
            </button>
            <button className="bg-orange-500 text-white px-6 py-3 rounded-md hover:bg-orange-600 transition">
              Explore courses
            </button>
          </div>
        </div>

        <div className="flex justify-center">
          <img
            src="/img/illustration (1).png"
            alt="Online education"
            className="max-w-md w-full"
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        <div>
          <p className="text-3xl font-bold text-gray-900">1200</p>
          <p className="text-sm text-gray-600">Students graduated</p>
        </div>
        <div>
          <p className="text-3xl font-bold text-gray-900">84</p>
          <p className="text-sm text-gray-600">Completed courses</p>
        </div>
        <div>
          <p className="text-3xl font-bold text-gray-900">16</p>
          <p className="text-sm text-gray-600">Qualified tutors</p>
        </div>
        <div>
          <p className="text-3xl font-bold text-gray-900">5</p>
          <p className="text-sm text-gray-600">Years of experience</p>
        </div>
      </div>
    </section>   
  )
}


