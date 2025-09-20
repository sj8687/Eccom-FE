export default function Footer() {
  return (
    <footer className="bg-black text-white px-6 py-10 mt-16">
      <div className="max-w- flex justify-center md:space-x-52 sm:space-x-20 md:text-[17px] sm:text-[14px] space-x-12 text-[12px] font-medium">
        <div>
          <h3 className=" w- mb-2">Shipping & Returns</h3>
          <ul>
            <li className="mb-1">Store Policy</li>
            <li>Payment Methods</li>
          </ul>
        </div>

        <div>
          <h3 className=" w- mb-2">Contact</h3>
          <p className="mb-1">Tel: <strong>123-456-7890</strong></p>
          <p>
            <a href="mailto:info@mysite.com" className="underline">
              info@mysite.com
            </a>
          </p>
        </div>

        <div className="">
          <h3 className=" w- mb-2">Follow Us</h3>
          <ul>
            <li className="mb-1">Facebook</li>
            <li className="mb-1">Instagram</li>
            <li>Pinterest</li>
          </ul>
        </div>        
      </div>

      <div className="mt-9">
          <div className="flex justify-center">
          <p className="mb-4 text-gray-300 md:text-[16px] text-[13px]">Join our mailing list and never miss an update</p>
          </div>
          <form className=" flex justify-center space-x-8 font-medium">
            <input
              type="email"
              placeholder="Email *"
              required
              className="bg-black border-b border-white py-2 px-2 sm:w-[30%] w-[50%] text-white placeholder-gray-400 outline-none"
            />
           
            <button
              type="submit"
              className="bg-white text-black text-sm sm:px-4 sm:py-2 px-2 rounded-md w-fit hover:bg-transparent hover:text-white hover:border transition"
            >
              Subscribe Now
            </button>
            
          </form>
        </div>

      <div className="text-center mt-10 text-sm text-gray-400">
        © 2025 by Tote. Powered and secured by{' '}
        <a href="https://www.sj.com" className="underline">
          SJ
        </a>
      </div>
    </footer>
  );
}
