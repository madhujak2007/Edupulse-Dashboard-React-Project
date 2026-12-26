
const STORAGE_KEY = 'edupulse_students';

// Get all students from LocalStorage
export const getStudents = () => {
    try {
        const savedStudents = localStorage.getItem(STORAGE_KEY);

        if (!savedStudents) {
            return [];
        }

        const students = JSON.parse(savedStudents);

        return Array.isArray(students) ? students : [];

    } catch (error) {
        console.error('Error getting students:', error);
        return [];
    }
};

// Save students to LocalStorage
export const saveStudents = (students) => {
    try {
        if (!Array.isArray(students)) {
            console.error('Students must be an array');
            return false;
        }

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(students)
        );

        return true;

    } catch (error) {
        console.error('Error saving students:', error);
        return false;
    }
};

// Add a new student
export const addStudent = (student) => {
    const students = getStudents();

    const updatedStudents = [
        ...students,
        student
    ];

    return saveStudents(updatedStudents);
};

// Update an existing student
export const updateStudent = (updatedStudent) => {
    const students = getStudents();

    const updatedStudents = students.map((student) =>
        student.id === updatedStudent.id
            ? updatedStudent
            : student
    );

    return saveStudents(updatedStudents);
};

// Delete a student
export const deleteStudent = (studentId) => {
    const students = getStudents();

    const updatedStudents = students.filter(
        (student) => student.id !== studentId
    );

    return saveStudents(updatedStudents);
};

// Clear all student records
export const clearStudents = () => {
    localStorage.removeItem(STORAGE_KEY);
};
