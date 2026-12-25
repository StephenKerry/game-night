import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Avatar from '@mui/material/Avatar';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import VideogameAssetIcon from '@mui/icons-material/VideogameAsset';
import GroupsIcon from '@mui/icons-material/Groups';
import SportsEsportsIcon from '@mui/icons-material/SportsEsports';
import { Link } from 'react-router';
import { useContext } from 'react';
import { TonightContext } from '../contexts/tonightContext';
import GenreIcon from './genreIcon';

// adiing in a Card colour for each platform
const platformColours = {
    PC: '#e1d9ff',
    Switch: '#ff8a80',
    Xbox: '#69f0ae',
    PlayStation: '#82b1ff'
};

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
                    backgroundColor: props.played ? 'lightgrey' : platformColours[props.platform],
                    padding: '20px',
                    borderRadius: '20px'
                }}
            >
                <CardHeader
                    avatar={
                        <Avatar sx={{ backgroundColor: '#9c27b0' }}>
                            <SportsEsportsIcon />
                        </Avatar>
                    }
                    title={props.title}
                    slotProps={{ title: { variant: 'h6' } }}
                    sx={{
                        backgroundColor: '#1a1a2e',
                        color: 'white',
                        borderRadius: '12px',
                        padding: '20px'
                    }}
                />

                <CardContent>
                    <Typography
                        component="p"
                        variant="subtitle2"
                        sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, padding: '5px' }}
                    >
                        <CalendarMonthIcon fontSize="small" />
                        Released: {new Date(props.releaseDate).toLocaleDateString()}
                    </Typography>

                    <Typography
                        component="p"
                        variant="subtitle2"
                        sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, padding: '5px' }}
                    >
                        <VideogameAssetIcon fontSize="small" />
                        {props.platform}
                    </Typography>

                    <Typography
                        component="p"
                        variant="subtitle2"
                        sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, padding: '5px' }}
                    >
                        <GroupsIcon fontSize="small" />
                        Up to {props.maxPlayers} players
                    </Typography>

                    <Box
                        sx={{
                            display: 'flex',
                            justifyContent: 'center',
                            padding: '10px',
                            mb: '10px'
                        }}
                    >
                        <Chip
                            icon={<GenreIcon genre={props.genre} />}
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