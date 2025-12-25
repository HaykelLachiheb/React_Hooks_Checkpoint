function Navbar({ searchTitle, setSearchTitle, searchRate, setSearchRate,setPopUpShow }) {

  function handleSetPopUp(){
    setPopUpShow(true)
  }




  return (
    <div className="NavbarContainer">
      <h2 className="NavbarLogo">Movies App</h2>

      {/* Search by Title */}
      <input
        className="InputForm"
        type="text"
        placeholder="Search by title"
        value={searchTitle}
        onChange={(e) => setSearchTitle(e.target.value)}
      />

      {/* Search by Rate */}
      <input
        className="InputForm2"
        type="number"
        placeholder="Search by rate"
        value={searchRate}
        onChange={(e) =>
          setSearchRate(e.target.value ? Number(e.target.value) : '')
        }
      />

      <button className="BtnAddMovie" onClick={handleSetPopUp}>Add New Movie</button>




    </div>
  );
}

export default Navbar;
