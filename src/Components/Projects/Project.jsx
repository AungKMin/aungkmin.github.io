import React, {useId, useState} from 'react';
import {Card, CardMedia, CardContent, CardActions, Typography, IconButton, List, ListItem, ListItemIcon, ListItemText, Chip} from '@mui/material';
import {makeStyles} from 'tss-react/mui';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkIcon from '@mui/icons-material/Link';
import devpost from '../../images/devpost.png';

import { LIGHTGRAY, DARKBLUE } from "../../constants/constants";

const projectLinkTypes = {
    GitHub: { label: 'GitHub repository', icon: <GitHubIcon/> },
    Devpost: { label: 'Devpost page', icon: <img src={devpost} alt="" width={28} height={28}/> },
    Link: { label: 'Demo', icon: <LinkIcon/> },
};

const useStyles = makeStyles()((theme) => ({ 

    chip: { 
        backgroundColor: `${DARKBLUE}!important`,
        color: `${LIGHTGRAY}!important`
    },

    // the container holding the project
    projectBox: { 
        margin: theme.spacing(1),
    },

    // button to expand the expanded content
    expandButton: {
        marginLeft: 'auto',
        '&[aria-expanded="true"]': {
            color: DARKBLUE,
        },
    },
    
    media: { 
        aspectRatio: '16 / 9',
        objectFit: 'cover',
    },
    
    projectTitle: { 
        color: DARKBLUE,
    },
    
    cardContent: { 
        backgroundColor: LIGHTGRAY  
    },
    
    cardActions: { 
        backgroundColor: LIGHTGRAY  
    },
    
    // container for the chips
    chipContainer: { 
        marginBottom: theme.spacing(0.7),
        '& > *': {
            marginLeft: 0,
            marginRight: theme.spacing(0.5),
            marginBottom: theme.spacing(0.5)
        },
    },
    
    dot: { 
        height: '0.5rem',
        width: '0.5rem',
        backgroundColor: DARKBLUE,
        borderRadius: '50%',
        display: 'inline-block',
        marginRight: '0.5rem',
    }, 
    
    // ListItemIcon that holds the dot in the list 
    dotIcon: { 
        minWidth: 25
    },
    
    // list inside expanded content
    list: { 
        paddingTop: 0,
    },
    
    // list items in expanded content
    listItem: { 
        padding: theme.spacing(0.5)
    },
    
    listText: { 
        fontSize: '0.9rem',
    },

    })
)


export default (props) => { 

    const { classes } = useStyles();

    const [isExpanded, setIsExpanded] = useState(false);
    const detailsId = useId();

    return (
        <Card className={classes.projectBox}>
            <CardMedia 
                component="img"
                className={classes.media}
                image={props.img}
                alt=""
                loading="lazy"
                decoding="async"
            />
            <CardContent className={classes.cardContent}>
                <div className={classes.chipContainer}>
                    {
                        props.technologies.map((item) => ( 
                            <Chip key={item} size="small" label={item} className={classes.chip}/>
                        ))
                    }
                </div>
                <Typography gutterBottom variant="h5" component="h2" className={classes.projectTitle}>
                    {props.title}
                </Typography> 
                <Typography variant="body2" color="textPrimary" component="p">
                    {props.description}
                </Typography>
            </CardContent>
            <CardActions className={classes.cardActions} disableSpacing>
                {Object.entries(props.links).map(([key, href]) => {
                    const {label, icon} = projectLinkTypes[key];
                    return (
                        <IconButton key={key} component="a" href={href} target="_blank" rel="noopener noreferrer" aria-label={`${props.title}: ${label}`}>
                            {icon}
                        </IconButton>
                    );
                })}
                <IconButton
                    aria-label={`More information about ${props.title}`}
                    aria-controls={detailsId}
                    aria-expanded={isExpanded}
                    className={classes.expandButton}
                    onClick={() => setIsExpanded(expanded => !expanded)}
                >
                    <MoreVertIcon/>
                </IconButton>
            </CardActions>
            <CardContent id={detailsId} className={classes.cardContent} hidden={!isExpanded}>
                <List className={classes.list}>
                    {
                        props.points.map((item) => ( 
                            <ListItem key={item} className={classes.listItem}>
                                <ListItemIcon className={classes.dotIcon}><span className={classes.dot}></span></ListItemIcon>
                                <ListItemText primary={<Typography className={classes.listText}>{item}</Typography>}/>
                            </ListItem>
                        ))
                    }
                </List>
            </CardContent>

        </Card>
    )
}
