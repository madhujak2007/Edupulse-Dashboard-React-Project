import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
    Search,
    Bell,
    UserCircle,
    Settings,
    ChevronDown,
    X,
    Sparkles
} from 'lucide-react';

import styles from './Navbar.module.css';

const pages = [
    { name: 'Dashboard', path: '/', keywords: 'home overview' },
    { name: 'Students', path: '/students', keywords: 'student records' },
    { name: 'Departments', path: '/departments', keywords: 'department' },
    { name: 'Attendance', path: '/attendance', keywords: 'present absent' },
    { name: 'Courses', path: '/courses', keywords: 'subjects classes' },
    { name: 'Settings', path: '/settings', keywords: 'preferences profile' }
];

function Navbar() {
    const navigate = useNavigate();

    const [search, setSearch] = useState('');
    const [searchOpen, setSearchOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const [notificationOpen, setNotificationOpen] = useState(false);

    const searchRef = useRef(null);
    const profileRef = useRef(null);
    const notificationRef = useRef(null);

    const filteredPages = pages.filter(page =>
        `${page.name} ${page.keywords}`
            .toLowerCase()
            .includes(search.trim().toLowerCase())
    );

    useEffect(() => {
        const handleOutsideClick = (event) => {
            if (
                searchRef.current &&
                !searchRef.current.contains(event.target)
            ) {
                setSearchOpen(false);
            }

            if (
                profileRef.current &&
                !profileRef.current.contains(event.target)
            ) {
                setProfileOpen(false);
            }

            if (
                notificationRef.current &&
                !notificationRef.current.contains(event.target)
            ) {
                setNotificationOpen(false);
            }
        };

        document.addEventListener('mousedown', handleOutsideClick);

        return () => {
            document.removeEventListener('mousedown', handleOutsideClick);
        };
    }, []);

    const openPage = (path) => {
        navigate(path);
        setSearch('');
        setSearchOpen(false);
        setProfileOpen(false);
        setNotificationOpen(false);
    };

    const handleSearchKeyDown = (event) => {
        if (event.key === 'Enter' && filteredPages.length > 0) {
            openPage(filteredPages[0].path);
        }

        if (event.key === 'Escape') {
            setSearchOpen(false);
        }
    };

    return (
        <header className={styles.navbar}>

            {/* Welcome Section */}
            <div className={styles.welcome}>
                <div className={styles.welcomeIcon}>
                    <Sparkles size={18} />
                </div>

                <div>
                    <h2>Welcome Back!</h2>
                    <p>Here's what's happening in EduPulse today.</p>
                </div>
            </div>

            {/* Navbar Actions */}
            <div className={styles.navActions}>

                {/* Search */}
                <div className={styles.searchWrapper} ref={searchRef}>

                    <div className={styles.searchBox}>
                        <Search size={19} />

                        <input
                            type="text"
                            placeholder="Search pages..."
                            value={search}
                            onFocus={() => setSearchOpen(true)}
                            onChange={(event) => {
                                setSearch(event.target.value);
                                setSearchOpen(true);
                            }}
                            onKeyDown={handleSearchKeyDown}
                            aria-label="Search dashboard pages"
                        />

                        {search && (
                            <button
                                type="button"
                                className={styles.clearSearch}
                                onClick={() => {
                                    setSearch('');
                                    setSearchOpen(true);
                                }}
                                aria-label="Clear search"
                            >
                                <X size={16} />
                            </button>
                        )}
                    </div>

                    {searchOpen && search.trim() && (
                        <div className={styles.searchDropdown}>

                            <p className={styles.dropdownHeading}>
                                SEARCH RESULTS
                            </p>

                            {filteredPages.length > 0 ? (
                                filteredPages.map(page => (
                                    <button
                                        type="button"
                                        key={page.path}
                                        className={styles.searchResult}
                                        onClick={() => openPage(page.path)}
                                    >
                                        <Search size={16} />
                                        <span>{page.name}</span>
                                    </button>
                                ))
                            ) : (
                                <p className={styles.noResults}>
                                    No matching pages found.
                                </p>
                            )}

                        </div>
                    )}

                </div>

                {/* Notifications */}
                <div
                    className={styles.dropdownWrapper}
                    ref={notificationRef}
                >
                    <button
                        type="button"
                        className={`${styles.notificationButton} ${
                            notificationOpen ? styles.buttonActive : ''
                        }`}
                        onClick={() => {
                            setNotificationOpen(!notificationOpen);
                            setProfileOpen(false);
                        }}
                        aria-label="Notifications"
                        aria-expanded={notificationOpen}
                    >
                        <Bell size={21} />
                        <span className={styles.notificationDot}></span>
                    </button>

                    {notificationOpen && (
                        <div className={styles.notificationDropdown}>

                            <div className={styles.notificationHeader}>
                                <h3>Notifications</h3>
                                <span>Updates</span>
                            </div>

                            <div className={styles.notificationEmpty}>
                                <div className={styles.emptyBell}>
                                    <Bell size={25} />
                                </div>

                                <h4>You're all caught up!</h4>
                                <p>No new notifications right now.</p>
                            </div>

                        </div>
                    )}
                </div>

                {/* Admin Profile */}
                <div className={styles.profileWrapper} ref={profileRef}>

                    <button
                        type="button"
                        className={`${styles.profileButton} ${
                            profileOpen ? styles.profileActive : ''
                        }`}
                        onClick={() => {
                            setProfileOpen(!profileOpen);
                            setNotificationOpen(false);
                        }}
                        aria-expanded={profileOpen}
                    >
                        <div className={styles.profileAvatar}>
                            <UserCircle size={29} />
                        </div>

                        <div className={styles.profileText}>
                            <h3>Admin</h3>
                            <p>Administrator</p>
                        </div>

                        <ChevronDown
                            size={17}
                            className={`${styles.profileArrow} ${
                                profileOpen ? styles.arrowOpen : ''
                            }`}
                        />
                    </button>

                    {profileOpen && (
                        <div className={styles.profileDropdown}>

                            <div className={styles.profileDetails}>
                                <div className={styles.largeAvatar}>
                                    <UserCircle size={34} />
                                </div>

                                <div className={styles.profileInfo}>
                                    <h3>Admin</h3>
                                    <p>admin@edupulse.com</p>
                                    <span>Administrator</span>
                                </div>
                            </div>

                            <div className={styles.profileDivider}></div>

                            <button
                                type="button"
                                className={styles.profileMenuItem}
                                onClick={() => openPage('/settings')}
                            >
                                <Settings size={18} />
                                <span>Profile & Settings</span>
                            </button>

                            <button
                                type="button"
                                className={styles.profileMenuItem}
                                onClick={() => openPage('/settings')}
                            >
                                <UserCircle size={18} />
                                <span>Account Details</span>
                            </button>

                        </div>
                    )}

                </div>

            </div>

        </header>
    );
}

export default Navbar;