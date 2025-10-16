import React, { useState } from 'react'
import './Home.css'
import Header from '../../components/Header/Header'
import ExploreMenu from '../../components/ExploreMenu/ExploreMenu'
import FoodDisplay from '../../context/FoodDisplay/FoodDisplay'
import AppDownload from '../../components/AppDownload/AppDownload'

const Home = ({ search, setSearch }) => {
  const [category, setCategory] = useState('All')
  return (
    <div>
        <Header/>
        <ExploreMenu category = {category} setCategory = {setCategory}/>
        <FoodDisplay category = {category} search={search}/>
        <AppDownload/>
    </div>
  )
}

export default Home