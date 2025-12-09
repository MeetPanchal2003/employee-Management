import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { userList } from "../api/userListApi";
import EditModel from "../components/EditModel";
import { setUserData } from "../slices/userListSlice";

function UserList() {
  const dispatch = useDispatch();
  const { users, loading, error } = useSelector((state) => state.user); // 'user' from slice name in store
  const [userDetails, setUserDetails] = useState(null);
  const [isEdit, setIsEdit] = useState(false);

  console.log(users, " : users");

  useEffect(() => {
    dispatch(userList()); // ✅ dispatch thunk
  }, [dispatch]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {String(error)}</p>;
  return (
    <div className="w-full h-full">
      <div className="bg-[#3F51B5] p-3 text-white w-full">User List</div>
      <div className="bg-white">
        {users.map((item, index) => {
          return (
            <div
              key={index}
              className="flex items-center justify-between gap-2 m-2 max-w-2xl hover:shadow-2xl p-2 rounded-2xl"
              onClick={() => {
                setUserDetails(item);
              }}
            >
              <div className="flex items-center gap-2 m-2">
                <div className="rounded-full bg-red w-16 h-16">
                  <img
                    src={item?.image}
                    alt="user"
                    className="bg-red-200 rounded-full w-full h-full"
                  />
                </div>
                <div>
                  <div className="text-xl">{item?.username}</div>
                  <div className="text-md">{item?.email}</div>
                </div>
              </div>
              <div className="flex gap-2">
                <div>
                  <button
                    className="hover:bg-gray-500"
                    onClick={() => {
                      setIsEdit(true);
                    }}
                  >
                    Edit
                  </button>
                </div>
                <div>
                  <button
                    className="hover:bg-gray-500"
                    onClick={() => {
                      const newData = users.filter((i) => item.id !== i.id);
                      console.log(newData, "newData");
                      dispatch(setUserData(newData));
                    }}
                  >
                    Delete
                  </button>
                </div>
                <div>
                  <button
                    className="hover:bg-gray-500"
                    onClick={() => {
                      const existing = JSON.parse(
                        localStorage.getItem("FavoriteList") || "[]"
                      );

                      const updated = [...existing, item];

                      localStorage.setItem(
                        "FavoriteList",
                        JSON.stringify(updated)
                      );
                    }}
                  >
                    Favorite
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {isEdit && <EditModel details={userDetails} setIsOpen={setIsEdit} />}
    </div>
  );
}

export default UserList;
