import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Edit, Save } from "lucide-react";
import { API } from "../../api";
import axios from "axios";
import { useParams } from "react-router-dom";

interface Pet {
  id?: number | string;
  name?: string;
  breed?: string;
  birthday?: string;
  color?: string;
  favFood?: string;
  favActivity?: string;
  gender?: string;
  spayed?: string;
  weight?: string;
  photo?: string;
}

interface User {
  id?:string|number
  fullName?: string;
  email?: string;
  phone?: string;
  address?: string;
  pet?: Pet;
}

interface ProfileDetailsProps {
  userId?: string | number;
}

const ProfileDetails: React.FC<ProfileDetailsProps> = ({ userId }) => {
  const [editingSection, setEditingSection] = useState<"user" | "pet" | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [userForm, setUserForm] = useState<Partial<User>>({});
  const [petForm, setPetForm] = useState<Partial<Pet>>({});
  const [loading, setLoading] = useState(true);

   const params = useParams();
  const finalUserId = userId || params.id;

  

  useEffect(() => {
    setTimeout(() => setLoading(false), 3000);
  }, []);

   useEffect(() => {
    const fetchUser = async () => {
  if (!finalUserId) return;
  try {
    setLoading(true);
    const res = await axios.get(API.getProfile(finalUserId));
    const data = res.data;
    console.log("usr full data",data)
    const userData: User = {
      id: data.user?.id,
      fullName: data.user.profile?.fullName || "",
      email: data.user?.email || "",
      phone: data.user.profile?.phone || "",
      address: data.user.profile?.address || "",
      pet: data.user.pets?.[0] || {},
    };
    console.log("usr Data",userData)

    setUser(userData);
    setPetForm(data.user.pet)   
    setUserForm({
      fullName: userData.fullName,
      email: userData.email,
      phone: userData.phone,
      address: userData.address,
    });
    setPetForm(userData.pet || {});
  } catch (err) {
    console.error("Error fetching user:", err);
  } finally {
    setLoading(false);
  }
};


    fetchUser();
  }, [finalUserId]);

  if (loading) return <p className="text-center mt-20">Loading user data...</p>;
  if (!user) return <p className="text-center mt-20">No user data found.</p>;

  const panelVariants = {
    enter: { opacity: 0, y: 20 },
    center: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  const handleSave = async (section: "user" | "pet") => {
    const dataToUpdate = section === "user" ? userForm : petForm;

    try {
      const res = await axios.put(API.updateProfile(), {
        email: user.email,
        section,
        data: dataToUpdate,
        petId: section === "pet" ? user.pet?.id : undefined,
      });

      if (res.status !== 200) throw new Error("Update failed");

      alert("Updated successfully!");
      if (section === "user") setUser({ ...user, ...userForm });
      else setUser({ ...user, pet: { ...user.pet, ...petForm } });

      setEditingSection(null);
    } catch (err) {
      console.error("Error updating profile:", err);
      alert("Failed to update data.");
    }
  };

  const renderFormField = (
    label: string,
    value: string | undefined,
    onChange: (val: string) => void
  ) => (
    <p className="mb-2">
      <strong>{label}:</strong>{" "}
      <input
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        className="border rounded px-2 py-1 ml-2"
      />
    </p>
  );

  return (
    <div className="flex min-h-screen" style={{ backgroundColor: "#1E40AF" }}>
      <aside className="w-56 bg-black text-white flex flex-col justify-between p-5">
        <div className="text-center">
          <img
            src="/assets/logo.webp"
            className="rounded-full w-20 mx-auto mb-2"
            alt="logo"
          />
          <div className="font-bold text-lg">CANAAN PetCare</div>
        </div>
      </aside>

      <section className="flex-1 p-6 relative">
        <header className="border-b-2 border-blue-200 mb-4 flex justify-between items-center">
          <h2 className="text-xl font-bold text-white">👤 Profile Details</h2>
        </header>

        <main>
          <AnimatePresence mode="wait">
            <motion.div
              key="profile-details"
              variants={panelVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.25 }}
              className="space-y-5"
            >
              {/* User Section */}
              <div className="bg-blue-200 p-4 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="text-black font-semibold">User Information</h4>
                  {editingSection === "user" ? (
                    <button
                      onClick={() => handleSave("user")}
                      className="text-black hover:text-blue-700"
                    >
                      <Save size={18} />
                    </button>
                  ) : (
                    <button
                      onClick={() => setEditingSection("user")}
                      className="text-black hover:text-blue-700"
                    >
                      <Edit size={18} />
                    </button>
                  )}
                </div>

                {editingSection === "user" ? (
                  <>
                    {renderFormField("Name", userForm.fullName, (val) =>
                      setUserForm({ ...userForm, fullName: val })
                    )}
                    {renderFormField("Email", userForm.email, (val) =>
                      setUserForm({ ...userForm, email: val })
                    )}
                    {renderFormField("Phone", userForm.phone, (val) =>
                      setUserForm({ ...userForm, phone: val })
                    )}
                    {renderFormField("Address", userForm.address, (val) =>
                      setUserForm({ ...userForm, address: val })
                    )}
                  </>
                ) : (
                  <>
                    <p>
                      <strong>Name:</strong> {user.fullName || "N/A"}
                    </p>
                    <p>
                      <strong>Email:</strong> {user.email || "N/A"}
                    </p>
                    <p>
                      <strong>Phone:</strong> {user.phone || "N/A"}
                    </p>
                    <p>
                      <strong>Address:</strong> {user.address || "N/A"}
                    </p>
                  </>
                )}
              </div>

              {/* Pet Section */}
              <div className="bg-blue-200 p-4 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="text-black font-semibold">Pet Information</h4>
                  {editingSection === "pet" ? (
                    <button
                      onClick={() => handleSave("pet")}
                      className="text-black hover:text-blue-700"
                    >
                      <Save size={18} />
                    </button>
                  ) : (
                    <button
                      onClick={() => setEditingSection("pet")}
                      className="text-black hover:text-blue-700"
                    >
                      <Edit size={18} />
                    </button>
                  )}
                </div>

                {user.pet?.photo && (
                  <img
                    src={`/assets/${user.pet.photo}`}
                    alt="Pet"
                    className="w-28 h-28 object-cover rounded-lg mb-3"  
                  />
                )}

                {editingSection === "pet" ? (
                  <>
                    {Object.entries(petForm).map(([key, value]) =>
                      key !== "id" ? (
                        <p key={key} className="mb-2">
                          <strong>
                            {key.charAt(0).toUpperCase() + key.slice(1)}:
                          </strong>{" "}
                          <input
                            value={value || ""}
                            onChange={(e) =>
                              setPetForm({ ...petForm, [key]: e.target.value })
                            }
                            className="border rounded px-2 py-1 ml-2"
                          />
                        </p>
                      ) : null
                    )}
                  </>
                ) : (
                  <>
                    {user.pet &&
                      Object.entries(user.pet).map(([key, value]) =>
                        key !== "id" && key !== "photo" ? (
                          <p key={key}>
                            <strong>
                              {key.charAt(0).toUpperCase() + key.slice(1)}:
                            </strong>{" "}
                            {value || "N/A"}
                          </p>
                        ) : null
                      )}
                  </>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </main>
      </section>
    </div>
  );
};

export default ProfileDetails;
