import { Grid } from "@mui/material"
import { CardUser } from "./CardUser"
//import { data } from "../Data/data"
//import { useState } from "react"

export const Directory = ({users}) => {
    return (
        <Grid container spacing={3}>
            {users.map((user, index) => (
                    <Grid sx={12} sm={6} md={4} lg={3}key={index}>
                        <CardUser user={user} />
                    </Grid>
                ))}
        </Grid>
    )
}