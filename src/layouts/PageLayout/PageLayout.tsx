import { Header, Footer } from "@/widgets";
import { Outlet } from "react-router-dom";

export function PageLayout() {
    return (
        <>
            <Header />
            <Outlet />
            <Footer />
        </>
    );
}