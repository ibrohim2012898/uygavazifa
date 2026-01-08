export default function Header() {
  return (
    <div className="flex justify-between items-center bg-[#FEDCD1] pb-14 pt-10 min-h-[-1000px]">
      <img src="/img/logo.png" alt="" />
      <ul className="flex gap-10">
        <li>About Us</li>
        <li>Courses</li>
        <li>Events</li>
        <li>Blog</li>
        <li>Contact</li>
      </ul>

      <div className="flex gap-8">
        <button
          className="w-[207px]  h-[52px] flex items-center justify-center gap-[10px] px-[40px] rounded-[4px] text-white font-medium bg-gradient-to-r from-[#FF3F3A] to-[#F75E05] hover:opacity-90  transition">    Get consultation
        </button>
        <h1 className="mt-3">Log in / Register</h1>
      </div>
    </div>
  )
}
