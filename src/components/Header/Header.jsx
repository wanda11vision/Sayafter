import {
    AppBar,
    Toolbar,
    Box,
    Button,
    IconButton,
    Drawer,
    List,
    ListItem,
    ListItemButton,
    ListItemText,
} from '@mui/material';

import MenuIcon from '@mui/icons-material/Menu';
import { useState } from 'react';

function Header() {

    const [open, setOpen] = useState(false);

    const navItems = [
        'Home',
        'How It Works',
        'Why Storytelling?',
        'My Story',
        'Privacy',
        'Pricing',
    ];

    return (
        <AppBar
            position="sticky"
            elevation={0}
            sx={{
                //  border:'2px solid red',
                backgroundColor: '#EEE2D6',
                color: '#2B2B2B',
                borderBottom: '1px solid #70707078',
            }}
        >

            {/* Nav Bar */}

            <Toolbar
                sx={{

                    minHeight: '76px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    // border: '2px solid red'
                }}>

                {/* Logo SayAfter */}
                <Box
                    component='img'
                    src='./sayafterLogo.svg'
                    alt='sayafter'
                    sx={{
                        // border: '2px solid red',
                        width: 110,
                        margin: 1.5,
                        height: 'auto',
                        cursor: 'pointer',
                        transition: 'transform 0.8s ease',

                        '&:hover': {
                            transform: 'scale(1.15)',
                        },
                    }}
                />

                {/* NAV List */}
                <Box
                    sx={{
                        display: { xs: 'none', md: 'flex' },
                        alignItems: 'center',
                        gap: 1,
                        // border: '2px solid red'
                    }}>

                    {navItems.map((item) => (
                        <Button
                            key={item}
                            sx={{

                                color: '#3b302aa4',
                                textTransform: 'none',
                                fontSize: '15px',
                                borderRadius: '35px',
                                px: 2,
                                transition: 'transform 0.8s ease',

                                '&:hover': {
                                    color: '#be6b17',
                                    backgroundColor: 'transparent',
                                },
                            }}
                        >
                            {item}
                        </Button>
                    ))}

                </Box >

                {/* Recording BUTTON */}
                <Box sx={{
                    display: { xs: 'none', md: 'flex' }, alignItems: 'center',// border: '2px solid red'
                }}>
                    <Button
                        variant="contained"
                        sx={{
                            ml: 2,
                            px: 3,
                            py: 1,
                            borderRadius: '22px',
                            textTransform: 'none',
                            fontSize: '13px',
                            fontWeight: 600,
                            backgroundColor: '#514B45',
                            transition: 'transform 0.3s ease',
                            '&:hover': {
                                transform: 'scale(1.05)',
                            },
                        }}
                    >
                        Start Recording Your Family Stories
                    </Button>
                </Box>

                {/*MENU BUTTON */}
                <IconButton
                    onClick={() => setOpen(true)}
                    sx={{
                        display: { xs: 'flex', md: 'none' },
                        color: '#3B302A',
                    }}
                >
                    <MenuIcon />
                </IconButton>
            </Toolbar>

            {/* MOBILE DRAWER */}
            <Drawer
                anchor="right"
                open={open}
                onClose={() => setOpen(false)}
            >
                <Box
                    sx={{
                        width: { xs: '200px', sm: '280px', md: '280px' },
                        height: '100%',
                        backgroundColor: '#e9d2b7',
                    }}
                >
                    <List sx={{ pt: 2 }}>

                        {navItems.map((item) => (
                            <ListItem key={item} disablePadding>

                                <ListItemButton onClick={() => setOpen(false)}>

                                    <ListItemText primary={item} />

                                </ListItemButton>

                            </ListItem>
                        ))}

                        {/* button */}
                        <ListItem>
                            <Button
                                fullWidth
                                variant="contained"
                                onClick={() => setOpen(false)}
                                sx={{
                                    py: 1.2,
                                    borderRadius: '25px',
                                    textTransform: 'none',
                                    fontWeight: 600,
                                    backgroundColor: '#D9825B',
                                    fontSize: { xs: '12px' },

                                    '&:hover': {
                                        backgroundColor: '#C86F48',
                                    },
                                }}
                            >
                                Start Recording Your Family Stories
                            </Button>
                        </ListItem>
                    </List>
                </Box>
            </Drawer>
        </AppBar >
    );
}
export default Header;