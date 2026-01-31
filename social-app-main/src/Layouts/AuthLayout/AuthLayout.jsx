import { Outlet } from "react-router-dom";
import AuthBg from "../../assets/images/AuthBG.png";

export default function AuthLayout() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 h-screen">
      {/* IMAGE */}
      <div className="hidden md:block Auth-background col-span-1">
        <img
          src={AuthBg}
          alt="Authentication Background"
          className="w-full h-full object-cover"
        />
      </div>

      {/* FORM */}
      <div className="col-span-1 md:col-span-2 flex justify-center items-center p-4">
        <Outlet />
      </div>
    </div>
  );
}
