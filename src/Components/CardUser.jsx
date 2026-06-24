import { useState } from 'react';
import { Grid } from '@mui/material';

import {
    Box, Paper,Typography, Card,
    CardContent, Avatar, CardActionArea, Button,
    Divider, CardActions, CardHeader
} from '@mui/material'

export const CardUser = ({ user }) => {
    const [mostrar, setMostrar] = useState(false)

  return (
    <>
    <Card sx={{ maxWidth: 320,
        bgcolor:"grey.100",
        borderRadius: 3,
        boxShadow: 2,
     }}>
        <CardContent sx={{p: 1.5}}>
            <Box sx={{ display: "flex", gap: 1, alignItems: "flex-start" }}>
                <Avatar sx={{ width: 25, height: 25 }} src={user?.picture?.thumbnail}/>
                <Box>
                <Typography variant="subtitle2" fontWeight="bold">Nombre: {user?.name?.first}</Typography>
                <Typography variant="subtitle2" color="text.secondary">Apellidos: {user?.name?.last}</Typography>
                <Typography variant="subtitle2" color="text.secondary" sx={{ wordBreak: "break-word" }}>Email: {user?.email}</Typography>
                <Typography variant="subtitle2" color="text.secondary">Género: {user?.gender}</Typography>
            </Box>
            </Box>
            {
            mostrar && (
                <>
            <Divider sx={{ my: 0.5 }}/>
            
            <Paper elevation={2} sx={{
                p: 0.5,
                borderRadius: 3,
                bgcolor:"grey.50"
            
            }}>
                <Typography variant="subtitle2" >Ciudad: {user?.location?.city}</Typography>
                <Typography variant="subtitle2" >Estado: {user?.location?.state}</Typography>
                <Typography variant="subtitle2" >País: {user?.location?.country}</Typography>
                <Typography variant="subtitle2" >CP: {user?.location?.postcode}</Typography>
                <Typography variant="subtitle2" >Teléfono: {user?.phone}</Typography>
            </Paper></>
            )
            }
        </CardContent>
        <CardActions sx={{p:1}}>
            <Button variant="contained"
             size="small"
            onClick={() => setMostrar(!mostrar)}>
                {mostrar ? 'Ocultar' : 'Detalles'}
            </Button>
        </CardActions>
    </Card>
    </>
  );
};