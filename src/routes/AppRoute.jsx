import CreateDiary from "@/pages/CreateDiary";
import Home from "@/pages/Home";
import MoodTrack from "@/pages/MoodTrack";
import Mydiary from "@/pages/Mydiary";
import NoDiaryList from "@/pages/NoDiaryList";
import Profile from "@/pages/Profile";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import { createBrowserRouter, RouterProvider, Navigate} from "react-router";
// import { Suspense, lazy } from "react";
import UserLayout from "@/layouts/UserLayout";
import useUserStore from "@/stores/userStrore";

// const Login = lazy(() => import('..pages/Login'))
// const Register = lazy(() => import('..pages/Register'))
// const Home = lazy(() => import('..pages/Home'))
// const Mydiary = lazy(() => import('..pages/Mydiary'))
// const Profile = lazy(() => import('..pages/Profile'))
// const MoodTrack = lazy(() => import('..pages/MoodTrack'))
// const NoDiaryList = lazy(() => import('..pages/NoDiaryList'))
// const CreateDiary = lazy(() => import('..pages/CreateDiary'))

const guestRoute = createBrowserRouter([
    {
        path: '/',
        Component: Login
    },
    {
        path: '/register',
        Component: Register
    },
    {
        path: '*',
        element: <Navigate to='/' />
    }
])

const userRouter = createBrowserRouter([
    {
        path: '/',
        Component: UserLayout,
            children: [
                {
                    path: '',
                    Component: Home
                },
                {
                    path: 'creatediary',
                    Component: CreateDiary
                },
                {
                    path: 'nodiarylist',
                    Component: NoDiaryList
                },
                {
                    path: 'mydiaries',
                    Component: Mydiary
                },
                {
                    path: 'profile',
                    Component: Profile
                },
                {
                    path: 'moodtracker',
                    Component: MoodTrack
                },

            ]
    },

    {
        path: '/mydiary',
        element: <p>mydiary</p>
    }
])

function AppRouter() {
    const user = 'kathi'
    // const user = useUserStore(state => state.user)
    const finalRouter = user ? userRouter : guestRoute
    return (
        <RouterProvider router={finalRouter} />
    )
}

export default AppRouter
