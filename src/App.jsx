
import './App.css';
import Navbar from './components/navbar/navbar';
import Banner from './components/banner/banner';
import AvailablePlayers from './components/AvailablePlayers/AvailablePlayers';
import PlayerCard from './components/PlayerCard/PlayerCard';
import SelectedPlayers from './components/SelectedPlayers/SelectedPlayers';
import { Suspense, useState } from 'react';


const fetchPlayer=async () =>{
  const res = await fetch("/players.json")
  return res.json()
}
function App() {
  const playersPromise=fetchPlayer()
  const [toggle, setToggle]=useState(true)

  return (
    <>
    <Navbar></Navbar>
    <Banner></Banner>
    <AvailablePlayers setToggle={setToggle}></AvailablePlayers>

    {
      toggle===true?<Suspense fallback={<span className="loading loading-spinner loading-xl"></span>}>
      <PlayerCard playersPromise={playersPromise}></PlayerCard>
    </Suspense>:<SelectedPlayers></SelectedPlayers>
    }
    {/* <Suspense fallback={<span className="loading loading-spinner loading-xl"></span>}>
      <PlayerCard playersPromise={playersPromise}></PlayerCard>
    </Suspense> */}
    </>
  )
}

export default App
