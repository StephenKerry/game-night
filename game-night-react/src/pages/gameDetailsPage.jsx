import { useParams, useNavigate } from "react-router";
import { useQuery } from '@tanstack/react-query';
import { getGame } from "../api/games-api";
import Spinner from '../components/spinner';
import GenreIcon from '../components/genreIcon';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import GroupsIcon from '@mui/icons-material/Groups';
import { Container, Paper, Typography, Chip, Stack, Button } from "@mui/material";

const GameDetailsPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const { data: game, error, isPending, isError } = useQuery({
        queryKey: ['game', { id: id }],
        queryFn: getGame,
        staleTime: 0
    });

    if (isPending) {
        return <Spinner />;
    }

    if (isError) {
        return <h1>{error.message}</h1>;
    }

    return (
        <Container maxWidth="sm" sx={{ mt: 4 }}>
            <Paper sx={{ padding: '30px', textAlign: 'center', borderRadius: '20px' }}>
                <Typography variant="h3" component="h2" gutterBottom>
                    {game.title}
                </Typography>

                <Stack direction="row" spacing={1} sx={{ justifyContent: 'center', mb: 3 }}>
                    <Chip icon={<GenreIcon genre={game.genre} />} label={game.genre} color="primary" />
                    <Chip label={game.platform} />
                    <Chip label={game.played ? "Played" : "Not played yet"} color={game.played ? "success" : "default"} />
                </Stack>

                <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
                    <CalendarMonthIcon />
                    Released: {new Date(game.releaseDate).toLocaleDateString()}
                </Typography>

                <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
                    <GroupsIcon />
                    Up to {game.maxPlayers} players
                </Typography>

                <Typography variant="subtitle1" sx={{ fontStyle: 'italic', mt: 2 }}>
                    {game.description}
                </Typography>

                <Button variant="contained" sx={{ mt: 3 }} onClick={() => navigate("/games")}>
                    Back to Games
                </Button>
            </Paper>
        </Container>
    );
};

export default GameDetailsPage;