import { Link } from "react-router";
import Menu from "./Menu";
import { FaUser } from "react-icons/fa6";

export default function Nav() {
  return (
    <header data-theme="dark" className="bg-main">
      <div className="navbar max-w-360 mx-auto p-5">
        <div className="navbar-start">
          <div className="flex-none lg:hidden">
            <label
              htmlFor="my-drawer-2"
              aria-label="open sidebar"
              className="btn btn-square btn-ghost"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                className="inline-block h-6 w-6 stroke-current"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                ></path>
              </svg>
            </label>
          </div>
          <Link className="max-lg:hidden">
            <img src="/assets/images/Logo-main.webp" alt="logo" />
          </Link>
        </div>
        <div className="navbar-center ">
          <Link className="lg:hidden">
            <img src="/assets/images/Logo-main.webp" alt="logo" />
          </Link>
          <ul className="menu hidden lg:flex menu-horizontal px-1">
            <Menu />
          </ul>
        </div>
        <div className="navbar-end">
          <Link
            data-theme="light"
            className=" text-main  btn max-sm:btn-circle sm:rounded-full"
          >
            <FaUser />
            <span className="max-sm:hidden ">Account</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
