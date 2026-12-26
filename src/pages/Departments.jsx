
import { useEffect, useState } from 'react';

import {
    Building2,
    Users,
    GraduationCap,
    Search,
    ArrowRight,
    X
} from 'lucide-react';

import { getStudents } from '../utils/storage';

import styles from './Departments.module.css';

function Departments() {

    const [students, setStudents] = useState([]);
    const [search, setSearch] = useState('');
    const [selectedDepartment, setSelectedDepartment] = useState(null);

    useEffect(() => {
        setStudents(getStudents());
    }, []);

    // All 8 Departments

    const departments = [
        {
            name: 'Computer Science',
            code: 'CS',
            description: 'Computer science and programming',
            color: 'blue'
        },
        {
            name: 'Computer Applications',
            code: 'CA',
            description: 'Computer applications and software',
            color: 'purple'
        },
        {
            name: 'Information Technology',
            code: 'IT',
            description: 'Information technology and networking',
            color: 'cyan'
        },
        {
            name: 'Artificial Intelligence & Data Science',
            code: 'AI & DS',
            description: 'AI, machine learning and data science',
            color: 'pink'
        },
        {
            name: 'Commerce',
            code: 'COM',
            description: 'Business and financial studies',
            color: 'orange'
        },
        {
            name: 'English',
            code: 'ENG',
            description: 'Language and literature studies',
            color: 'green'
        },
        {
            name: 'BBA',
            code: 'BBA',
            description: 'Bachelor of Business Administration',
            color: 'blue'
        },
        {
            name: 'MBA',
            code: 'MBA',
            description: 'Master of Business Administration',
            color: 'purple'
        }
    ];

    // Get students belonging to a department

    const getDepartmentStudents = (departmentName) => {
        return students.filter(
            student => student.department === departmentName
        );
    };

    // Search departments

    const filteredDepartments = departments.filter(department =>
        department.name.toLowerCase().includes(search.toLowerCase()) ||
        department.code.toLowerCase().includes(search.toLowerCase())
    );

    // Count departments having students

    const activeDepartments = departments.filter(
        department => getDepartmentStudents(department.name).length > 0
    ).length;

    return (
        <div className={styles.page}>

            {/* Page Heading */}

            <div className={styles.heading}>
                <div>
                    <h1>Departments</h1>
                    <p>Manage and explore your academic departments.</p>
                </div>

                <div className={styles.headingIcon}>
                    <Building2 size={30} />
                </div>
            </div>

            {/* Statistics */}

            <div className={styles.statsGrid}>

                <div className={styles.statCard}>
                    <div className={`${styles.statIcon} ${styles.blue}`}>
                        <GraduationCap size={25} />
                    </div>

                    <div>
                        <p>Total Students</p>
                        <h2>{students.length}</h2>
                    </div>
                </div>

                <div className={styles.statCard}>
                    <div className={`${styles.statIcon} ${styles.purple}`}>
                        <Building2 size={25} />
                    </div>

                    <div>
                        <p>Total Departments</p>
                        <h2>{departments.length}</h2>
                    </div>
                </div>

                <div className={styles.statCard}>
                    <div className={`${styles.statIcon} ${styles.green}`}>
                        <Users size={25} />
                    </div>

                    <div>
                        <p>Active Departments</p>
                        <h2>{activeDepartments}</h2>
                    </div>
                </div>

            </div>

            {/* Selected Department Students */}

            {selectedDepartment && (
                <div className={styles.studentSection}>

                    <div className={styles.sectionHeader}>
                        <div>
                            <h2>{selectedDepartment}</h2>
                            <p>Students belonging to this department</p>
                        </div>

                        <button
                            className={styles.closeButton}
                            onClick={() => setSelectedDepartment(null)}
                        >
                            <X size={18} />
                            Close
                        </button>
                    </div>

                    <div className={styles.tableWrapper}>
                        <table className={styles.table}>

                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Student Name</th>
                                    <th>Email</th>
                                    <th>Year</th>
                                    <th>Status</th>
                                </tr>
                            </thead>

                            <tbody>

                                {getDepartmentStudents(selectedDepartment).map(student => (
                                    <tr key={student.id}>
                                        <td>{student.id}</td>
                                        <td>{student.name}</td>
                                        <td>{student.email}</td>
                                        <td>{student.year}</td>
                                        <td>
                                            <span className={
                                                student.status === 'Active'
                                                    ? styles.activeStatus
                                                    : styles.inactiveStatus
                                            }>
                                                {student.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}

                                {getDepartmentStudents(selectedDepartment).length === 0 && (
                                    <tr>
                                        <td colSpan="5" className={styles.empty}>
                                            No students in this department.
                                        </td>
                                    </tr>
                                )}

                            </tbody>
                        </table>
                    </div>

                </div>
            )}

            {/* Department List Heading */}

            <div className={styles.listHeading}>
                <div>
                    <h2>All Departments</h2>
                    <p>Select a department to view its students.</p>
                </div>

                <span>8 Departments</span>
            </div>

            {/* Search */}

            <div className={styles.searchBox}>
                <Search size={20} />

                <input
                    type="text"
                    placeholder="Search departments..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />
            </div>

            {/* Department Cards */}

            <div className={styles.departmentGrid}>

                {filteredDepartments.map(department => {

                    const count = getDepartmentStudents(department.name).length;

                    return (
                        <button
                            type="button"
                            key={department.code}
                            className={`${styles.departmentCard} ${
                                selectedDepartment === department.name
                                    ? styles.selectedCard
                                    : ''
                            }`}
                            onClick={() => setSelectedDepartment(department.name)}
                        >

                            <div className={styles.cardTop}>
                                <div className={`${styles.departmentIcon} ${styles[department.color]}`}>
                                    <Building2 size={27} />
                                </div>

                                <span className={styles.departmentCode}>
                                    {department.code}
                                </span>
                            </div>

                            <h3>{department.name}</h3>

                            <p className={styles.description}>
                                {department.description}
                            </p>

                            <div className={styles.cardBottom}>
                                <div>
                                    <Users size={18} />
                                    <span>
                                        {count} {count === 1 ? 'Student' : 'Students'}
                                    </span>
                                </div>

                                <ArrowRight size={19} />
                            </div>

                        </button>
                    );
                })}

                {filteredDepartments.length === 0 && (
                    <p className={styles.empty}>
                        No departments found.
                    </p>
                )}

            </div>

        </div>
    );
}

export default Departments;
