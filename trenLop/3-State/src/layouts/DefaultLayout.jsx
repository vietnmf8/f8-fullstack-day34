import Header from "@/components/Header";
import { Outlet } from "react-router";

function DefaultLayout() {
    return (
        <div>
            <Header />
            <main style={{
                minHeight: "100vh"
            }}>
                {/* Lấy nội dung của Route hiện tại -> đưa vào Outlet */}
                <Outlet />
            </main>

            <footer>
                <h2>Footer</h2>
            </footer>
        </div>
    );
}

export default DefaultLayout;
