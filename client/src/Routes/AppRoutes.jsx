import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom';
import AuthenticationLayout from "../Layout/AuthenticationLayout/AuthenticationLayout";
import SignupPage from "../pages/Authentication/SignUpPage";
import VerificationPage from "../pages/Authentication/VerificationPage";
import CreateAccountPage from "../pages/Authentication/CreateAccPage";
import AdminPages from "../pages/RoleBasedPages/AdminPages/AdminPage"
import ProtectedRoute from './ProtectedRoute';
import RoleBasedRedirect from './RoleBasedRedirect';
import DashboardPage from '../Layout/DashboardPage/DashboardPage';
import UserDashboard from '../pages/RoleBasedPages/UserPages/User-Dashboard/UserDashboard';
import TechnicianDashboard from '../pages/RoleBasedPages/TechnicianPages/Technician-Dashboard/TechnicianDashboard';
import Unauthorized from '../pages/shared/UnauthorizedPage';
import NotFound from '../pages/shared/NotFound';
import LoginPage from '../pages/Authentication/LoginPage';
import ForgotPasswordPage from "../pages/Authentication/ForgotPasswordPage"
import ResetPasswordPage from '../pages/Authentication/ResetPassword';
import LandingPage from '../pages/LandingPage/LandingPage';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />

      <Route element={<AuthenticationLayout/>}>
          <Route path="/signup" element={<SignupPage/>} />
          <Route path="/verification" element={<VerificationPage/>} />
          <Route path="/createaccount" element={<CreateAccountPage/>} />
          <Route path="/login" element={<LoginPage/>}/>
          <Route path="/forgot-password" element={<ForgotPasswordPage/>}/>
          <Route path="/reset-password" element={<ResetPasswordPage/>}/>
      </Route>

      <Route path="/dashboard" element={
          <ProtectedRoute allowedRoles={["admin","user","technician"]}>
            <RoleBasedRedirect />
          </ProtectedRoute>
        }/> 
        <Route path='/admin' element={<ProtectedRoute allowedRoles={["admin"]}><DashboardPage/></ProtectedRoute>}>
            <Route path='dashboard' element={<AdminPages />}/>
        </Route>
        <Route path='/user' element={<ProtectedRoute allowedRoles={["user"]}><DashboardPage/></ProtectedRoute>}>
            <Route path='dashboard' element={<UserDashboard/>}/>
        </Route>
        <Route path='/technician' element={<ProtectedRoute allowedRoles={["technician"]}><DashboardPage/></ProtectedRoute>}>
            <Route path='dashboard' element={<TechnicianDashboard />}/>
        </Route>
        <Route path='/unauthorized' element={<Unauthorized/>}/>
        <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default AppRoutes