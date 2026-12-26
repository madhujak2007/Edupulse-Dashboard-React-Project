
import { useEffect, useState } from 'react';
import {
    Plus,
    Search,
    Pencil,
    Trash2,
    Users,
    X,
    GraduationCap,
    UserCheck,
    UserX
} from 'lucide-react';

import StudentForm from '../components/StudentForm';
import { getStudents, saveStudents } from '../utils/storage';
import styles from './Students.module.css';

function Students() {
    const [students, setStudents] = useState([]);
    const [search, setSearch] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [selectedStudent, setSelectedStudent] = useState(null);

    useEffect(() => {
        setStudents(getStudents());
    }, []);

    const handleAdd = (student) => {
        const updatedStudents = [...students, student];
        setStudents(updatedStudents);
        saveStudents(updatedStudents);
        setShowForm(false);
    };

    const handleEdit = (updatedStudent) => {
        const updatedStudents = students.map((student) =>
            student.id === updatedStudent.id ? updatedStudent : student
        );

        setStudents(updatedStudents);
        saveStudents(updatedStudents);
        setSelectedStudent(null);
    };

    const handleDelete = (id) => {
        const confirmDelete = window.confirm(
            'Are you sure you want to delete this student?'
        );

        if (!confirmDelete) return;

        const updatedStudents = students.filter(
            (student) => student.id !== id
        );

        setStudents(updatedStudents);
        saveStudents(updatedStudents);
    };

    const filteredStudents = students.filter((student) => {
        const searchText = search.toLowerCase();

        return (
            (student.name || '').toLowerCase().includes(searchText) ||
            (student.email || '').toLowerCase().includes(searchText) ||
            (student.department || '').toLowerCase().includes(searchText) ||
            String(student.year || '').toLowerCase().includes(searchText)
        );
    });

    const activeStudents = students.filter(
        (student) => student.status === 'Active'
    ).length;

    const inactiveStudents = students.length - activeStudents;

    const openAddForm = () => {
        setSelectedStudent(null);
        setShowForm(true);
    };

    const closeForm = () => {
        setShowForm(false);
        setSelectedStudent(null);
    };

    const openEditForm = (student) => {
        setShowForm(false);
        setSelectedStudent(student);
    };

    return (
        <div className={styles.page}>

            {/* Page Heading */}
            <div className={styles.pageHeader}>
                <div>
                    <div className={styles.eyebrow}>
                        <GraduationCap size={16} />
                        STUDENT MANAGEMENT
                    </div>

                    <h1>Students</h1>

                    <p>
                        Manage student records and keep track of your
                        institution's students.
                    </p>
                </div>

                <button
                    type="button"
                    className={styles.addButton}
                    onClick={openAddForm}
                >
                    <Plus size={19} />
                    Add Student
                </button>
            </div>

            {/* Summary Cards */}
            <div className={styles.summaryGrid}>

                <div className={styles.summaryCard}>
                    <div className={`${styles.summaryIcon} ${styles.purpleIcon}`}>
                        <Users size={23} />
                    </div>

                    <div>
                        <p>Total Students</p>
                        <h2>{students.length}</h2>
                        <span>Registered students</span>
                    </div>
                </div>

                <div className={styles.summaryCard}>
                    <div className={`${styles.summaryIcon} ${styles.greenIcon}`}>
                        <UserCheck size={23} />
                    </div>

                    <div>
                        <p>Active Students</p>
                        <h2>{activeStudents}</h2>
                        <span>Currently active</span>
                    </div>
                </div>

                <div className={styles.summaryCard}>
                    <div className={`${styles.summaryIcon} ${styles.orangeIcon}`}>
                        <UserX size={23} />
                    </div>

                    <div>
                        <p>Inactive Students</p>
                        <h2>{inactiveStudents}</h2>
                        <span>Currently inactive</span>
                    </div>
                </div>

            </div>

            {/* Student List */}
            <div className={styles.tableCard}>

                <div className={styles.tableHeader}>
                    <div>
                        <h2>All Students</h2>
                        <p>
                            {filteredStudents.length} student(s) found
                        </p>
                    </div>

                    <div className={styles.searchContainer}>
                        <Search size={18} />

                        <input
                            type="text"
                            placeholder="Search students..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />

                        {search && (
                            <button
                                type="button"
                                onClick={() => setSearch('')}
                                aria-label="Clear search"
                                className={styles.clearButton}
                            >
                                <X size={17} />
                            </button>
                        )}
                    </div>
                </div>

                {/* Table */}
                <div className={styles.tableWrapper}>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>Student</th>
                                <th>Email Address</th>
                                <th>Department</th>
                                <th>Academic Year</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredStudents.length > 0 ? (
                                filteredStudents.map((student) => (
                                    <tr key={student.id}>
                                        <td>
                                            <div className={styles.studentInfo}>
                                                <div className={styles.avatar}>
                                                    {(student.name || '?')
                                                        .charAt(0)
                                                        .toUpperCase()}
                                                </div>

                                                <span>{student.name}</span>
                                            </div>
                                        </td>

                                        <td>{student.email}</td>
                                        <td>{student.department}</td>
                                        <td>{student.year}</td>

                                        <td>
                                            <span
                                                className={
                                                    student.status === 'Active'
                                                        ? styles.activeStatus
                                                        : styles.inactiveStatus
                                                }
                                            >
                                                <span className={styles.statusDot}></span>
                                                {student.status}
                                            </span>
                                        </td>

                                        <td>
                                            <div className={styles.actionButtons}>
                                                <button
                                                    type="button"
                                                    className={styles.editButton}
                                                    onClick={() => openEditForm(student)}
                                                    title="Edit student"
                                                    aria-label="Edit student"
                                                >
                                                    <Pencil size={16} />
                                                </button>

                                                <button
                                                    type="button"
                                                    className={styles.deleteButton}
                                                    onClick={() => handleDelete(student.id)}
                                                    title="Delete student"
                                                    aria-label="Delete student"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6">
                                        <div className={styles.emptyState}>
                                            <div className={styles.emptyIcon}>
                                                <Users size={30} />
                                            </div>

                                            <h3>No Students Found</h3>

                                            <p>
                                                {search
                                                    ? 'Try searching with a different keyword.'
                                                    : 'Start by adding your first student.'}
                                            </p>

                                            {!search && (
                                                <button
                                                    type="button"
                                                    className={styles.emptyAddButton}
                                                    onClick={openAddForm}
                                                >
                                                    <Plus size={17} />
                                                    Add Student
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

            </div>

            {/* Add Form */}
            {showForm && (
                <StudentForm
                    onSubmit={handleAdd}
                    onClose={closeForm}
                />
            )}

            {/* Edit Form */}
            {selectedStudent && (
                <StudentForm
                    student={selectedStudent}
                    onSubmit={handleEdit}
                    onClose={closeForm}
                />
            )}

        </div>
    );
}

export default Students;
