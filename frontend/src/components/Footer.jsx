import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <div>
      <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm">
        <div>
          <img src={assets.logo} className="mb-5 w-32" alt="" />
          <p className="w-full md:w2/3 text-gray-600">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Similique
            accusamus laudantium officia eum temporibus numquam nemo nisi, illo
            facilis repellat est nihil voluptates voluptatum at voluptatibus
            odit? Nulla, a fuga.
          </p>
        </div>
        <div>
          <p className="text-xl font-medium mb-5">COMPANY</p>
          <ul className="flex flex-col gap-1 text-gray-600">
            <li>Home</li>
            <li>About Us</li>
            <li>Delivery</li>
            <li>Privacy Policy</li>
          </ul>
        </div>
        <div>
          <p className="text-xl font-medium mb-5">GET IN TOUCH</p>
          <ul className="flex flex-col gap-1 text-gray-600">
            <li>+1-355-455-9000</li>
            <li>contact@foreveryou.com</li>
          </ul>
        </div>
      </div>

      <div>
        <hr className="text-gray-300"/>
        <p className="py-5 text-sm text-center">
          © {new Date().getFullYear()} Forever Clothing Store. All rights
          reserved.
        </p>
      </div>
    </div>
  );
};

export default Footer;
