import { useEffect, useRef } from "react";
import { CgClose } from "react-icons/cg";
import { HiLocationMarker } from "react-icons/hi";
import { MdEmail } from "react-icons/md";

function EditModel({ details, setIsOpen }) {
  const modalRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      // if click is outside modal content, close it
      if (modalRef.current && !modalRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  return (
    <div
      ref={modalRef}
      className="fixed top-0 left-0 h-full w-full bg-black/40 z-20"
    >
      <div className="max-w-xl w-full absolute bg-white p-6 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="flex justify-between w-full ">
          <div>User Details</div>
          <div
            onClick={() => {
              setIsOpen(false);
            }}
          >
            <CgClose size={20} className="cursor-pointer" />
          </div>
        </div>
        <div className="flex justify-between gao-2 my-4">
          <button
            onClick={() => {
              const existing = JSON.parse(
                localStorage.getItem("FavoriteList") || "[]"
              );

              const updated = [...existing, details];

              localStorage.setItem("FavoriteList", JSON.stringify(updated));
            }}
          >
            {" "}
            Go to favorite list
          </button>
          <button> Add to favorite</button>
        </div>
        <div className="bg-gray-200 ">
          <div className="bg-blue-400 h-20 relative">
            <img
              src={details?.image}
              alt="user"
              className="relative left-1/2 -translate-x-1/2 top-5 h-20 w-20 rounded-full bg-white"
            />
          </div>
          <div className="space-y-1.5 py-8 px-2 flex flex-col gap-2">
            <div className="text-xl text-center">{details.username}</div>
            <div className="text-sm text-center">{details.email}</div>
            <div className=" flex justify-around">
              <div className="text-md text-center flex flex-col justify-center items-center">
                <HiLocationMarker size={20} />
                hungry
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
              <div className=""/>
              <div className="text-md text-center">
                3600 <br /> Following
              </div>
            </div>
          </div>
          <div className="w-full bg-green-400 text-white text-xl text-center cursor-pointer py-2">
            Follow
          </div>
        </div>
      </div>
    </div>
  );
}

export default EditModel;
