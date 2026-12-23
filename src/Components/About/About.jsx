import React from 'react';
import {Link} from 'react-router-dom';
import {Typography, Button} from '@mui/material';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import DescriptionIcon from '@mui/icons-material/Description';
import MailIcon from '@mui/icons-material/Mail';

import devpost from '../../images/devpost.png';
import profile from '../../images/profile.webp';
import {introText} from '../../data';
import useStyles from './styles.js';

const profileIcons = {
    LinkedIn: <LinkedInIcon/>,
    Resume: <DescriptionIcon/>,
    GitHub: <GitHubIcon/>,
    Devpost: <img src={devpost} alt="" width={28} height={28}/>,
    Email: <MailIcon/>,
};

export default () => { 

    const { classes } = useStyles();

    return ( 
        <main className={classes.content}>
            <div className={classes.toolbarHeight}/>
            <div className={classes.container}>
                <div className={classes.aboutBox}>
                    <div className={classes.profileBox}>
                        <img className={classes.profileImage} src={profile} alt="Portrait of Aung Khant Min" width={750} height={1000}/>
                    </div>
                    <div className={classes.textBox}>
                        <div className={classes.initialBox}>
                            <Typography component="h1" className={classes.introduction}>{introText.introduction}</Typography>
                            <Typography component="p" className={classes.text}>{introText.text}</Typography>
                            <Typography component="p" className={classes.text}>{introText.text2}</Typography>
                            <Typography component="p" className={classes.text}>{introText.text3}</Typography>
                            <Button component={Link} to="/projects" className={classes.button}>See my projects!</Button>
                        </div>
                        <div className={classes.linkBarContainer}>
                            <div className={classes.linkBar}>
                                {Object.entries(introText.links).map(([label, href]) => (
                                    <a key={label} href={href} target={label === 'Email' ? undefined : '_blank'} rel="noopener noreferrer" className={classes.link}>
                                        <span aria-hidden="true" className={classes.linkIcon}>{profileIcons[label]}</span>
                                        <Typography component="span">{label}</Typography>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    )
}
