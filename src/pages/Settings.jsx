
import { useEffect, useState } from 'react';
import {
    User,
    Bell,
    Palette,
    Save,
    RotateCcw,
    Settings as SettingsIcon
} from 'lucide-react';

import styles from './Settings.module.css';

const STORAGE_KEY = 'edupulse_settings';

const defaultSettings = {
    name: 'Admin User',
    email: 'admin@edupulse.com',
    role: 'Administrator',
    emailNotifications: true,
    attendanceNotifications: true,
    studentNotifications: false,
    theme: 'light'
};

function Settings() {
    const [settings, setSettings] = useState(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            return saved
                ? { ...defaultSettings, ...JSON.parse(saved) }
                : defaultSettings;
        } catch {
            return defaultSettings;
        }
    });

    const [message, setMessage] = useState('');

    useEffect(() => {
        if (settings.theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [settings.theme]);

    const handleChange = (e) => {
        const { name, value, checked, type } = e.target;

        setSettings(previous => ({
            ...previous,
            [name]: type === 'checkbox' ? checked : value
        }));

        setMessage('');
    };

    const handleSave = (e) => {
        e.preventDefault();

        localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
        setMessage('Settings saved successfully!');
    };

    const handleReset = () => {
        const confirmReset = window.confirm(
            'Are you sure you want to reset all settings?'
        );

        if (confirmReset) {
            setSettings(defaultSettings);
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(defaultSettings)
            );
            setMessage('Settings restored to default!');
        }
    };

    return (
        <div className={styles.page}>

            {/* Header */}
            <div className={styles.header}>
                <div>
                    <h1>Settings</h1>
                    <p>Manage your account and dashboard preferences.</p>
                </div>
                <div className={styles.headerIcon}>
                    <SettingsIcon size={25} />
                </div>
            </div>

            <form onSubmit={handleSave}>

                {/* Profile Settings */}
                <section className={styles.section}>

                    <div className={styles.sectionHeader}>
                        <div className={styles.sectionIcon}>
                            <User size={21} />
                        </div>
                        <div>
                            <h2>Profile Information</h2>
                            <p>Update your account details.</p>
                        </div>
                    </div>

                    <div className={styles.formGrid}>

                        <div className={styles.formGroup}>
                            <label>Full Name</label>
                            <input
                                type="text"
                                name="name"
                                value={settings.name}
                                onChange={handleChange}
                                placeholder="Enter your name"
                                required
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label>Email Address</label>
                            <input
                                type="email"
                                name="email"
                                value={settings.email}
                                onChange={handleChange}
                                placeholder="Enter your email"
                                required
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label>Role</label>
                            <select
                                name="role"
                                value={settings.role}
                                onChange={handleChange}
                            >
                                <option>Administrator</option>
                                <option>Teacher</option>
                                <option>Staff</option>
                            </select>
                        </div>

                    </div>

                </section>

                {/* Notification Settings */}
                <section className={styles.section}>

                    <div className={styles.sectionHeader}>
                        <div className={styles.sectionIcon}>
                            <Bell size={21} />
                        </div>
                        <div>
                            <h2>Notification Preferences</h2>
                            <p>Choose which notifications you want to receive.</p>
                        </div>
                    </div>

                    <div className={styles.toggleList}>

                        <div className={styles.toggleItem}>
                            <div>
                                <h3>Email Notifications</h3>
                                <p>Receive general updates through email.</p>
                            </div>

                            <label className={styles.switch}>
                                <input
                                    type="checkbox"
                                    name="emailNotifications"
                                    checked={settings.emailNotifications}
                                    onChange={handleChange}
                                />
                                <span className={styles.slider}></span>
                            </label>
                        </div>

                        <div className={styles.toggleItem}>
                            <div>
                                <h3>Attendance Notifications</h3>
                                <p>Receive updates about student attendance.</p>
                            </div>

                            <label className={styles.switch}>
                                <input
                                    type="checkbox"
                                    name="attendanceNotifications"
                                    checked={settings.attendanceNotifications}
                                    onChange={handleChange}
                                />
                                <span className={styles.slider}></span>
                            </label>
                        </div>

                        <div className={styles.toggleItem}>
                            <div>
                                <h3>Student Notifications</h3>
                                <p>Receive updates about student records.</p>
                            </div>

                            <label className={styles.switch}>
                                <input
                                    type="checkbox"
                                    name="studentNotifications"
                                    checked={settings.studentNotifications}
                                    onChange={handleChange}
                                />
                                <span className={styles.slider}></span>
                            </label>
                        </div>

                    </div>

                </section>

                {/* Appearance Settings */}
                <section className={styles.section}>

                    <div className={styles.sectionHeader}>
                        <div className={styles.sectionIcon}>
                            <Palette size={21} />
                        </div>
                        <div>
                            <h2>Appearance</h2>
                            <p>Choose your dashboard theme.</p>
                        </div>
                    </div>

                    <div className={styles.themeOptions}>

                        <label
                            className={`${styles.themeCard} ${
                                settings.theme === 'light' ? styles.selectedTheme : ''
                            }`}
                        >
                            <input
                                type="radio"
                                name="theme"
                                value="light"
                                checked={settings.theme === 'light'}
                                onChange={handleChange}
                            />
                            <div className={styles.lightPreview}>
                                <div></div>
                                <div></div>
                            </div>
                            <span>Light Mode</span>
                        </label>

                        <label
                            className={`${styles.themeCard} ${
                                settings.theme === 'dark' ? styles.selectedTheme : ''
                            }`}
                        >
                            <input
                                type="radio"
                                name="theme"
                                value="dark"
                                checked={settings.theme === 'dark'}
                                onChange={handleChange}
                            />
                            <div className={styles.darkPreview}>
                                <div></div>
                                <div></div>
                            </div>
                            <span>Dark Mode</span>
                        </label>

                    </div>

                    <p className={styles.themeNote}>
                        Theme preference is saved on this device. Dark mode
                        may require additional styling in other dashboard pages.
                    </p>

                </section>

                {/* Actions */}
                <div className={styles.actions}>

                    <button
                        type="button"
                        className={styles.resetButton}
                        onClick={handleReset}
                    >
                        <RotateCcw size={17} />
                        Reset Settings
                    </button>

                    <button type="submit" className={styles.saveButton}>
                        <Save size={18} />
                        Save Changes
                    </button>

                </div>

                {message && (
                    <div className={styles.successMessage}>
                        {message}
                    </div>
                )}

            </form>

        </div>
    );
}

export default Settings;
