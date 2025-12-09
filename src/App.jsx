import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { Route, Routes } from "react-router-dom";
import { userList } from "./api/userListApi";
import "./App.css";
import FavoriteList from "./pages/FavouriteList";
import UserList from "./pages/UserList";

function App() {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(userList());
  }, [dispatch]);
  return (
    <Routes>
      <Route path="/" element={<UserList />} />
      <Route path="/favorite-list" element={<FavoriteList />} />
    </Routes>
  );
}

export default App;
