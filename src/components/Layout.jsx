import Sidebar from './Sidebar';
import '../styles/Layout.css';

const Layout = ({ children }) => {
    return (
        <div className="layout">
            <Sidebar />
            <main className="main-content">
                <header className="topbar">
                    <div className="search-bar">
                        <input type="text" placeholder="Search for students, companies..." />
                    </div>
                    <div className="user-profile">
                        <div className="profile-info">
                            <span className="profile-name">Admin User</span>
                            <span className="profile-role">Super Admin</span>
                        </div>
                        <div className="profile-avatar">AD</div>
                    </div>
                </header>
                <div className="page-container">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default Layout;
