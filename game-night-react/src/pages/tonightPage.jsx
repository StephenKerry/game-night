import { useContext } from "react";
import { useQueries } from "@tanstack/react-query";
import { TonightContext } from "../contexts/tonightContext";
import { getGame } from "../api/games-api";
import Spinner from '../components/spinner';
import { Container, Typography, Grid, Card, CardHeader, CardContent, CardActions, Button, Chip, Box } from "@mui/material";

const TonightPage = () => {
    const { tonight: gameIds, removeFromTonight, clearTonight } = useContext(TonightContext);

    
    const tonightQueries = useQueries({
        queries: gameIds.map((gameId) => {
            return {
                queryKey: ['game', { id: gameId }],
                queryFn: getGame,
                staleTime: 0
            }
        })
    });

    
    const isPending = tonightQueries.find((g) => g.isPending === true);

    if (isPending) {
        return <Spinner />;
    }

    const games = tonightQueries
        .filter((q) => q.isSuccess)
        .map((q) => q.data);

    return (
        <Container maxWidth="md" component="main">
            <Typography variant="h4" component="h2" align="center" gutterBottom>
                Tonight's Games
            </Typography>

            {games.length === 0 ? (
                <Typography align="center">
                    No games picked for tonight yet. Add some from your Games page!
                </Typography>
            ) : (
                <>
                    <Grid container spacing={5} sx={{ justifyContent: "center" }}>
                        {games.map((game) => (
                            <Grid key={game._id} size={{ xs: 12, md: 4 }}>
                                                                                           <Card sx={{ backgroundColor: '#ccf7ff', padding: '20px', borderRadius: '20px' }}>
                                    <CardHeader
                                        title={game.title}
                                        sx={{ backgroundColor: '#1a1a2e', color: 'white', borderRadius: '12px', textAlign: 'center' }}
                                    />
                                    <CardContent>
                                        <Typography align="center" variant="subtitle2">
                                            {game.platform} - Up to {game.maxPlayers} players
                                        </Typography>
                                        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
                                            <Chip label={game.genre} color="primary" />
                                        </Box>
                                    </CardContent>
                                    <CardActions sx={{ justifyContent: 'center' }}>
                                        <Button
                                            variant="contained"
                                            size="small"
                                            color="error"
                                            onClick={() => removeFromTonight(game)}
                                        >
                                            Remove
                                        </Button>
                                    </CardActions>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>

                    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                        <Button variant="outlined" color="error" onClick={() => clearTonight()}>
                            Clear Tonight's List
                        </Button>
                    </Box>
                </>
            )}
        </Container>
    );
};

export default TonightPage;