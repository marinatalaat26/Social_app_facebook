import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  DropdownItem,
  DropdownTrigger,
  Dropdown,
  DropdownMenu,
  Avatar,
  Input,
  Badge,
  Skeleton,
} from "@heroui/react";
import navLogo from "../../assets/images/logo.png";
import { RiMessage2Fill } from "react-icons/ri";
import { FaBell } from "react-icons/fa";
import { useContext } from "react";
import { authContext } from "../../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

export default function NavbarUi() {
  const { token, setToken, userData, isLoading } = useContext(authContext);
  const navigate = useNavigate();

  const logoutUser = () => {
    localStorage.removeItem("userToken");
    setToken(false);
    navigate("/login");
  };

  const goToProfile = () => {
    navigate("/profile");
  };

  return (
    <Navbar
      maxWidth="full"
      className="px-4 shadow-sm dark:bg-gray-900"
    >
      {/* LEFT – LOGO */}
      <NavbarBrand>
        <Link to="/home" className="flex items-center gap-2">
          <img src={navLogo} width={36} alt="Nexfiy Logo" />
          <span className="font-bold text-xl dark:text-white">
            Nexfiy
          </span>
        </Link>
      </NavbarBrand>

      {/* CENTER – SEARCH */}
      <NavbarContent justify="center" className="hidden md:flex">
        <Input
          placeholder="Search Nexfiy..."
          size="sm"
          radius="full"
          type="search"
          classNames={{
            base: "max-w-md",
            inputWrapper:
              "bg-default-400/20 dark:bg-default-500/20",
          }}
        />
      </NavbarContent>

      {/* RIGHT – ACTIONS */}
      <NavbarContent justify="end" className="gap-4">
        {/* MESSAGES */}
        <NavbarItem className="hidden sm:flex">
          <Badge color="danger" content="5">
            <div className="size-10 flex items-center justify-center 
                            rounded-full bg-gray-200 
                            dark:bg-gray-700 cursor-pointer">
              <RiMessage2Fill className="text-xl dark:text-white" />
            </div>
          </Badge>
        </NavbarItem>

        {/* NOTIFICATIONS */}
        <NavbarItem className="hidden sm:flex">
          <Badge color="danger" content="5">
            <div className="size-10 flex items-center justify-center 
                            rounded-full bg-gray-200 
                            dark:bg-gray-700 cursor-pointer">
              <FaBell className="text-xl dark:text-white" />
            </div>
          </Badge>
        </NavbarItem>

        {/* PROFILE DROPDOWN */}
        <Dropdown placement="bottom-end">
          <DropdownTrigger>
            {isLoading ? (
              <Skeleton className="rounded-full size-10" />
            ) : (
              <Avatar
                isBordered
                as="button"
                size="sm"
                src={userData?.photo}
                name={userData?.name}
                className="cursor-pointer"
              />
            )}
          </DropdownTrigger>

          <DropdownMenu variant="flat">
            <DropdownItem key="user" className="h-14 gap-2">
              <p className="font-semibold">Signed in as</p>
              <p className="font-semibold text-sm text-gray-500">
                {userData?.email}
              </p>
            </DropdownItem>

            <DropdownItem key="profile" onClick={goToProfile}>
              My Profile
            </DropdownItem>

            <DropdownItem
              key="logout"
              color="danger"
              onClick={logoutUser}
            >
              Log Out
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </NavbarContent>
    </Navbar>
  );
}
