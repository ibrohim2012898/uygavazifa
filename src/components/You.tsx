
export default function You() {
  return (
    <div>
<section className="py-20 bg-white">
  <div className="max-w-6xl mx-auto px-6">
    <div className="flex items-center justify-between mb-12">
      <div>
        <p className="text-xs text-gray-400 uppercase mb-1">Our blog</p>
        <h2 className="text-3xl font-bold">Latest posts</h2>
      </div>

      <button className="px-4 py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600 transition">
        Go to blog
      </button>
    </div>

    <div className="grid md:grid-cols-3 gap-8">
      <div>
        <div className=" rounded-xl p-6 mb-4">
          <img src="/img/image.png" alt="Podcast" />
        </div>
        <span className="text-xs text-gray-400 block mb-2">
          Marketing · September 4, 2020 · 36 min
        </span>
        <h3 className="font-semibold mb-3">
          What is traffic arbitrage and does it really make money?
        </h3>
        <a  className="text-sm text-orange-500 font-medium">
          Listen →
        </a>
      </div>

      <div>
        <div className=" rounded-xl p-6 mb-4">
          <img src="/img/i.svg" alt="Video" />
        </div>
        <span className="text-xs text-gray-400 block mb-2">
          Management · August 25, 2020 · 45 min
        </span>
        <h3 className="font-semibold mb-3">
          What to do and not to do if you want to get feedback on the product
        </h3>
        <a  className="text-sm text-orange-500 font-medium">
          Watch →
        </a>
      </div>

      <div>
        <div className=" rounded-xl p-6 mb-4">
          <img src="/img/image.svg" alt="Article" />
        </div>
        <span className="text-xs text-gray-400 block mb-2">
          HR & Recruiting · August 8, 2020 · 40 min
        </span>
        <h3 className="font-semibold mb-3">
          Should you choose a creative profession if you are attracted to creativity?
        </h3>
        <a  className="text-sm text-orange-500 font-medium">
          Read →
        </a>
      </div>
    </div>
  </div>
  <img className="mt-16" src="/img/Subscribe.png" alt="" />
</section>


    </div>
  )
}
