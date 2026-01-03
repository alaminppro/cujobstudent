import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Building2, Briefcase, Settings, LogOut, CheckCircle2 } from 'lucide-react';
import '../styles/Sidebar.css';

const Sidebar = () => {
    const navItems = [
        { icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '/' },
        { icon: <Users size={20} />, label: 'Verify Students', path: '/verify-students' },
        { icon: <Building2 size={20} />, label: 'Verify Companies', path: '/verify-companies' },
        { icon: <Briefcase size={20} />, label: 'Manage Jobs', path: '/jobs' },
        { icon: <Settings size={20} />, label: 'Settings', path: '/settings' },
    ];

    return (
        <aside className="sidebar">
            <div className="sidebar-logo">
                <CheckCircle2 className="logo-icon" />
                <span>Admin<span>HUB</span></span>
            </div>

            <nav className="sidebar-nav">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                    >
                        {item.icon}
                        <span>{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="sidebar-footer">
                <button className="logout-btn">
                    <LogOut size={20} />
                    <span>Logout</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
