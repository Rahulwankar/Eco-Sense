
import { createContext, useState, useEffect } from "react";

export const UserContext = createContext();

const UserProvider = ({ children }) => {

  const [UserDetail, setUserDetail] = useState(() => {
    try {
      const savedUser = localStorage.getItem("user");
      return savedUser ? JSON.parse(savedUser) : null;
    } catch (error) {
      console.error("Error loading user details:", error);
      return null;
    }
  });

  const [SignUpUser, setSignUpUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(false);

  // Extract user details from localStorage data
  const UserName = UserDetail?.UserName || "";
  const UserEmail = UserDetail?.UserEmail || "";
  const UserRole = UserDetail?.UserRole?.toLowerCase() || "";

  // Save user details whenever they change
  useEffect(() => {
    if (UserDetail) {
      localStorage.setItem("user", JSON.stringify(UserDetail));
    } else {
      localStorage.removeItem("user");
    }
  }, [UserDetail]);

  return (
    <UserContext.Provider
      value={{
        UserDetail,
        setUserDetail,

        UserName,
        UserEmail,
        UserRole,

        SignUpUser,
        setSignUpUser,

        authLoading,
        setAuthLoading,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export default UserProvider;
