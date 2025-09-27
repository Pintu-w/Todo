import React, { useContext } from "react";
import { Authcontext } from "../Context/Authprovider";
import { Navigate, Outlet } from "react-router";

export const ProtectedRoute = (type) => {
  const { isLogin } = useContext(Authcontext);

  if (!isLogin) {
    return <Navigate to="/" />;
  }

  return (
    <>
      <Outlet />
    </>
  );
};
