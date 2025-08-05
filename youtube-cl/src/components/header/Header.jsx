import "./header.css"
const Header = () => {
    return (
        <header>
            <div className="header-left">
                <div className="logo">
                    <span className="logo-icon">
                        <span className="logo-icon">
                         <span className="logo-icon"><i className="fab fa-youtube"></i></span>
                        </span>
                    </span>
                    <span className="logo-text">Youtube</span>
                </div>
            </div>

            <div className="header-mid">
                <input
                    type="text"
                    placeholder="Search"
                    className="search-input"
                />
            </div>

            <div className="header-right">
                <span className="notification-icon">
                  <i className="fas fa-bell"></i>
                </span>
            </div>
        </header>
    )
}

export default Header;