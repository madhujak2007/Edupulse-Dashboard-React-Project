import { useEffect, useState } from 'react';

import {
    Users,
    BookOpen,
    Building2,
    TrendingUp,
    UserPlus,
    CalendarCheck,
    GraduationCap,
    Sparkles,
    ArrowUpRight
} from 'lucide-react';

import { getStudents } from '../utils/storage';
import styles from './Dashboard.module.css';

const COURSE_KEY = 'edupulse_courses';

function readCourses() {
    try {
        const saved = localStorage.getItem(COURSE_KEY);

        if (saved === null) return 6;

        const parsed = JSON.parse(saved);

        return Array.isArray(parsed) ? parsed.length : 6;
    } catch {
        return 6;
    }
}

function Dashboard() {
    const [students, setStudents] = useState([]);
    const [totalCourses, setTotalCourses] = useState(readCourses);

    useEffect(() => {
        setStudents(getStudents());
        setTotalCourses(readCourses());
    }, []);

    const refreshDashboard = () => {
        setStudents(getStudents());
        setTotalCourses(readCourses());
    };

    useEffect(() => {
        window.addEventListener('storage', refreshDashboard);
        window.addEventListener('coursesUpdated', refreshDashboard);

        return () => {
            window.removeEventListener('storage', refreshDashboard);
            window.removeEventListener('coursesUpdated', refreshDashboard);
        };
    }, []);

    const totalStudents = students.length;
    const totalDepartments = 8;
    const recentStudents = [...students].reverse().slice(0, 5);

    const stats = [
        {
            title: 'Total Students',
            value: totalStudents,
            description: 'Registered students',
            icon: Users,
            color: 'blue',
            tag: 'Students'
        },
        {
            title: 'Total Courses',
            value: totalCourses,
            description: 'Available courses',
            icon: BookOpen,
            color: 'purple',
            tag: 'Courses'
        },
        {
            title: 'Departments',
            value: totalDepartments,
            description: 'Academic departments',
            icon: Building2,
            color: 'orange',
            tag: 'Departments'
        },
        {
            title: 'Attendance Rate',
            value: '94%',
            description: 'Overall attendance',
            icon: TrendingUp,
            color: 'green',
            tag: 'Attendance'
        }
    ];

    return (
        <div className={styles.dashboard}>

            {/* Welcome Section */}
            <div className={styles.welcomeSection}>
                <div className={styles.welcomeContent}>
                    <span className={styles.welcomeLabel}>
                        <Sparkles size={15} />
                        INSTITUTION OVERVIEW
                    </span>

                    <h1>Welcome to EduPulse</h1>

                    <p>
                        Manage your institution, track student progress
                        and stay updated with everything in one place.
                    </p>
                </div>

                <div className={styles.welcomeDecoration}>
                    <div className={styles.decorationCircle}>
                        <GraduationCap size={54} />
                    </div>
                </div>
            </div>

            {/* Page Heading */}
            <div className={styles.sectionHeading}>
                <div>
                    <h2>Dashboard Overview</h2>
                    <p>Here's a quick overview of your institution.</p>
                </div>

                <span className={styles.liveStatus}>
                    <span></span>
                    Dashboard
                </span>
            </div>

            {/* Statistics */}
            <div className={styles.statsGrid}>
                {stats.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <div
                            className={styles.statCard}
                            key={stat.title}
                        >
                            <div className={styles.statTop}>
                                <div className={`${styles.statIcon} ${styles[stat.color]}`}>
                                    <Icon size={23} />
                                </div>

                                <span className={styles.statTag}>
                                    {stat.tag}
                                </span>
                            </div>

                            <div className={styles.statContent}>
                                <p>{stat.title}</p>
                                <h2>{stat.value}</h2>
                                <span>{stat.description}</span>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Bottom Section */}
            <div className={styles.bottomGrid}>

                {/* Recent Students */}
                <section className={styles.recentCard}>

                    <div className={styles.cardHeading}>
                        <div>
                            <h2>Recent Students</h2>
                            <p>Recently registered students</p>
                        </div>

                        <div className={styles.headingIcon}>
                            <Users size={21} />
                        </div>
                    </div>

                    {recentStudents.length > 0 ? (
                        <div className={styles.tableWrapper}>
                            <table className={styles.studentTable}>
                                <thead>
                                    <tr>
                                        <th>STUDENT NAME</th>
                                        <th>DEPARTMENT</th>
                                        <th>YEAR</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {recentStudents.map((student) => (
                                        <tr key={student.id}>
                                            <td>
                                                <div className={styles.studentName}>
                                                    <div className={styles.avatar}>
                                                        {(student.name || 'S')
                                                            .charAt(0)
                                                            .toUpperCase()}
                                                    </div>

                                                    <span>{student.name}</span>
                                                </div>
                                            </td>

                                            <td>
                                                <span className={styles.departmentText}>
                                                    {student.department || '-'}
                                                </span>
                                            </td>

                                            <td>
                                                <span className={styles.yearBadge}>
                                                    {student.year || '-'}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div className={styles.emptyStudents}>
                            <div className={styles.emptyIcon}>
                                <Users size={30} />
                            </div>

                            <h3>No students yet</h3>

                            <p>
                                Add students to see their details here.
                            </p>
                        </div>
                    )}

                    <div className={styles.cardFooter}>
                        <span>
                            Showing {recentStudents.length} of {totalStudents} students
                        </span>
                    </div>

                </section>

                {/* Recent Activities */}
                <section className={styles.activityCard}>

                    <div className={styles.cardHeading}>
                        <div>
                            <h2>Quick Overview</h2>
                            <p>Your institution at a glance</p>
                        </div>

                        <div className={styles.headingIcon}>
                            <TrendingUp size={21} />
                        </div>
                    </div>

                    <div className={styles.activityList}>

                        <div className={styles.activityItem}>
                            <div className={`${styles.activityIcon} ${styles.blue}`}>
                                <UserPlus size={21} />
                            </div>

                            <div className={styles.activityText}>
                                <h3>Student Management</h3>
                                <p>{totalStudents} registered students</p>
                            </div>

                            <ArrowUpRight size={17} className={styles.activityArrow} />
                        </div>

                        <div className={styles.activityItem}>
                            <div className={`${styles.activityIcon} ${styles.green}`}>
                                <CalendarCheck size={21} />
                            </div>

                            <div className={styles.activityText}>
                                <h3>Attendance</h3>
                                <p>Attendance tracking available</p>
                            </div>

                            <ArrowUpRight size={17} className={styles.activityArrow} />
                        </div>

                        <div className={styles.activityItem}>
                            <div className={`${styles.activityIcon} ${styles.purple}`}>
                                <GraduationCap size={22} />
                            </div>

                            <div className={styles.activityText}>
                                <h3>Academic Courses</h3>
                                <p>{totalCourses} courses available</p>
                            </div>

                            <ArrowUpRight size={17} className={styles.activityArrow} />
                        </div>

                    </div>

                    <div className={styles.overviewNote}>
                        <Sparkles size={17} />
                        <p>Everything you need to manage your institution, in one place.</p>
                    </div>

                </section>

            </div>

        </div>
    );
}

export default Dashboard;