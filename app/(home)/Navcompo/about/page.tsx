export default function About() {
  return (
    <section className="bg-gray-50 py-16 px-4">
      <div className="max-w-2xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-3xl font-bold text-gray-900 mb-6">About</h2>

        {/* Description */}
        <p className="text-lg font-medium text-gray-700 leading-relaxed">
          Hi, I'm SJ, and I created this space with a simple vision – to bring you high-quality, stylish, and sustainable tote bags that you can use every day. I’ve always believed that a tote bag is more than just an accessory; it’s a companion that carries your essentials, your personality, and your story.

This store was built with love and care to provide tote bags that are practical, eco-friendly, and designed to fit into every part of your lifestyle — whether you’re heading to work, shopping at the market, or just stepping out for a casual day.

Every product you see here has been carefully selected to reflect style, durability, and comfort. My goal is to make sure you have a smooth and joyful shopping experience, from browsing our collection to receiving your order at your doorstep.

Thank you for supporting this small business and being part of this journey. Together, let’s make sustainable fashion simple, affordable, and beautiful — one tote bag at a time
        </p>
      </div>

      {/* Social Icons */}
      <div className="fixed right-4 top-1/2 transform -translate-y-1/2 space-y-4">
        <a
          href="#"
          className="block text-gray-800 hover:text-gray-600 transition-colors"
          aria-label="Facebook"
        >
          <i className="fab fa-facebook-f text-xl"></i>
        </a>
        <a
          href="#"
          className="block text-gray-800 hover:text-gray-600 transition-colors"
          aria-label="Instagram"
        >
          <i className="fab fa-instagram text-xl"></i>
        </a>
        <a
          href="#"
          className="block text-gray-800 hover:text-gray-600 transition-colors"
          aria-label="Pinterest"
        >
          <i className="fab fa-pinterest-p text-xl"></i>
        </a>
      </div>
    </section>
  );
}
