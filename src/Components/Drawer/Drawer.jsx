import React, {useState} from 'react';
import {Link, NavLink, useLocation} from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import CssBaseline from '@mui/material/CssBaseline';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import {useTheme} from '@mui/material/styles';
import {makeStyles} from 'tss-react/mui';
// icons
import MailIcon from '@mui/icons-material/MailRounded';
import MenuIcon from '@mui/icons-material/Menu';
import DescriptionIcon from '@mui/icons-material/Description';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import SettingsIcon from '@mui/icons-material/Settings';
import DevpostIcon from '../../images/devpost.png'

import { DRAWERWIDTH, DARKBLUE, LIGHTGRAY } from '../../constants/constants';
import { introText } from '../../data';

const profileIcons = {
  LinkedIn: <LinkedInIcon/>,
  Resume: <DescriptionIcon/>,
  GitHub: <GitHubIcon/>,
  Devpost: <img src={DevpostIcon} alt="" width={25} height={25}/>,
  Email: <MailIcon/>,
};

const useStyles = makeStyles()((theme) => ({ 
  drawer: { 
      [theme.breakpoints.up('sm')]: { 
          width: DRAWERWIDTH,
          flexShrink: 0,
      },
  },
  
  appBar: { 
      [theme.breakpoints.up('sm')]: { 
          width: `calc(100% - ${DRAWERWIDTH}px)`,
          marginLeft: DRAWERWIDTH,
      },
      backgroundColor: DARKBLUE,
      color: LIGHTGRAY,
  },

  menuButton: { 
      marginRight: theme.spacing(2),
      [theme.breakpoints.up('sm')]: { 
          display: 'none'
      },
  }, 

  pageIcon: {
      marginRight: theme.spacing(1),
  },

  drawerPaper: { 
      width: DRAWERWIDTH,
      backgroundColor: LIGHTGRAY,
  },

  drawerNameBox: { 
      padding: theme.spacing(2),
      paddingLeft: theme.spacing(3),
      fontSize: '1rem'
  },

  drawerFirstName: { 
      color: DARKBLUE,
      fontSize: '1.8rem',
  },
  
  drawerLastName: { 
      color: DARKBLUE, 
      fontWeight: 'bold',
      fontSize: '1.8rem',
  },

  icon: {
      minWidth: 40,
  },

  item: { 
      paddingLeft: 35,
      '&[aria-current="page"]': {
          fontWeight: 'bold',
          color: DARKBLUE,
          backgroundColor: 'rgba(0, 51, 153, 0.08)',
      },
      '& .MuiListItemText-primary': {
          fontWeight: 'inherit',
      },
  },

  drawerContentBox: { 
      overflow: 'hidden'
  },

  link: { 
      display: 'block',
      textDecoration: 'none',
      color: 'inherit',
  },

  content: {
      flexGrow: 1,
      padding: theme.spacing(3),
  },
}));


export default () => {

  const { classes } = useStyles();

  const theme = useTheme();
  const location = useLocation();

  // Replaces the removed <Hidden implementation="js"> component: the drawers are
  // mounted conditionally at the same 600px boundary as before.
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isDesktop = useMediaQuery(theme.breakpoints.up('sm'));

  const [mobileOpen, setMobileOpen] = useState(false); // drawer open or closed for mobile

  const closeDrawer = () => setMobileOpen(false);
  const isProjects = location.pathname === '/projects';

  // the components to be contained in drawer
  const drawerContents = (
    <nav className={classes.drawerContentBox} aria-label="navigation" id="site-navigation">
      <Link to="/about" onClick={closeDrawer} className={classes.link}>
        <div className={classes.drawerNameBox}>
          <Typography variant="h5" component="div" className={classes.drawerFirstName}>Aung Khant</Typography>
          <Typography variant="h5" component="div" className={classes.drawerLastName}>Min</Typography>
          <Typography>Software Developer</Typography>
        </div>
      </Link>
      <List>
          <ListItem disablePadding>
            <ListItemButton component={NavLink} to="/about" onClick={closeDrawer} className={classes.item}>
              <ListItemIcon className={classes.icon}><AccountCircleIcon/></ListItemIcon>
              <ListItemText primary={"About"}/>
            </ListItemButton>
          </ListItem>
          <ListItem disablePadding>
            <ListItemButton component={NavLink} to="/projects" onClick={closeDrawer} className={classes.item}>
              <ListItemIcon className={classes.icon}><SettingsIcon/></ListItemIcon>
              <ListItemText primary={"Projects"}/>
            </ListItemButton>
          </ListItem>
      </List>
      <Divider/>
      <List>
        {Object.entries(introText.links).map(([label, href]) => (
          <ListItem key={label} disablePadding>
            <ListItemButton component="a" href={href} target={label === 'Email' ? undefined : '_blank'} rel="noopener noreferrer" className={classes.item}>
              <ListItemIcon className={classes.icon}>{profileIcons[label]}</ListItemIcon>
              <ListItemText primary={label}/>
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </nav>
  );

  return (
    <div>
      <CssBaseline />

      {/*Navbar*/}
      <AppBar position="fixed" className={classes.appBar} elevation={2}>
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls={isMobile ? 'site-navigation' : undefined}
            edge="start"
            onClick={() => setMobileOpen(true)}
            className={classes.menuButton}
          >
            <MenuIcon/>
          </IconButton>
          {isProjects ? <SettingsIcon className={classes.pageIcon}/> : <AccountCircleIcon className={classes.pageIcon}/>}
          <Typography variant="h6" component={isProjects ? 'h1' : 'div'} noWrap>
            {isProjects ? 'Projects' : 'About'}
          </Typography>
        </Toolbar>
      </AppBar>

      {/*Navigation Drawer*/}
      <div className={classes.drawer}>

        {/*Temporary Drawer for mobile*/}
        {isMobile && (
          <Drawer
            variant="temporary"
            anchor="left"
            open={mobileOpen}
            onClose={closeDrawer}
            classes={{
              paper: classes.drawerPaper,
            }}
            ModalProps={{
              keepMounted: true,
            }}
            elevation={0}
          >  
            {drawerContents}
          </Drawer>
        )}
        
        {/*Permanent Drawer for desktop*/}
        {isDesktop && (
            <Drawer
              variant="permanent"
              classes = {{
                paper: classes.drawerPaper
              }}
              open
            >
              {drawerContents}
            </Drawer>
        )}
      </div>
    </div>
  )



}
