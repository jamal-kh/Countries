import { LightModeOutlined, DarkModeOutlined } from "@mui/icons-material";
import { useTheme } from "../../context/ThemeContext";

const Header = () => {

  const { theme, toggleTheme } = useTheme();



  return (
    <nav className="nav-bar">
        <h2>Where in the world?</h2>
        <button className="mode-btn" id="modeBtn" onClick={toggleTheme}>
          {theme === "Dark" ? <LightModeOutlined /> : <DarkModeOutlined />}
          <p>{theme === "Dark" ? "Light Mode" : "Dark Mode"}</p>
        </button>
    </nav>
  );
};

export default Header;
