import { useContext } from "react";
import { AuthContext } from '../contexts/authContext';
import { useNavigate } from "react-router";
import { Container, Typography, Button, Stack } from "@mui/material";
import SportsEsportsIcon from '@mui/icons-material/SportsEsports';

const StartPage = () => {
    const context = useContext(AuthContext);
    const navigate = useNavigate();

    return (
        <Container sx={{ textAlign: 'center', mt: 6 }}>
            <SportsEsportsIcon sx={{ fontSize: 100, color: '#9c27b0' }} />

            <Typography variant="h3" sx={{ fontFamily: "'Arial Black', sans-serif", mb: 2 }}>
                Game Night
            </Typography>

            {context.isAuthenticated ? (
                <>
                    <Typography variant="h6" sx={{ mb: 3 }}>
                        Welcome back {context.userName}! Ready to pick tonight's games?
                    </Typography>
                    <Stack direction="row" spacing={2} sx={{ justifyContent: 'center' }}>
                        <Button variant="contained" size="large" onClick={() => navigate("/games")}>
                            My Games
                        </Button>
                        <Button variant="contained" size="large" color="secondary" onClick={() => navigate("/tonight")}>
                            Tonight's List
                        </Button>
                    </Stack>
                </>
            ) : (
                <>
                    <Typography variant="h6" sx={{ mb: 3 }}>
                        Keep track of your multiplayer games and plan what to play with your friends.
                    </Typography>
                    <Stack direction="row" spacing={2} sx={{ justifyContent: 'center' }}>
                        <Button variant="contained" size="large" onClick={() => navigate("/login")}>
                            Login
                        </Button>
                        <Button variant="outlined" size="large" onClick={() => navigate("/signup")}>
                            Signup
                        </Button>
                    </Stack>
                </>
            )}
        </Container>
    );
};

export default StartPage;