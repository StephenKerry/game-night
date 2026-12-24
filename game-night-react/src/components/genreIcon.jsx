import CelebrationIcon from '@mui/icons-material/Celebration';
import GpsFixedIcon from '@mui/icons-material/GpsFixed';
import SportsMotorsportsIcon from '@mui/icons-material/SportsMotorsports';
import SportsSoccerIcon from '@mui/icons-material/SportsSoccer';
import ForestIcon from '@mui/icons-material/Forest';
import ExtensionIcon from '@mui/icons-material/Extension';
import SportsEsportsIcon from '@mui/icons-material/SportsEsports';

// Picks an icon to match each genre
const GenreIcon = (props) => {
    switch (props.genre) {
        case "Party":
            return <CelebrationIcon />;
        case "Shooter":
            return <GpsFixedIcon />;
        case "Racing":
            return <SportsMotorsportsIcon />;
        case "Sports":
            return <SportsSoccerIcon />;
        case "Survival":
            return <ForestIcon />;
        case "Strategy":
            return <ExtensionIcon />;
        default:
            return <SportsEsportsIcon />;
    }
};

export default GenreIcon;