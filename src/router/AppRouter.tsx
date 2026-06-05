import React from "react";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { TestPage } from "@/pages/testPage/ui/testPage";
import { PageLayout } from "@/layouts/PageLayout/PageLayout";

const HomePage = React.lazy(() => import('../pages/HomePage'));
const CoursesList = React.lazy(() => import('../pages/Courses/CoursesList'));
const AuthLogin = React.lazy(() => import('../pages/AuthLogin/AuthLogin'));
const AuthRegister = React.lazy(() => import('../pages/AuthRegister/AuthRegister'));
const NotFound = React.lazy(() => import('../pages/NotFound/NotFound'));
const ProfilePage = React.lazy(() => import('../pages/Profile/Profile'));

export function AppRouter() {
    return (
        <Router>
            <Routes>
                <Route element={<PageLayout />}>
                    <Route index element={<HomePage />} />
                    <Route path="/courses/list" element={<CoursesList />} />
                    <Route path="/auth/register" element={<AuthRegister />} />
                    <Route path="/auth/login" element={<AuthLogin />} />
                    <Route path="*" element={<NotFound />} />
                    <Route path="/test" element={<TestPage />} />
                    <Route path="/profile" element={<ProfilePage />} />
                </Route>
            </Routes>
        </Router>
    );
};

