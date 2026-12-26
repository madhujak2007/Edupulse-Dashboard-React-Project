import { useState } from 'react';
import { NavLink } from 'react-router-dom';

import {
    GraduationCap,
    LayoutDashboard,
    Users,
    Building2,
    CalendarCheck,
    BookOpen,
    Settings,
    ChevronLeft,
    ChevronRight,
    Menu,
    X,
    Sparkles
} from 'lucide-react';

import styles from './Sidebar.module.css';

function Sidebar() {
    const [collapsed, setCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    const menuItems = [
        {
            name: 'Dashboard',
            path: '/',
            icon: LayoutDashboard,
            end: true
        },
        {
            name: 'Students',
            path: '/students',
            icon: Users
        },
        {
            name: 'Departments',
            path: '/departments',
            icon: Building2
        },
        {
            name: 'Attendance',
            path: '/attendance',
            icon: CalendarCheck
        },
        {
            name: 'Courses',
            path: '/courses',
            icon: BookOpen
        },
        {
            name: 'Settings',
            path: '/settings',
            icon: Settings
        }
    ];

    const closeMobileMenu = () => {
        setMobileOpen(false);
    };

    return (
        <>
            {/* Mobile Menu Button */}
            <button
                className={styles.mobileMenuButton}
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label={mobileOpen ? 'Close sidebar' : 'Open sidebar'}
            >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

            {/* Mobile Overlay */}
            {mobileOpen && (
                <div
                    className={styles.overlay}
                    onClick={closeMobileMenu}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`
                    ${styles.sidebar}
                    ${collapsed ? styles.collapsed : ''}
                    ${mobileOpen ? styles.mobileOpen : ''}
                `}
            >

                {/* Brand Logo */}
                <div className={styles.logoSection}>

                    <NavLink
                        to="/"
                        className={styles.logo}
                        onClick={closeMobileMenu}
                    >
                        <div className={styles.logoIcon}>
                            <GraduationCap size={25} />
                        </div>

                        {!collapsed && (
                            <div className={styles.logoText}>
                                <span>EduPulse</span>
                                <small>STUDENT PORTAL</small>
                            </div>
                        )}
                    </NavLink>

                    <button
                        className={styles.collapseButton}
                        onClick={() => setCollapsed(!collapsed)}
                        title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                    >
                        {collapsed
                            ? <ChevronRight size={17} />
                            : <ChevronLeft size={17} />
                        }
                    </button>

                </div>

                {/* Menu Heading */}
                {!collapsed && (
                    <div className={styles.menuHeading}>
                        <span>MENU</span>
                    </div>
                )}

                {/* Navigation */}
                <nav className={styles.navigation}>

                    {menuItems.map((item) => {
                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                end={item.end}
                                onClick={closeMobileMenu}
                                title={collapsed ? item.name : ''}
                                className={({ isActive }) =>
                                    `${styles.navLink} ${
                                        isActive ? styles.active : ''
                                    }`
                                }
                            >
                                <Icon size={20} strokeWidth={1.9} />

                                {!collapsed && (
                                    <span>{item.name}</span>
                                )}

                                {!collapsed && item.end && (
                                    <span className={styles.activeDot}></span>
                                )}
                            </NavLink>
                        );
                    })}

                </nav>

                {/* Bottom Information */}
                <div className={styles.sidebarBottom}>

                    <div className={styles.bottomCard}>

                        <div className={styles.bottomIcon}>
                            <Sparkles size={21} />
                        </div>

                        {!collapsed && (
                            <div className={styles.bottomContent}>
                                <h3>Learn & Grow</h3>
                                <p>Manage your institution smarter.</p>
                            </div>
                        )}

                    </div>

                    {!collapsed && (
                        <div className={styles.version}>
                            <span>EduPulse</span>
                            <span>Version 1.0.0</span>
                        </div>
                    )}

                </div>

            </aside>
        </>
    );
}

export default Sidebar;