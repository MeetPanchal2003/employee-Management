import { useEffect, useRef, useState } from "react";
import { CgClose } from "react-icons/cg";
import { HiLocationMarker } from "react-icons/hi";
import { MdEmail } from "react-icons/md";

function EditModel({ details, setIsOpen, isEdit, favClick, favList, onSave }) {
  const modalRef = useRef(null);
  const isFavorite = (id) => favList.some((u) => u.id === id);

  const [formData, setFormData] = useState(() => details);

  useEffect(() => {
    function handleClickOutside(e) {
      if (modalRef.current && !modalRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [setIsOpen]);

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSave = () => {
    onSave(formData);
  };

  return (
    <div className="fixed top-0 left-0 h-full w-full bg-black/40 z-20 flex items-center justify-center">
      <div
        ref={modalRef}
        className="max-w-xl w-full bg-white p-6 rounded-lg relative"
      >
        <div className="flex justify-between w-full ">
          <div className="text-xl pb-4">
            {isEdit ? "Edit User" : "User Details"}
          </div>
          <div
            onClick={() => {
              setIsOpen(false);
            }}
          >
            <CgClose size={20} className="cursor-pointer" />
          </div>
        </div>

        {/* top buttons */}
        {!isEdit && (
          <div className="flex justify-between gap-2 my-4">
            <button className="bg-blue-500! text-white" onClick={() => {}}>
              Go to favorite list
            </button>

            <button
              className={`${
                isFavorite(details.id) ? "bg-red-500!" : "bg-blue-500!"
              } text-white`}
              onClick={(e) => favClick(e, details)}
            >
              {isFavorite(details.id) ? (
                <span>Remove from favorite</span>
              ) : (
                <span>Add to favorite</span>
              )}
            </button>
          </div>
        )}

        <div className="bg-gray-200 ">
          <div className="bg-blue-400 h-20 relative py-2">
            <img
              src={details?.image}
              alt="user"
              className="relative left-1/2 -translate-x-1/2 top-5 h-20 w-20 rounded-full bg-white object-cover"
            />
          </div>

          {isEdit ? (
            <div className="space-y-3 py-8 px-2 flex flex-col gap-2">
              <div className="flex flex-col gap-1">
                <label className="text-sm">Username</label>
                <input
                  className="border rounded px-2 py-1 w-full"
                  value={formData.username || ""}
                  onChange={(e) => handleChange("username", e.target.value)}
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-sm">Email</label>
                <input
                  className="border rounded px-2 py-1 w-full"
                  value={formData.email || ""}
                  onChange={(e) => handleChange("email", e.target.value)}
                />
              </div>

              <div className="flex justify-end gap-2 mt-4">
                <button
                  className="px-4 py-2 border rounded"
                  onClick={() => setIsOpen(false)}
                >
                  Cancel
                </button>
                <button
                  className="px-4 py-2 bg-blue-500! text-white rounded"
                  onClick={handleSave}
                >
                  Save
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-1.5 py-8 px-2 flex flex-col gap-2">
              <div className="text-xl text-center">{details.username}</div>
              <div className="text-sm text-center">{details.email}</div>
              <div className="flex justify-around">
                <div className="text-md text-center flex flex-col justify-center items-center">
                  <HiLocationMarker size={20} />
                  {details.address.country || "No location"}
                </div>
                <div className="text-md text-center flex flex-col justify-center items-center">
                  <MdEmail size={20} />
                  Send E-mail
                </div>
              </div>
              <hr />
              <div className="flex h-full justify-around">
                <div className="text-md text-center">
                  8100 <br /> Followers
                </div>
                <div className="" />
                <div className="text-md text-center">
                  3600 <br /> Following
                </div>
              </div>
            </div>
          )}

          {!isEdit && (
            <div className="w-full bg-green-400 text-white text-xl text-center cursor-pointer py-2">
              Follow
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default EditModel;
