export default function Home() {
  return (
    <div 
      className="min-h-screen bg-cover bg-center bg-fixed"
      style={{ backgroundImage: "url('/src/images/фон.jpg')" }}
    >
      {/* Header Section */}
      <header className="bg-blue-600 text-white p-6 bg-opacity-80">
        <nav className="container mx-auto flex justify-between items-center">
          <div className="text-3xl font-bold">Travel Time</div>
          <div className="flex space-x-8">
            <a href="#" className="hover:text-blue-200 transition">Home</a>
            <a href="#" className="hover:text-blue-200 transition">About Us</a>
            <a href="#" className="hover:text-blue-200 transition">Tours</a>
            <a href="#" className="hover:text-blue-200 transition">Reviews</a>
            <a href="#" className="hover:text-blue-200 transition">Contact</a>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="text-white py-24 bg-opacity-50">
        <div className="container mx-auto text-center">
          <h1 className="text-6xl font-bold mb-6">
            let's travel with us we will start a new adventure together with
          </h1>
          <p className="text-2xl mb-8">full of happiness and laughs</p>
          
          <div className="bg-white bg-opacity-90 rounded-lg p-8 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Where do you want to go</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-gray-100 rounded-lg p-6 text-center">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Mountain</h3>
                <img src="/src/images/mountain1.jpg" alt="Mountain 1" className="w-full h-48 object-cover rounded-lg" />
              </div>
              <div className="bg-gray-100 rounded-lg p-6 text-center">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Mountain</h3>
                <img src="/src/images/mountain2.jpg" alt="Mountain 2" className="w-full h-48 object-cover rounded-lg" />
              </div>
              <div className="bg-gray-100 rounded-lg p-6 text-center">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Mountain</h3>
                <img src="/src/images/mountain3.jpg" alt="Mountain 3" className="w-full h-48 object-cover rounded-lg" />
              </div>
              <div className="bg-gray-100 rounded-lg p-6 text-center">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Mountain</h3>
                <img src="/src/images/mountain4.jpg" alt="Mountain 4" className="w-full h-48 object-cover rounded-lg" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-20 bg-white bg-opacity-90">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">About US</h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              <strong>torsmuseum</strong> dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu od litora torquent per convibia nostra, per inceptos himeneos. Curabitur tempus urna at turpis condimentum lobortis.lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu od litora torquent per convibia nostra, per inceptos himeneos. Curabitur tempus urna at turpis condimentum lobortis.lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu od litora torquent per convibia nostra, per inceptos himeneos. Curabitur tempus urna at turpis condimentum lobortis.
            </p>
            
            <div className="border-t border-gray-300 my-12"></div>
            
            {/* Author section */}
            <div className="text-center">
              <img src="/src/images/author-arton.jpg" alt="Arton" className="w-24 h-24 rounded-full object-cover mx-auto mb-4" />
              <h3 className="text-2xl font-bold">Arton</h3>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}