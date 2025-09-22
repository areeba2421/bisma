export default function BannerWebsite() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      {/* Banner Section */}
      <section className="relative w-full h-[80vh] flex items-center justify-center text-center">
        {/* Banner Image */}
        <img
          src="pic.jpg"
          alt="Banner"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>
        {/* Banner Content */}
        <div className="relative z-10 text-white px-6">
          <h1 className="text-5xl font-extrabold drop-shadow-lg">
            Welcome to Our Banner Website
          </h1>
          <p className="mt-4 text-lg text-gray-200">
            This is a simple website with just one powerful banner section.
          </p>
          <button className="mt-6 px-6 py-3 bg-blue-600 rounded-lg shadow-lg hover:bg-blue-700 hover:scale-105 transition">
            Explore Now
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 text-center py-6">
        <p>© 2025 Banner Website. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
