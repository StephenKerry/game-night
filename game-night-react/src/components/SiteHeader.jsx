import { useContext } from "react";
import { useNavigate, Link } from "react-router";
import { AuthContext } from "../contexts/authContext";
import { AppBar, Toolbar, Box, Typography, Button } from "@mui/material";

const Header = () => {
  const context = useContext(AuthContext);
  const navigate = useNavigate();

  // added in Header links that turn cyan when you hover over them
  const navButtonStyle = {
    "&:hover": {
      color: "#00e5ff",
      backgroundColor: "rgba(255, 255, 255, 0.1)"
    }
  };

  return (
    <AppBar position="static" elevation={0} sx={{ bgcolor: "#1a1a2e", borderBottom: "3px solid #9c27b0", mb: '1em'}}>
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
          <Typography
            variant="h5"
            component={Link}
            to="/"
            sx={{ color: "#00e5ff", textDecoration: "none", fontWeight: "bold", fontFamily: "'Arial Black', sans-serif" }}
          >
            Game Night
          </Typography>

          <Box component="nav" sx={{ display: "flex", gap: 3 }}>
            {context.isAuthenticated ? (
              <>
                <Button color="inherit" sx={navButtonStyle} component={Link} to="/games">
                  Games
                </Button>
                <Button color="inherit" sx={navButtonStyle} component={Link} to="/tonight">
                  Tonight
                </Button>
                <Button color="inherit" sx={navButtonStyle} component={Link} to="/profile">
                  Profile
                </Button>
              </>
            ) : (
              <>
                <Button color="inherit" sx={navButtonStyle} component={Link} to="/login">
                  Login
                </Button>
                <Button color="inherit" sx={navButtonStyle} component={Link} to="/signup">
                  Signup
                </Button>
              </>
            )}
          </Box>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          {context.isAuthenticated ? (
            <>
              <Typography>Welcome {context.userName}!</Typography>
              <Button
                color="inherit"
                variant="outlined"
                sx={navButtonStyle}
                onClick={() => context.signout()}
              >
                Sign out
              </Button>
            </>
          ) : (
            <>
              <Typography>You are not logged in</Typography>
              <Button
                color="inherit"
                variant="outlined"
                sx={navButtonStyle}
                onClick={() => navigate("/login")}
              >
                Login
              </Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;