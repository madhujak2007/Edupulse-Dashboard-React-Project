
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from 'react-router-dom';

import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';

import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import Departments from './pages/Departments';
import Attendance from './pages/Attendance';
import Courses from './pages/Courses';
import Settings from './pages/Settings';

import './App.css';

function App() {
    return (
        <BrowserRouter>

            <div className="app-container">

                {/* Sidebar */}
                <Sidebar />

                {/* Main Area */}
                <div className="main-content">

                    {/* Sticky Navbar */}
                    <Navbar />

                    {/* Pages */}
                    <main className="page-content">

                        <Routes>

                            <Route
                                path="/"
                                element={<Dashboard />}
                            />

                            <Route
                                path="/students"
                                element={<Students />}
                            />

                            <Route
                                path="/departments"
                                element={<Departments />}
                            />

                            <Route
                                path="/attendance"
                                element={<Attendance />}
                            />

                            <Route
                                path="/courses"
                                element={<Courses />}
                            />

                            <Route
                                path="/settings"
                                element={<Settings />}
                            />

                            <Route
                                path="*"
                                element={<Navigate to="/" replace />}
                            />

                        </Routes>

                    </main>

                </div>

            </div>

        </BrowserRouter>
    );
}

export default App;
