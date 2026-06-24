import { FormControl, Select, Box, InputLabel, MenuItem, TextField } from "@mui/material";
import { useState } from "react"
export const Filtros = ({ users, updateFilter }) => {

  const genders = [...new Set(users.map((u) => u.gender))];
  const cities = [...new Set(users.map((u) => u.location.city))];
  const countries = [...new Set(users.map((u) => u.location.country))];

  const changeGender = (gender) => {
    updateFilter("gender", gender);
  };

  const changeCity = (city) => {
    updateFilter("city", city);
  };

  const changeCountry = (country) => {
    updateFilter("country", country);
  };

  const changeAge = (age) => {
  updateFilter("age", age);
  };
 
  return (
    <Box>

      {/* ✅ GENDER */}
      <FormControl sx={{ m: 1, minWidth: 120 }}>
        <InputLabel id="gender-label">Gender</InputLabel>

        <Select
          labelId="gender-label"
          id="gender"
          label="Gender"
          defaultValue=""
          onChange={(e) => changeGender(e.target.value)}
        >
          <MenuItem value="">Todos</MenuItem>

          {genders.map((gen, index) => (
            <MenuItem value={gen} key={index}>
              {gen}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* 🔥 CIUDAD */}
      <FormControl sx={{ m: 1, minWidth: 120 }}>
        <InputLabel id="city-label">Ciudad</InputLabel>

        <Select
          labelId="city-label"
          id="city"
          label="Ciudad"
          defaultValue=""
          onChange={(e) => changeCity(e.target.value)}
        >
          <MenuItem value="">Todas</MenuItem>

          {cities.map((c, index) => (
            <MenuItem value={c} key={index}>
              {c}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* 🔥 PAÍS */}
      <FormControl sx={{ m: 1, minWidth: 120 }}>
        <InputLabel id="country-label">País</InputLabel>

        <Select
          labelId="country-label"
          id="country"
          label="País"
          defaultValue=""
          onChange={(e) => changeCountry(e.target.value)}
        >
          <MenuItem value="">Todos</MenuItem>

          {countries.map((c, index) => (
            <MenuItem value={c} key={index}>
              {c}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      {/*solo agregado-edad*/}
<TextField
        sx={{ m: 1, minWidth: 120 }}
        label="Edad"
        type="number"
        onChange={(e) => changeAge(e.target.value)}
      />
    

    </Box>
  );
};