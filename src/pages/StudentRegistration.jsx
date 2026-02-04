import { useState, useEffect } from 'react';
import '../styles/StudentRegistration.css';

const STORAGE_KEY = 'students_list_v1';

const StudentRegistration = () => {
    const [students, setStudents] = useState([]);
    const [msg, setMsg] = useState({ text: '', type: '' });

    // Form State
    const [formData, setFormData] = useState({
        enrollment: '',
        fullName: '',
        fatherName: '',
        dob: '',
        gender: '',
        classGrade: '',
        institution: '',
        nativePlace: '',
        contact: '',
        email: '',
        address: '',
    });
    const [belongings, setBelongings] = useState([]);

    useEffect(() => {
        try {
            const stored = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
            setStudents(stored);
        } catch (e) {
            console.error('Error reading students', e);
        }
    }, []);

    const showMessage = (text, type = 'success') => {
        setMsg({ text, type });
        setTimeout(() => setMsg({ text: '', type: '' }), 3500);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleCheckboxChange = (e) => {
        const { value, checked } = e.target;
        if (checked) {
            setBelongings(prev => [...prev, value]);
        } else {
            setBelongings(prev => prev.filter(item => item !== value));
        }
    };

    const readFileAsDataURL = (file) => {
        return new Promise((resolve, reject) => {
            const fr = new FileReader();
            fr.onload = () => resolve(fr.result);
            fr.onerror = reject;
            fr.readAsDataURL(file);
        });
    };

    const validateForm = (data) => {
        if (!data.enrollment || data.enrollment.trim().length < 2) return 'Please enter enrollment number.';
        if (!data.fullName || data.fullName.trim().length < 2) return 'Please enter a valid full name.';
        if (!data.fatherName || data.fatherName.trim().length < 2) return "Please enter father's name.";
        if (!data.dob) return 'Please select date of birth.';
        if (!data.gender) return 'Please select gender.';
        if (!data.classGrade || data.classGrade.trim().length < 1) return 'Please enter class or grade.';
        if (!data.institution || data.institution.trim().length < 2) return 'Please enter institution name.';
        if (!data.nativePlace || data.nativePlace.trim().length < 2) return 'Please enter native place.';
        if (!data.contact || !/^\+?[0-9\s-]{7,15}$/.test(data.contact)) return 'Please provide a valid contact number.';
        if (data.email && !/^\S+@\S+\.\S+$/.test(data.email)) return 'Please provide a valid email address.';
        if (!data.address || data.address.trim().length < 3) return 'Please provide a valid address.';

        const dob = new Date(data.dob);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (dob >= today) return 'Date of birth must be earlier than today.';
        return '';
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const file = e.target.profilePhoto.files[0];

        const data = {
            ...formData,
            id: Date.now().toString(),
            belongings: belongings,
            photo: ''
        };

        const error = validateForm(data);
        if (error) { showMessage(error, 'error'); return; }

        if (file) {
            if (file.size > 100 * 1024) {
                showMessage('Error: Profile photo is too large (max 100KB).', 'error');
                return;
            }
            try {
                data.photo = await readFileAsDataURL(file);
            } catch (err) {
                showMessage('Error reading photo file.', 'error');
                return;
            }
        }

        const newStudents = [data, ...students];
        setStudents(newStudents);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newStudents));

        // Reset
        setFormData({
            enrollment: '', fullName: '', fatherName: '', dob: '', gender: '',
            classGrade: '', institution: '', nativePlace: '', contact: '',
            email: '', address: ''
        });
        setBelongings([]);
        e.target.reset();
        showMessage('Student registered successfully.');
    };

    const handleDelete = (id) => {
        if (!window.confirm('Delete this registration?')) return;
        const newStudents = students.filter(s => s.id !== id);
        setStudents(newStudents);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newStudents));
        showMessage('Registration deleted.');
    };

    const handleClearAll = () => {
        if (!window.confirm('Clear all registrations?')) return;
        setStudents([]);
        localStorage.removeItem(STORAGE_KEY);
        showMessage('All registrations cleared.');
    };

    return (
        <div className="student-reg-wrapper">
            <main className="student-container">
                <header className="header">
                    <div>
                        <h1>Student Registration</h1>
                        <p className="lead">Register students and manage records securely and efficiently.</p>
                    </div>
                </header>

                <section className="content-stack">
                    <div className="form-panel">
                        <h2 className="form-title">New Student Registration</h2>
                        <p className="form-sub">Complete the form below to add a student record.</p>

                        <form onSubmit={handleSubmit} noValidate>
                            <div className="row">
                                <div className="field">
                                    <label htmlFor="enrollment">Enrollment No.</label>
                                    <input id="enrollment" name="enrollment" type="text" value={formData.enrollment} onChange={handleInputChange} required placeholder="Enrollment number" />
                                </div>
                                <div className="field">
                                    <label htmlFor="fullName">Full Name</label>
                                    <input id="fullName" name="fullName" type="text" value={formData.fullName} onChange={handleInputChange} required placeholder="Full name" />
                                </div>
                            </div>

                            <div className="row">
                                <div className="field">
                                    <label htmlFor="fatherName">Father's Name</label>
                                    <input id="fatherName" name="fatherName" type="text" value={formData.fatherName} onChange={handleInputChange} required placeholder="Father's name" />
                                </div>
                                <div className="field">
                                    <label htmlFor="dob">Date of Birth</label>
                                    <input id="dob" name="dob" type="date" value={formData.dob} onChange={handleInputChange} required />
                                </div>
                            </div>

                            <div className="row">
                                <div className="field">
                                    <label htmlFor="gender">Gender</label>
                                    <select id="gender" name="gender" value={formData.gender} onChange={handleInputChange} required>
                                        <option value="">Select</option>
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                                <div className="field">
                                    <label htmlFor="classGrade">Class / Grade</label>
                                    <input id="classGrade" name="classGrade" type="text" value={formData.classGrade} onChange={handleInputChange} placeholder="Class or grade" required />
                                </div>
                            </div>

                            <div className="row">
                                <div className="field">
                                    <label htmlFor="institution">School / College</label>
                                    <input id="institution" name="institution" type="text" value={formData.institution} onChange={handleInputChange} placeholder="Institution name" required />
                                </div>
                                <div className="field">
                                    <label htmlFor="nativePlace">Native Place</label>
                                    <input id="nativePlace" name="nativePlace" type="text" value={formData.nativePlace} onChange={handleInputChange} placeholder="Native place" required />
                                </div>
                                <div className="field">
                                    <label htmlFor="contact">Contact Number</label>
                                    <input id="contact" name="contact" type="tel" value={formData.contact} onChange={handleInputChange} placeholder="Mobile number" required />
                                </div>
                            </div>

                            <div className="row">
                                <div className="field">
                                    <label htmlFor="email">Email</label>
                                    <input id="email" name="email" type="email" value={formData.email} onChange={handleInputChange} placeholder="Email address" />
                                </div>
                                <div className="field">
                                    <label htmlFor="address">Address</label>
                                    <input id="address" name="address" type="text" value={formData.address} onChange={handleInputChange} placeholder="Address" required />
                                </div>
                            </div>

                            <div className="row">
                                <div className="field">
                                    <label htmlFor="profilePhoto">Profile Photo (optional)</label>
                                    <input id="profilePhoto" name="profilePhoto" type="file" accept="image/*" />
                                    <small style={{ color: 'rgba(255,255,255,0.6)' }}>Optional: max 100KB</small>
                                </div>
                            </div>

                            <fieldset className="field belongings">
                                <legend>Belongings</legend>
                                {['Books', 'Laptop', 'ID Card', 'Uniform'].map(item => (
                                    <label key={item}>
                                        <input type="checkbox" name="belongings" value={item} checked={belongings.includes(item)} onChange={handleCheckboxChange} /> {item}
                                    </label>
                                ))}
                            </fieldset>

                            <div className="actions">
                                <button type="submit" className="btn primary">Register</button>
                                <button type="reset" className="btn outline" onClick={() => {
                                    setFormData({
                                        enrollment: '', fullName: '', fatherName: '', dob: '', gender: '',
                                        classGrade: '', institution: '', nativePlace: '', contact: '',
                                        email: '', address: ''
                                    });
                                    setBelongings([]);
                                }}>Reset</button>
                                <button type="button" className="btn clear" onClick={handleClearAll}>Clear All</button>
                            </div>

                            {msg.text && <p className={`message ${msg.type}`}>{msg.text}</p>}
                        </form>
                    </div>

                    <div className="list-panel">
                        <div className="list-header">
                            <h2>Registered Students</h2>
                            <div className="count">Total: {students.length}</div>
                        </div>

                        <div className="table-wrap">
                            <table className="students-table">
                                <thead>
                                    <tr>
                                        <th>#</th><th>Photo</th><th>Enrollment</th><th>Name</th><th>DOB</th>
                                        <th>Gender</th><th>Class</th><th>Institution</th><th>Contact</th>
                                        <th>Email</th><th>Native Place</th><th>Belongings</th><th>Address</th><th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {students.length === 0 ? (
                                        <tr>
                                            <td colSpan="14">
                                                <div className="empty-state">
                                                    <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.6 }}>
                                                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                                                        <circle cx="9" cy="7" r="4"></circle>
                                                        <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                                                        <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                                                    </svg>
                                                    <div style={{ marginTop: '10px' }}>No registrations yet</div>
                                                </div>
                                            </td>
                                        </tr>
                                    ) : (
                                        students.map((s, idx) => (
                                            <tr key={s.id}>
                                                <td data-label="No.">{idx + 1}</td>
                                                <td data-label="Photo">{s.photo ? <img src={s.photo} alt={s.fullName} className="avatar" /> : '-'}</td>
                                                <td data-label="Enrollment">{s.enrollment}</td>
                                                <td data-label="Name">{s.fullName}</td>
                                                <td data-label="DOB">{s.dob}</td>
                                                <td data-label="Gender">{s.gender}</td>
                                                <td data-label="Class">{s.classGrade}</td>
                                                <td data-label="Institution">{s.institution}</td>
                                                <td data-label="Contact">{s.contact}</td>
                                                <td data-label="Email">{s.email || '-'}</td>
                                                <td data-label="Native Place">{s.nativePlace}</td>
                                                <td data-label="Belongings">{(s.belongings || []).join(', ') || '-'}</td>
                                                <td data-label="Address">{s.address}</td>
                                                <td data-label="Actions">
                                                    <button className="action-btn delete" onClick={() => handleDelete(s.id)}>Delete</button>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>

                <footer className="footer">Student Registration System</footer>
            </main>
        </div>
    );
};

export default StudentRegistration;
