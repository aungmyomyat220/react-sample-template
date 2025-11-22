import { Outlet } from 'react-router-dom';
import Sidebar from '../ui/Sidebar';

const MainLayout = () => {
  return (
    <div className="flex min-h-screen bg-gray-400 text-gray-900">
      <Sidebar />
      <main className="flex-1 bg-gray-100">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;
