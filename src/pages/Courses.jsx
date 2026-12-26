
import { useEffect, useState } from 'react';
import {
    BookOpen,
    Clock,
    GraduationCap,
    Plus,
    Search,
    Pencil,
    Trash2,
    X,
    Layers,
    Users
} from 'lucide-react';

import styles from './Courses.module.css';

const STORAGE_KEY = 'edupulse_courses';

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

const initialCourses = [
    { id: 1, name: 'Java Programming', code: 'JAVA101', duration: '6 Months', department: 'Computer Science' },
    { id: 2, name: 'Web Development', code: 'WEB102', duration: '4 Months', department: 'Computer Science' },
    { id: 3, name: 'Python Programming', code: 'PY103', duration: '5 Months', department: 'Computer Science' },
    { id: 4, name: 'Business Management', code: 'BM104', duration: '6 Months', department: 'Commerce' },
    { id: 5, name: 'Mathematics', code: 'MATH105', duration: '3 Months', department: 'Computer Applications' },
    { id: 6, name: 'English Communication', code: 'ENG106', duration: '3 Months', department: 'English' }
];

function Courses() {
    const [courses, setCourses] = useState(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            return saved ? JSON.parse(saved) : initialCourses;
        } catch {
            return initialCourses;
        }
    });

    const [search, setSearch] = useState('');
    const [selectedDepartment, setSelectedDepartment] = useState('All');
    const [showForm, setShowForm] = useState(false);
    const [editId, setEditId] = useState(null);

    const [formData, setFormData] = useState({
        name: '',
        code: '',
        duration: '',
        department: 'Computer Science'
    });

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(courses));
    }, [courses]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const openAddForm = () => {
        setEditId(null);
        setFormData({
            name: '',
            code: '',
            duration: '',
            department: 'Computer Science'
        });
        setShowForm(true);
    };

    const handleEdit = (course) => {
        setEditId(course.id);
        setFormData({
            name: course.name,
            code: course.code,
            duration: course.duration,
            department: course.department
        });
        setShowForm(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const codeExists = courses.some(course =>
            course.code.toLowerCase() === formData.code.trim().toLowerCase() &&
            course.id !== editId
        );

        if (codeExists) {
            alert('This course code already exists!');
            return;
        }

        const updatedData = {
            ...formData,
            name: formData.name.trim(),
            code: formData.code.trim(),
            duration: formData.duration.trim()
        };

        if (editId !== null) {
            setCourses(courses.map(course =>
                course.id === editId
                    ? { ...updatedData, id: editId }
                    : course
            ));
        } else {
            setCourses([
                ...courses,
                { ...updatedData, id: Date.now() }
            ]);
        }

        closeForm();
    };

    const closeForm = () => {
        setShowForm(false);
        setEditId(null);
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this course?')) {
            setCourses(courses.filter(course => course.id !== id));
        }
    };

    const filteredCourses = courses.filter(course => {
        const matchesSearch =
            `${course.name} ${course.code} ${course.department}`
                .toLowerCase()
                .includes(search.toLowerCase());

        const matchesDepartment =
            selectedDepartment === 'All' ||
            course.department === selectedDepartment;

        return matchesSearch && matchesDepartment;
    });

    return (
        <div className={styles.page}>

            {/* Header */}
            <div className={styles.header}>
                <div>
                    <h1>Courses</h1>
                    <p>Manage and organize academic courses.</p>
                </div>

                <button className={styles.addButton} onClick={openAddForm}>
                    <Plus size={19} />
                    Add New Course
                </button>
            </div>

            {/* Statistics */}
            <div className={styles.statsGrid}>

                <div className={styles.statCard}>
                    <div className={`${styles.statIcon} ${styles.purple}`}>
                        <BookOpen size={24} />
                    </div>
                    <div>
                        <p>Total Courses</p>
                        <h2>{courses.length}</h2>
                    </div>
                </div>

                <div className={styles.statCard}>
                    <div className={`${styles.statIcon} ${styles.blue}`}>
                        <Layers size={24} />
                    </div>
                    <div>
                        <p>Departments Covered</p>
                        <h2>{new Set(courses.map(c => c.department)).size}</h2>
                    </div>
                </div>

                <div className={styles.statCard}>
                    <div className={`${styles.statIcon} ${styles.green}`}>
                        <GraduationCap size={25} />
                    </div>
                    <div>
                        <p>Available Courses</p>
                        <h2>{filteredCourses.length}</h2>
                    </div>
                </div>

            </div>

            {/* Search and Filter */}
            <div className={styles.filterSection}>

                <div className={styles.searchBox}>
                    <Search size={19} />
                    <input
                        type="text"
                        placeholder="Search courses..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <select
                    value={selectedDepartment}
                    onChange={(e) => setSelectedDepartment(e.target.value)}
                >
                    <option value="All">All Departments</option>
                    {departments.map(department => (
                        <option key={department} value={department}>
                            {department}
                        </option>
                    ))}
                </select>

            </div>

            {/* Course Cards */}
            <div className={styles.courseGrid}>

                {filteredCourses.map(course => (

                    <div className={styles.courseCard} key={course.id}>

                        <div className={styles.cardTop}>
                            <div className={styles.courseIcon}>
                                <BookOpen size={26} />
                            </div>

                            <span className={styles.courseCode}>
                                {course.code}
                            </span>
                        </div>

                        <h2>{course.name}</h2>

                        <p className={styles.department}>
                            {course.department}
                        </p>

                        <div className={styles.courseInfo}>
                            <Clock size={17} />
                            <span>{course.duration}</span>
                        </div>

                        <div className={styles.academicInfo}>
                            <GraduationCap size={18} />
                            <span>Academic Course</span>
                        </div>

                        <div className={styles.cardActions}>

                            <button
                                className={styles.editButton}
                                onClick={() => handleEdit(course)}
                            >
                                <Pencil size={16} />
                                Edit
                            </button>

                            <button
                                className={styles.deleteButton}
                                onClick={() => handleDelete(course.id)}
                            >
                                <Trash2 size={16} />
                                Delete
                            </button>

                        </div>

                    </div>

                ))}

            </div>

            {/* Empty State */}
            {filteredCourses.length === 0 && (
                <div className={styles.emptyState}>
                    <BookOpen size={40} />
                    <h3>No courses found</h3>
                    <p>Try another search or add a new course.</p>
                </div>
            )}

            {/* Add / Edit Modal */}
            {showForm && (

                <div className={styles.overlay} onClick={closeForm}>

                    <div
                        className={styles.modal}
                        onClick={(e) => e.stopPropagation()}
                    >

                        <div className={styles.modalHeader}>
                            <div>
                                <h2>
                                    {editId !== null ? 'Edit Course' : 'Add New Course'}
                                </h2>
                                <p>Enter the course information below.</p>
                            </div>

                            <button onClick={closeForm}>
                                <X size={22} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit}>

                            <div className={styles.formGroup}>
                                <label>Course Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter course name"
                                    required
                                />
                            </div>

                            <div className={styles.formGroup}>
                                <label>Course Code</label>
                                <input
                                    type="text"
                                    name="code"
                                    value={formData.code}
                                    onChange={handleChange}
                                    placeholder="Example: JAVA101"
                                    required
                                />
                            </div>

                            <div className={styles.formGroup}>
                                <label>Duration</label>
                                <input
                                    type="text"
                                    name="duration"
                                    value={formData.duration}
                                    onChange={handleChange}
                                    placeholder="Example: 6 Months"
                                    required
                                />
                            </div>

                            <div className={styles.formGroup}>
                                <label>Department</label>
                                <select
                                    name="department"
                                    value={formData.department}
                                    onChange={handleChange}
                                    required
                                >
                                    {departments.map(department => (
                                        <option key={department} value={department}>
                                            {department}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className={styles.modalActions}>
                                <button
                                    type="button"
                                    className={styles.cancelButton}
                                    onClick={closeForm}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className={styles.saveButton}
                                >
                                    {editId !== null ? 'Update Course' : 'Save Course'}
                                </button>
                            </div>

                        </form>

                    </div>

                </div>

            )}

        </div>
    );
}

export default Courses;
