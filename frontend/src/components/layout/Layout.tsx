import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="flex bg-slate-900 min-h-screen">
    <Sidebar />

    <div className="flex-1 flex flex-col p-4">
        <Navbar />
        <main className="mt-6">
            {children}
        </main>
    </div>
</div>
  );
};

export default Layout;