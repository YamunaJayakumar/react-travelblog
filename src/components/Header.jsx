import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import { MdFacebook } from "react-icons/md";
import { RiTwitterXLine } from "react-icons/ri";
import { FaInstagram } from "react-icons/fa6";
import { FaYoutube } from "react-icons/fa";
import Stack from '@mui/material/Stack';
import { Link } from 'react-router-dom';

function Header() {
    return (
        <Box sx={{ flexGrow: 1 }}>
            <AppBar position="fixed" sx={{ backgroundColor: '#b49a74ff', boxShadow: 'none' }}>
                <Toolbar>
                    <IconButton
                        size="large"
                        edge="start"
                        color="inherit"
                        aria-label="menu"
                        sx={{ mr: 3 }}
                    >

                    </IconButton>
                    <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 400,letterSpacing: "2px" }}>
                        <Link to="/" className="text-decoration-none text-light fs-1">
                            .BLOG
                        </Link>
                    </Typography>
                    <Stack direction="row" spacing={1}>
                        <IconButton color="inherit">
                            <RiTwitterXLine size={28} />
                        </IconButton>
                        <IconButton color="inherit">
                            <MdFacebook size={28} />
                        </IconButton>
                        <IconButton color="inherit">
                            <FaInstagram size={28} />
                        </IconButton>
                        <IconButton color="inherit">
                            <FaYoutube size={28} />
                        </IconButton>
                    </Stack>


                </Toolbar>
            </AppBar>
        </Box>
    )
}

export default Header