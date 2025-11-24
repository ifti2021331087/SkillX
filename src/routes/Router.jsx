import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import ErrorElement from "../components/ErrorElement";
import Home from "../pages/Home";
import Tutors from "../pages/Tutors";
import CategoryTutors from "../components/TutorCard";
import TutorDetails from "../pages/TutorDetails";
import MyTutors from "../pages/MyTutors";
import SignIn from "../pages/SignIn";
import AuthLayout from "../layouts/AuthLayout";
import SignUp from "../pages/SignUp";
import PrivateRoute from "./PrivateRoute";
import BecomeTutor from "../pages/BecomeTutor";

const Router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout></MainLayout>,
        errorElement: <ErrorElement></ErrorElement>,
        children: [
            {
                path: "/",
                element: <Home></Home>
            },
            {
                path: "tutors",
                element: <Tutors></Tutors>,
                loader: () => fetch('http://localhost:5001/tutors')
            },
            {
                path: "tutors/:category",
                element: <Tutors></Tutors>,
                loader: ({ params }) => fetch(`http://localhost:5001/tutors/${params.category}`)
            },
            {
                path: "/tutorDetails/id/:ID",
                element:
                    <PrivateRoute>
                        <TutorDetails></TutorDetails>
                    </PrivateRoute>

            },
            {
                path:"/becomeTutor",
                element:<PrivateRoute><BecomeTutor></BecomeTutor></PrivateRoute>
            },
        ]
    },
    {
        path: "/myTutors",
        element: <PrivateRoute><MyTutors></MyTutors></PrivateRoute>,
    },
{
    path: "/auth",
        element: <AuthLayout></AuthLayout>,
            children: [
                {
                    path: "/auth/signIn",
                    element: <SignIn></SignIn>
                },
                {
                    path: "/auth/signUp",
                    element: <SignUp></SignUp>
                }
            ]
},
]);
export default Router;