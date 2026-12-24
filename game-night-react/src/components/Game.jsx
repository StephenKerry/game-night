import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import { Link } from 'react-router';
import { useContext } from 'react';
import { TonightContext } from '../contexts/tonightContext';

const Game = (props) => {
    const { tonight, addToTonight } = useContext(TonightContext);
    const onTonight = tonight.includes(props.game._id);

    return (
        <Grid
            key={props.id}
            size={{ xs: 12, md: 4 }}
        >
                       <Card
                sx={{
                    backgroundColor: props.played ? 'lightgrey' : '#e1d9ff',
                    padding: '20px',
                    borderRadius: '20px'
                }}
            >
                <CardHeader
                    title={props.title}
                    sx={{
                        backgroundColor: '#1a1a2e',
                        color: 'white',
                        borderRadius: '12px',
                        padding: '20px',
                        textAlign: 'center'
                    }}
                />

                <CardContent>
                    <Box
                        sx={{
                            display: 'flex',
                            justifyContent: 'center',
                            padding: '10px'
                        }}
                    >
                        <Typography
                            component="p"
                            variant="subtitle2"
                            color="text.primary"
                        >
                            Released: {new Date(props.releaseDate).toLocaleDateString()}
                        </Typography>
                    </Box>

                    <Box
                        sx={{
                            display: 'flex',
                            justifyContent: 'center',
                            padding: '10px'
                        }}
                    >
                        <Typography
                            component="p"
                            variant="subtitle2"
                            color="text.primary"
                        >
                            {props.platform} - Up to {props.maxPlayers} players
                        </Typography>
                    </Box>

                    <Box
                        sx={{
                            display: 'flex',
                            justifyContent: 'center',
                            padding: '10px',
                            mb: '20px'
                        }}
                    >
                        <Chip
                            label={props.genre}
                            color="primary"
                        />
                    </Box>

                    <Typography
                        component="p"
                        variant="subtitle1"
                        align="center"
                        sx={{ fontStyle: 'italic' }}
                    >
                        {props.description}
                    </Typography>
                </CardContent>

                <CardActions
                    sx={{
                        justifyContent: 'center',
                        padding: '20px',
                        flexWrap: 'wrap',
                        rowGap: 1
                    }}
                >
                    <Button
                        variant="contained"
                        size="small"
                        color="success"
                        onClick={props.markPlayed}
                    >
                        Played
                    </Button>

                    <Button
                        variant="outlined"
                        size="small"
                        component={Link}
                        to={`/games/${props.game._id}`}
                    >
                        More Info
                    </Button>

                    <Button
                        variant="contained"
                        size="small"
                        color="secondary"
                        disabled={onTonight}
                        onClick={() => addToTonight(props.game)}
                    >
                        {onTonight ? "On Tonight" : "Add to Tonight"}
                    </Button>

                    <Button
                        variant="contained"
                        size="small"
                        component={Link}
                        to={`/games/${props.game._id}/edit`}
                        state={{ game: props.game }}
                    >
                        Edit
                    </Button>

                    <Button
                        variant="contained"
                        size="small"
                        color="error"
                        onClick={props.deleteGame}
                    >
                        Delete
                    </Button>
                </CardActions>
            </Card>
        </Grid>

    )

}

export default Game;