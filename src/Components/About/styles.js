import { makeStyles } from 'tss-react/mui';

import { DARKBLUE, LIGHTGRAY, SEMIGRAY } from '../../constants/constants.js';

export default makeStyles()((theme) => ({
        content: {
            flexGrow: 1,
            minWidth: 0,
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: SEMIGRAY
        },

        toolbarHeight: theme.mixins.toolbar,

        // box containing everything
        container: { 
            display: 'flex',
            alignItems: 'center',
            flexGrow: 1,
            backgroundColor: SEMIGRAY,
            [theme.breakpoints.down('lg')]: {  // making content start at top instead of middle
                alignItems: 'start',
                marginTop: theme.spacing(3),
            },
            // to prevent part of the text box from going into navbar when the screen is too short
            "@media only screen and (max-height: 550px)": {
                alignItems: 'start',
            },
        },

        // box containing profile pic and text
        aboutBox: { 
            width: '100%',
            // height: '50%',
            // overflow: 'overlay',
            display: 'flex',
            // alignItems: 'stretch',
            flexFlow: 'nowrap',
            [theme.breakpoints.down('lg')]: { // let the text box wrap down if the screen is small
                flexFlow: 'wrap',
            },
        },

        // box with about profile pic
        profileBox: { 
            backgroundColor: LIGHTGRAY,
            flexShrink: 0,
            [theme.breakpoints.down('lg')]: { // make the profile pic box span the screen and let it shrink to fit smaller screen 
                flexShrink: 1, 
                width: '100%', 
                display: 'flex',
                justifyContent: 'center',
            }
        },

        // actual profile pic
        profileImage: { 
            display: 'block',
            width: 375,
            maxWidth: '100%',
            height: 'auto',
            alignSelf: 'flex-start',
        },

        // box with about text
        textBox: { 
            backgroundColor: LIGHTGRAY,
            height: 'auto',
            flexGrow: 1,
            flexShrink: 1,
            position: 'relative',
            // padding: '1.5rem 2.25rem', 
            [theme.breakpoints.down('lg')]: { // make the text box span the entire screen and reduce padding if screen is small
                width: '100%',
                // padding: '0.5rem, 0.75rem'
            },
            display: 'flex',
            flexDirection: 'column',
        },

        // container with the introduction, text, button
        initialBox: { 
            margin: '1.5rem 2.25rem 1.5rem 2.25rem',
            backgroundColor: LIGHTGRAY,
            // marginBottom: '0', 
            [theme.breakpoints.down('lg')]: { // make the text box span the entire screen and reduce padding if screen is small
                margin: '0.5rem 0.75rem'
            },
        },

        // introduction text
        introduction: { 
            color: DARKBLUE,
            fontSize: '1.8rem',
        },

        // detaiiled text
        text: { 
            marginTop: '1.5rem',
            fontSize: '1rem',
        },

        button: { 
            backgroundColor: DARKBLUE,
            color: LIGHTGRAY,
            marginTop: '2rem',
            '&:hover, &.Mui-focusVisible': {
                backgroundColor: '#002670'
            }
        },

        linkIcon: {
            display: 'flex',
            padding: 12,
            color: theme.palette.action.active,
        },

        // container for link bar (necessary to fix resizing error for small screens)
        linkBarContainer: { 
            marginTop: 'auto',
            width: '100%',
            backgroundColor: LIGHTGRAY
        },

        // container containing the links
        linkBar: { 
            display: 'flex',
            flexFlow: 'wrap',
            backgroundColor: LIGHTGRAY,
            padding: '1.5rem 2.25rem', 
            [theme.breakpoints.down('lg')]: { // make the text box span the entire screen and reduce padding if screen is small
                padding: '0.5rem 0.75rem'
            },
            '& > *': { 
                marginLeft: '0.5rem',
                marginRight: '0.5rem'
            },
        },

        // containers containing the link text and icon
        link: { 
            textDecoration: 'none',
            color: 'inherit',
            display: 'flex',
            alignItems: 'center',
            '&:hover, &:focus-visible': {
                textDecoration: 'underline'
            }
        },

    })
)
