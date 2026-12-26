
import { useEffect, useState } from 'react';

import {
    CalendarCheck,
    CheckCircle,
    XCircle,
    Clock,
    Search,
    Users,
    Building2,
    ChevronDown
} from 'lucide-react';

import { getStudents } from '../utils/storage';
import styles from './Attendance.module.css';

const STORAGE_KEY = 'edupulseAttendance';

const departments = [
    'Computer Science',
    'Computer Applications',
    'Information Technology',
    'Artificial Intelligence & Data Science',
    'Commerce',
    'English',
    'BBA',
    'MBA'
];

function getToday() {
    const today = new Date();
    const offset = today.getTimezoneOffset();

    return new Date(today.getTime() - offset * 60000)
        .toISOString()
        .split('T')[0];
}

function Attendance() {
    const [students, setStudents] = useState([]);

    const [selectedDepartment, setSelectedDepartment] = useState('Computer Science');

    const [selectedDate, setSelectedDate] = useState(getToday());

    const [search, setSearch] = useState('');

    const [allAttendance, setAllAttendance] = useState(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            return saved ? JSON.parse(saved) : {};
        } catch (error) {
            console.error('Error loading attendance:', error);
            return {};
        }
    });

    // Load students
    useEffect(() => {
        setStudents(getStudents());
    }, []);

    // Save attendance
    useEffect(() => {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(allAttendance)
        );
    }, [allAttendance]);

    // Get attendance for selected date and department
    const attendanceKey = `${selectedDate}_${selectedDepartment}`;

    const attendance = allAttendance[attendanceKey] || {};

    // Filter students by department
    const departmentStudents = students.filter(
        student => student.department === selectedDepartment
    );

    // Search students inside selected department
    const filteredStudents = departmentStudents.filter(student => {
        const searchText = search.toLowerCase();

        return (
            (student.name || '').toLowerCase().includes(searchText) ||
            (student.email || '').toLowerCase().includes(searchText)
        );
    });

    // Attendance counts
    const presentCount = departmentStudents.filter(
        student => attendance[student.id] === 'Present'
    ).length;

    const absentCount = departmentStudents.filter(
        student => attendance[student.id] === 'Absent'
    ).length;

    const notMarkedCount =
        departmentStudents.length - presentCount - absentCount;

    const attendancePercentage = departmentStudents.length > 0
        ? Math.round((presentCount / departmentStudents.length) * 100)
        : 0;

    // Mark individual attendance
    const markAttendance = (id, status) => {
        setAllAttendance(prev => ({
            ...prev,
            [attendanceKey]: {
                ...(prev[attendanceKey] || {}),
                [id]: status
            }
        }));
    };

    // Mark all students in selected department as Present
    const markAllPresent = () => {
        const updatedAttendance = {
            ...(allAttendance[attendanceKey] || {})
        };

        departmentStudents.forEach(student => {
            updatedAttendance[student.id] = 'Present';
        });

        setAllAttendance(prev => ({
            ...prev,
            [attendanceKey]: updatedAttendance
        }));
    };

    // Clear attendance for selected department and date
    const clearAttendance = () => {
        const confirmClear = window.confirm(
            `Clear attendance for ${selectedDepartment} on ${selectedDate}?`
        );

        if (!confirmClear) return;

        setAllAttendance(prev => {
            const updated = { ...prev };
            delete updated[attendanceKey];
            return updated;
        });
    };

    return (
        <div className={styles.page}>

            {/* Header */}
            <div className={styles.pageHeader}>
                <div>
                    <h1>Attendance Management</h1>
                    <p>Manage attendance department by department.</p>
                </div>

                <div className={styles.dateBox}>
                    <CalendarCheck size={19} />

                    <input
                        type="date"
                        value={selectedDate}
                        onChange={e => setSelectedDate(e.target.value)}
                    />
                </div>
            </div>

            {/* Department Selection */}
            <div className={styles.departmentCard}>
                <div className={styles.departmentTitle}>
                    <div className={styles.departmentIcon}>
                        <Building2 size={22} />
                    </div>

                    <div>
                        <h2>Select Department</h2>
                        <p>Choose a department to manage attendance.</p>
                    </div>
                </div>

                <div className={styles.selectWrapper}>
                    <select
                        value={selectedDepartment}
                        onChange={e => {
                            setSelectedDepartment(e.target.value);
                            setSearch('');
                        }}
                    >
                        {departments.map(department => (
                            <option key={department} value={department}>
                                {department}
                            </option>
                        ))}
                    </select>

                    <ChevronDown size={18} />
                </div>

                <div className={styles.departmentInfo}>
                    <span>
                        Selected Department:
                    </span>

                    <strong>{selectedDepartment}</strong>
                </div>
            </div>

            {/* Statistics */}
            <div className={styles.statsGrid}>

                <div className={styles.statCard}>
                    <div className={`${styles.statIcon} ${styles.blue}`}>
                        <Users size={24} />
                    </div>

                    <div>
                        <p>Total Students</p>
                        <h2>{departmentStudents.length}</h2>
                    </div>
                </div>

                <div className={styles.statCard}>
                    <div className={`${styles.statIcon} ${styles.green}`}>
                        <CheckCircle size={24} />
                    </div>

                    <div>
                        <p>Present</p>
                        <h2>{presentCount}</h2>
                    </div>
                </div>

                <div className={styles.statCard}>
                    <div className={`${styles.statIcon} ${styles.red}`}>
                        <XCircle size={24} />
                    </div>

                    <div>
                        <p>Absent</p>
                        <h2>{absentCount}</h2>
                    </div>
                </div>

                <div className={styles.statCard}>
                    <div className={`${styles.statIcon} ${styles.orange}`}>
                        <Clock size={24} />
                    </div>

                    <div>
                        <p>Not Marked</p>
                        <h2>{notMarkedCount}</h2>
                    </div>
                </div>

            </div>

            {/* Attendance Progress */}
            <div className={styles.progressCard}>
                <div className={styles.progressHeader}>
                    <div>
                        <h2>Attendance Overview</h2>
                        <p>{selectedDepartment} - {selectedDate}</p>
                    </div>

                    <strong>{attendancePercentage}%</strong>
                </div>

                <div className={styles.progressTrack}>
                    <div
                        className={styles.progressBar}
                        style={{
                            width: `${attendancePercentage}%`
                        }}
                    />
                </div>

                <p className={styles.progressText}>
                    {presentCount} present out of {departmentStudents.length} students
                </p>
            </div>

            {/* Student Attendance Table */}
            <div className={styles.tableCard}>

                <div className={styles.tableHeader}>
                    <div>
                        <h2>{selectedDepartment} Students</h2>
                        <p>Mark attendance for this department only.</p>
                    </div>

                    <div className={styles.tableActions}>
                        <button
                            type="button"
                            className={styles.markAllButton}
                            onClick={markAllPresent}
                            disabled={departmentStudents.length === 0}
                        >
                            <CheckCircle size={17} />
                            Mark All Present
                        </button>

                        <button
                            type="button"
                            className={styles.clearButton}
                            onClick={clearAttendance}
                            disabled={presentCount === 0 && absentCount === 0}
                        >
                            Clear
                        </button>
                    </div>
                </div>

                {/* Search */}
                <div className={styles.searchBox}>
                    <Search size={19} />

                    <input
                        type="text"
                        placeholder="Search student name or email..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                </div>

                {/* Table */}
                <div className={styles.tableWrapper}>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>Student Name</th>
                                <th>Email</th>
                                <th>Academic Year</th>
                                <th>Status</th>
                                <th>Mark Attendance</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredStudents.length > 0 ? (
                                filteredStudents.map(student => {
                                    const status = attendance[student.id];

                                    return (
                                        <tr key={student.id}>
                                            <td>
                                                <div className={styles.studentInfo}>
                                                    <div className={styles.avatar}>
                                                        {(student.name || '?')
                                                            .charAt(0)
                                                            .toUpperCase()}
                                                    </div>

                                                    <strong>{student.name}</strong>
                                                </div>
                                            </td>

                                            <td>{student.email}</td>

                                            <td>{student.year}</td>

                                            <td>
                                                <span className={
                                                    status === 'Present'
                                                        ? styles.presentBadge
                                                        : status === 'Absent'
                                                        ? styles.absentBadge
                                                        : styles.pendingBadge
                                                }>
                                                    {status || 'Not Marked'}
                                                </span>
                                            </td>

                                            <td>
                                                <div className={styles.actionButtons}>
                                                    <button
                                                        type="button"
                                                        className={
                                                            status === 'Present'
                                                                ? styles.presentActive
                                                                : styles.presentButton
                                                        }
                                                        onClick={() =>
                                                            markAttendance(student.id, 'Present')
                                                        }
                                                    >
                                                        <CheckCircle size={15} />
                                                        Present
                                                    </button>

                                                    <button
                                                        type="button"
                                                        className={
                                                            status === 'Absent'
                                                                ? styles.absentActive
                                                                : styles.absentButton
                                                        }
                                                        onClick={() =>
                                                            markAttendance(student.id, 'Absent')
                                                        }
                                                    >
                                                        <XCircle size={15} />
                                                        Absent
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })
                            ) : (
                                <tr>
                                    <td colSpan="5">
                                        <div className={styles.emptyState}>
                                            <Users size={40} />

                                            <h3>
                                                {departmentStudents.length === 0
                                                    ? 'No Students in This Department'
                                                    : 'No Students Found'}
                                            </h3>

                                            <p>
                                                {departmentStudents.length === 0
                                                    ? 'Add students to this department first.'
                                                    : 'Try another search term.'}
                                            </p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <div className={styles.tableFooter}>
                    <span>
                        Showing {filteredStudents.length} of {departmentStudents.length} students
                    </span>

                    <span>
                        {selectedDepartment} | {selectedDate}
                    </span>
                </div>

            </div>

        </div>
    );
}

export default Attendance;
