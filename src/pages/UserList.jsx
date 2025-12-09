import { useState } from "react";
import { BiEdit, BiSolidStar, BiStar } from "react-icons/bi";
import { RiDeleteBinLine } from "react-icons/ri";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import EditModel from "../components/EditModel";
import { setUserData } from "../slices/userListSlice";

function UserList() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { users, loading, error } = useSelector((state) => state.user);
  const [userDetails, setUserDetails] = useState(null);
  const [isEdit, setIsEdit] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [favoriteList, setFavoriteList] = useState(() => {
    try {
      const stored = localStorage.getItem("FavoriteList");
      return stored ? JSON.parse(stored) : [];
    } catch (err) {
      console.error("Error reading FavoriteList from localStorage", err);
      return [];
    }
  });

  const isFavorite = (id) => favoriteList.some((u) => u.id === id);



  const handleFavClick = (e, item) => {
    e.stopPropagation();

    setFavoriteList((prev) => {
      const exists = prev.some((u) => u.id === item.id);
      let updated;

      if (exists) {
        updated = prev.filter((u) => u.id !== item.id);
      } else {
        updated = [...prev, item];
      }

      localStorage.setItem("FavoriteList", JSON.stringify(updated));

      return updated;
    });
  };

  const handleEditSave = (updatedUser) => {
    const newData = users.map((u) =>
      u.id === updatedUser.id ? { ...u, ...updatedUser } : u
    );

    dispatch(setUserData(newData));
    setIsEdit(false);
    setIsVisible(false);
  };

  if (loading)
    return (
      <div className="h-screen w-screen flex justify-center items-center">
        <svg className="w-10 h-10 animate-spin" fill="none" viewBox="0 0 24 24">
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      </div>
    );

  if (error) return <p>Error: {String(error)}</p>;

  return (
    <div className="w-full h-full">
      <div className=" bg-[#3F51B5] p-3 text-white w-full ">
        <div className="max-w-4xl m-auto px-4 text-2xl flex justify-between">
          User List
          <div
            className="p-2 border text-sm rounded cursor-pointer hover:bg-white/10"
            onClick={() => {
              console.log("Favorite click", favoriteList);
              navigate("/favorite-list");
            }}
          >
            Favorite List
          </div>
        </div>
      </div>

      <div className="bg-white m-auto w-full max-w-4xl">
        {users.map((item, index) => (
          <div key={index}>
            <div
              className="flex sm:flex-row flex-col flex-wrap items-center justify-between gap-2 m-2  p-2 rounded-2xl cursor-pointer"
              onClick={() => {
                setUserDetails(item);
                setIsEdit(false);
                setIsVisible(true);
              }}
            >
              <div className="flex sm:flex-row flex-col items-center gap-2 m-2">
                <div className="rounded-full bg-red w-16 h-16">
                  <img
                    src={item?.image}
                    alt="user"
                    className="bg-white border border-gray-300 rounded-full w-full h-full"
                  />
                </div>
                <div className="sm:text-start text-center">
                  <div className="text-xl">{item?.username}</div>
                  <div className="text-md">{item?.email}</div>
                </div>
              </div>

              <div className="flex gap-2">
                <div>
                  <button
                    className="hover:bg-gray-500 bg-blue-400! text-white max-sm:text-xs max-sm:py-2!"
                    onClick={(e) => {
                      e.stopPropagation();
                      setUserDetails(item);
                      setIsEdit(true);
                      setIsVisible(true);
                    }}
                  >
                    <BiEdit size={20} className="text-white" />
                  </button>
                </div>

                <div>
                  <button
                    className="hover:bg-gray-500 bg-red-400! text-white max-sm:text-xs max-sm:py-2!"
                    onClick={(e) => {
                      e.stopPropagation();
                      const newData = users.filter((i) => item.id !== i.id);
                      dispatch(setUserData(newData));
                      setFavoriteList((prev) => {
                        const updated = prev.filter((u) => u.id !== item.id);
                        localStorage.setItem(
                          "FavoriteList",
                          JSON.stringify(updated)
                        );
                        return updated;
                      });
                    }}
                  >
                    <RiDeleteBinLine size={20} className="text-white" />
                  </button>
                </div>

                <div>
                  <button
                    className={`hover:bg-gray-500 bg-amber-600! max-sm:text-xs max-sm:py-2! `}
                    onClick={(e) => handleFavClick(e, item)}
                  >
                    {isFavorite(item.id) ? (
                      <span>
                        <BiSolidStar size={20} className="text-yellow-200" />
                      </span>
                    ) : (
                      <span>
                        <BiStar size={20} className="text-yellow-200" />
                      </span>
                    )}
                  </button>
                </div>
              </div>
            </div>
            <hr className="text-gray-200" />
          </div>
        ))}
      </div>

      {isVisible && userDetails && (
        <EditModel
          details={userDetails}
          setIsOpen={setIsVisible}
          isEdit={isEdit}
          favClick={handleFavClick}
          favList={favoriteList}
          onSave={handleEditSave}
        />
      )}
    </div>
  );
}

export default UserList;
