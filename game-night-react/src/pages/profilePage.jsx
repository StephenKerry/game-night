import { useContext } from "react";
import { AuthContext } from "../contexts/authContext";
import { TonightContext } from "../contexts/tonightContext";
import { useNavigate } from "react-router";
import { useQuery } from '@tanstack/react-query';
import { getGames } from "../api/games-api";
import Spinner from '../components/spinner';
import { Container, Typography, Button, Avatar, Paper, Grid, Stack } from "@mui/material";
import SportsEsportsIcon from '@mui/icons-material/SportsEsports';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import NightlifeIcon from '@mui/icons-material/Nightlife';

const ProfilePage = () => {
    const context = useContext(AuthContext);
    const { tonight } = useContext(TonightContext);
    const navigate = useNavigate();

    const { data: games, isPending } = useQuery({
        queryKey: ['games'],
        queryFn: getGames,
        enabled: context.isAuthenticated,
        staleTime: 0
    });

    if (!context.isAuthenticated) {
        return (
            <Container sx={{ textAlign: 'center' }}>
                <Typography variant="h6">
                    You must log in to see your profile!
                </Typography>

                <Button
                    variant="contained"
                    sx={{mt:2}}
                    onClick={() => navigate("/login")}
                >
                    Login
                </Button>
            </Container>
        );
    }

    if (isPending) {
        return <Spinner />;
    }

    const playedCount = games.filter((game) => game.played).length;

    // One box for each stat on the profile
    const stats = [
        { label: "Games in library", value: games.length, icon: <SportsEsportsIcon fontSize="large" />, colour: '#e1d9ff' },
        { label: "Games played", value: playedCount, icon: <EmojiEventsIcon fontSize="large" />, colour: '#d7f7d9' },
        { label: "On tonight's list", value: tonight.length, icon: <NightlifeIcon fontSize="large" />, colour: '#ccf7ff' }
    ];

    return (
        <Container maxWidth="md" sx={{ textAlign: 'center' }}>
            <Stack sx={{ alignItems: 'center', mb: 4 }} spacing={1}>
                <Avatar sx={{ width: 90, height: 90, fontSize: 40, backgroundColor: '#9c27b0' }}>
                    {context.userName.charAt(0).toUpperCase()}
                </Avatar>
                <Typography variant="h4">
                    {context.userName}
                </Typography>
                <Typography variant="subtitle1">
                    Game Night player
                </Typography>
            </Stack>

            <Grid container spacing={3} sx={{ justifyContent: 'center' }}>
                {stats.map((stat) => (
                    <Grid key={stat.label} size={{ xs: 12, sm: 4 }}>
                        <Paper sx={{ padding: '20px', backgroundColor: stat.colour, borderRadius: '20px' }}>
                            {stat.icon}
                            <Typography variant="h3">
                                {stat.value}
                            </Typography>
                            <Typography variant="subtitle1">
                                {stat.label}
                            </Typography>
                        </Paper>
                    </Grid>
                ))}
            </Grid>

            <Stack direction="row" spacing={2} sx={{ justifyContent: 'center', mt: 4 }}>
                <Button variant="contained" onClick={() => navigate("/games")}>
                    My Games
                </Button>
                <Button variant="contained" color="secondary" onClick={() => navigate("/tonight")}>
                    Tonight's List
                </Button>
            </Stack>
        </Container>
    );
};

export default ProfilePage;