import {Box, AppBar, Toolbar, IconButton, Typography, Button, Paper} from '@mui/material'
import { useState } from 'react'
export const Layout = ({children}) => {
    const drawerWidth = 150

    return (
        <Box sx={{ display: 'flex' }}>
            {/*AppBar*/}
            <AppBar position="fixed">
                <Toolbar>
                    <Typography sx={{flexGrow: 1}}>
                        Directorio de clientes
                    </Typography>
                </Toolbar>
                </AppBar>

                {/* Sidebar*/}
                <Box sx={{
                    width: drawerWidth,
                    height: "100vh",
                    position: "fixed",
                    top: 64,
                    left: 0,
                    bgcolor:"#fff",
                    borderRight: "1px solid #ddd",
                    p: 2
                }}>
                    <Typography fontWeight="bold">Usuarios</Typography>
                    <Typography mt={2}> Estadísticas</Typography>
                    <Typography mt={1}> Favoritos</Typography>
                    </Box>
                    {/* Contenido principal */}
                    <Box sx={{
                        ml: `${drawerWidth}px`,
                        mt: 8,
                        p: 2,
                        width: "100%"
                    }}>
                        {children}
                    </Box>
                    {/* Footer*/}
                    <Box 
                    component="footer"
                    sx={{
                        position: "fixed",
                        bottom: 0,
                        left: `${drawerWidth}px`,
                        right: 0,
                    }}>
                        <Paper>
                            <Typography>Footer</Typography>
                        </Paper>
                    </Box>
        </Box>
    )
}
