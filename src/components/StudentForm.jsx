
import { useEffect, useState } from 'react';
import { X, UserPlus, Save } from 'lucide-react';
import styles from './StudentForm.module.css';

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

function StudentForm({ onSubmit, onClose, student }) {

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        department: '',
        year: '',
        status: 'Active'
    });

    useEffect(() => {
        if (student) {
            setFormData({
                name: student.name || '',
                email: student.email || '',
                department: student.department || '',
                year: student.year || '',
                status: student.status || 'Active'
            });
        }
    }, [student]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleClose = () => {
        if (typeof onClose === 'function') {
            onClose();
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const studentData = {
            ...formData,
            id: student ? student.id : Date.now()
        };

        if (typeof onSubmit === 'function') {
            onSubmit(studentData);
        }
    };

    return (
        <div
            className={styles.overlay}
            onClick={handleClose}
        >
            <div
                className={styles.modal}
                onClick={(e) => e.stopPropagation()}
            >

                {/* Header */}
                <div className={styles.header}>

                    <div className={styles.heading}>
                        <div className={styles.iconBox}>
                            {student
                                ? <Save size={22} />
                                : <UserPlus size={22} />
                            }
                        </div>

                        <div>
                            <h2>
                                {student ? 'Edit Student' : 'Add New Student'}
                            </h2>

                            <p>
                                {student
                                    ? 'Update student information'
                                    : 'Enter the student details below'
                                }
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        className={styles.closeButton}
                        onClick={handleClose}
                        aria-label="Close form"
                    >
                        <X size={22} />
                    </button>

                </div>

                {/* Form */}
                <form onSubmit={handleSubmit}>

                    <div className={styles.formBody}>

                        <div className={styles.formGroup}>
                            <label>Student Name</label>

                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter student name"
                                required
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label>Email Address</label>

                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter email address"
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
                                <option value="">Select Department</option>

                                {departments.map((department) => (
                                    <option key={department} value={department}>
                                        {department}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className={styles.formGroup}>
                            <label>Academic Year</label>

                            <select
                                name="year"
                                value={formData.year}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select Year</option>
                                <option value="1st Year">1st Year</option>
                                <option value="2nd Year">2nd Year</option>
                                <option value="3rd Year">3rd Year</option>
                                <option value="4th Year">4th Year</option>
                            </select>
                        </div>

                        <div className={styles.formGroup}>
                            <label>Student Status</label>

                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                            >
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
                            </select>
                        </div>

                    </div>

                    {/* Footer Buttons */}
                    <div className={styles.footer}>

                        <button
                            type="button"
                            className={styles.cancelButton}
                            onClick={handleClose}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className={styles.saveButton}
                        >
                            <Save size={17} />
                            {student ? 'Update Student' : 'Save Student'}
                        </button>

                    </div>

                </form>

            </div>
        </div>
    );
}

export default StudentForm;
