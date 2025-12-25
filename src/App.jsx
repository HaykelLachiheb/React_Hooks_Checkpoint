import './App.css';
import Navbar from './Components/Navbar';
import MoviesList from './Components/MoviesList';
import { useState } from 'react';
import PopUp from './Components/PopUp';

const handleAddMovie = newMovie => {
  setMovies(prev => [...prev, newMovie]);
};

function App() {
  const [searchTitle, setSearchTitle] = useState('');
  const [searchRate, setSearchRate] = useState('');
  const [PopUpShow,setPopUpShow] = useState(false);

  return (
    <>
      <Navbar
        searchTitle={searchTitle}
        setSearchTitle={setSearchTitle}
        searchRate={searchRate}
        setSearchRate={setSearchRate}
        setPopUpShow={setPopUpShow}
      />
      <MoviesList searchTitle={searchTitle} searchRate={searchRate} PopUpShow={PopUpShow} setPopUpShow={setPopUpShow} />
      <PopUp PopUpShow={PopUpShow} setPopUpShow={setPopUpShow} />
    </>
  );
}

export default App;
