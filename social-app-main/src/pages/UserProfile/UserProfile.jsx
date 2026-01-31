import { useState, useContext } from "react";
import { motion } from "framer-motion";
import { updateProfile, changePassword } from "../../services/authServices";
import Sidebar from "../../components/sidebar/Sidebar";
import { authContext } from "../../context/AuthContext";
import { Button, Input, Card, Tabs, Tab } from "@heroui/react";
import {
  AiOutlineEye,
  AiOutlineEyeInvisible,
  AiOutlineCamera,
} from "react-icons/ai";

export default function UserProfile() {
  const { userData } = useContext(authContext);

  const [darkMode, setDarkMode] = useState(false);

  const [profileData, setProfileData] = useState({
    name: userData?.name || "",
    email: userData?.email || "",
    photo: userData?.photo || "",
  });

  const [passwordData, setPasswordData] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [showPasswords, setShowPasswords] = useState({
    old: false,
    new: false,
    confirm: false,
  });

  const handleProfileChange = (e) => {
    setProfileData({ ...profileData, [e.target.name]: e.target.value });
  };

  const handlePasswordChange = (e) => {
    setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setProfileData({ ...profileData, photo: reader.result });
    };
    reader.readAsDataURL(file);
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    try {
      await updateProfile(profileData);
      setMessage("Profile updated successfully!");
    } catch (err) {
      setError(err.response?.data?.message || "Error updating profile");
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    try {
      await changePassword({
        oldPassword: passwordData.oldPassword,
        newPassword: passwordData.newPassword,
      });
      setMessage("Password changed successfully!");
      setPasswordData({
        oldPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (err) {
      setError(err.response?.data?.message || "Error changing password");
    } finally {
      setLoading(false);
    }
  };

  const togglePasswordVisibility = (field) => {
    setShowPasswords((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  return (
    <div className={darkMode ? "dark" : ""}>
      <main className="min-h-screen bg-gray-50 dark:bg-gray-900 transition">
        <div className="container mx-auto p-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Sidebar className="hidden md:block" />

            <div className="md:col-span-3">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <Card className="p-6 md:p-8 rounded-2xl shadow-xl bg-white dark:bg-gray-800">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-8">
                    <h1 className="text-2xl font-bold dark:text-white">
                      Profile Settings
                    </h1>

                    <button
                      onClick={() => setDarkMode(!darkMode)}
                      className="px-4 py-2 rounded-full bg-gray-200 dark:bg-gray-700 
                                 text-sm dark:text-white"
                    >
                      {darkMode ? "☀️ Light" : "🌙 Dark"}
                    </button>
                  </div>

                  {/* Messages */}
                  {message && (
                    <div className="mb-6 p-4 rounded-xl bg-green-100 text-green-700">
                      ✅ {message}
                    </div>
                  )}

                  {error && (
                    <div className="mb-6 p-4 rounded-xl bg-red-100 text-red-700">
                      ❌ {error}
                    </div>
                  )}

                  {/* Profile Header */}
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="flex flex-col items-center text-center mb-10"
                  >
                    <div className="relative">
                      <img
                        src={profileData.photo || "/default-avatar.png"}
                        alt="profile"
                        className="w-32 h-32 rounded-full object-cover border-4 
                                   border-blue-500 shadow-lg"
                      />

                      <label className="absolute bottom-1 right-1 bg-blue-600 
                                        p-2 rounded-full text-white cursor-pointer">
                        <AiOutlineCamera />
                        <input
                          type="file"
                          hidden
                          onChange={handleImageUpload}
                        />
                      </label>
                    </div>

                    <h2 className="mt-4 text-xl font-semibold dark:text-white">
                      {profileData.name}
                    </h2>
                    <p className="text-gray-500 dark:text-gray-400">
                      {profileData.email}
                    </p>
                  </motion.div>

                  {/* Tabs */}
                  <Tabs
                    variant="underlined"
                    color="primary"
                    className="max-w-xl mx-auto"
                  >
                    <Tab key="profile" title="Profile">
                      <form
                        onSubmit={handleProfileSubmit}
                        className="space-y-6 mt-6"
                      >
                        <Input
                          label="Full Name"
                          name="name"
                          value={profileData.name}
                          onChange={handleProfileChange}
                          size="lg"
                          variant="bordered"
                        />

                        <Input
                          label="Email"
                          name="email"
                          value={profileData.email}
                          onChange={handleProfileChange}
                          size="lg"
                          variant="bordered"
                        />

                        <Button
                          type="submit"
                          disabled={loading}
                          className="w-full bg-gradient-to-r from-blue-500 
                                     to-indigo-600 text-white rounded-xl"
                        >
                          {loading ? "Updating..." : "Save Changes"}
                        </Button>
                      </form>
                    </Tab>

                    <Tab key="password" title="Password">
                      <form
                        onSubmit={handlePasswordSubmit}
                        className="space-y-6 mt-6"
                      >
                        {["old", "new", "confirm"].map((field, i) => (
                          <div key={i} className="relative">
                            <Input
                              label={
                                field === "old"
                                  ? "Current Password"
                                  : field === "new"
                                  ? "New Password"
                                  : "Confirm Password"
                              }
                              name={
                                field === "old"
                                  ? "oldPassword"
                                  : field === "new"
                                  ? "newPassword"
                                  : "confirmPassword"
                              }
                              type={showPasswords[field] ? "text" : "password"}
                              value={
                                field === "old"
                                  ? passwordData.oldPassword
                                  : field === "new"
                                  ? passwordData.newPassword
                                  : passwordData.confirmPassword
                              }
                              onChange={handlePasswordChange}
                              size="lg"
                              variant="bordered"
                            />

                            <button
                              type="button"
                              onClick={() =>
                                togglePasswordVisibility(field)
                              }
                              className="absolute right-4 top-[38px] 
                                         text-gray-500"
                            >
                              {showPasswords[field] ? (
                                <AiOutlineEyeInvisible />
                              ) : (
                                <AiOutlineEye />
                              )}
                            </button>
                          </div>
                        ))}

                        <Button
                          type="submit"
                          disabled={loading}
                          className="w-full bg-gradient-to-r from-blue-500 
                                     to-indigo-600 text-white rounded-xl"
                        >
                          {loading ? "Updating..." : "Change Password"}
                        </Button>
                      </form>
                    </Tab>
                  </Tabs>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
