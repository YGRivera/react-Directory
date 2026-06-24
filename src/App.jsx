import { useState } from 'react';

import {Directory} from './Components/Directory'
import { Layout } from './Components/Layout.jsx'
import { Filtros } from './Components/Filtros.jsx'
import {data} from "./Data/data.js"
//import { CardUser } from "./Components/CardUser"

export default function App(){
  const [users, setUsers] = useState(data)
  const [filters, setFilters] = useState({
    "gender": "",
    "city": "",
    "country": "",
    "age": ""
  })
  const updateFilter =(name, value)=>{
    setFilters(prev => ({
      ...prev,[name]: value
    }))
  }
  const userFiltrados = users.filter((user) => {

    // 🔥 GENDER
    if (
        filters.gender &&
        user.gender !== filters.gender
    ) {
        return false
    }

    // 🔥 CITY
    if (
        filters.city &&
        user.location.city !== filters.city
    ) {
        return false
    }

    // 🔥 COUNTRY
    if (
        filters.country &&
        user.location.country !== filters.country
    ) {
        return false
    }

    // 🔥 AGE
if (
    filters.age !== "" &&
    user.dob.age < Number(filters.age)
) {
    return false
}

    return true
})
  return (
      <Layout>
        <Filtros users={users} updateFilter={updateFilter} />
        <Directory users={userFiltrados}/>
      </Layout>
  )
}

