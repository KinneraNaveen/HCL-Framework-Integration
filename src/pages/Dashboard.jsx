import { Link } from 'react-router-dom';
import '../styles/Dashboard.css';

const Dashboard = () => {
    return (
        <div className="dashboard-container">
            <h1 className="dashboard-title">My Projects Dashboard</h1>

            <div className="dashboard-grid">
                <Link to="/calculator" className="dashboard-card">
                    <div className="card-icon">🧮</div>
                    <h2 className="card-title">Calculator</h2>
                    <p className="card-desc">Modern glassmorphism calculator with history.</p>
                </Link>

                <Link to="/registration" className="dashboard-card">
                    <div className="card-icon">📝</div>
                    <h2 className="card-title">Student Registration</h2>
                    <p className="card-desc">Manage student records with a sleek interface.</p>
                </Link>
            </div>

            <footer className="dashboard-footer">
                <p>Developed by KINNERANAVEEN - 99220040288</p>
            </footer>
        </div>
    );
};

export default Dashboard;
