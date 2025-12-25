import { useState } from "react";

function PopUp({ PopUpShow, setPopUpShow }) {
  const [data, setData] = useState({
    title: "",
    rating: "",
    description: "",
    poster_url: "",
  });

  function SetPopUpClose() {
    setPopUpShow(false);
  }

  function handleChange(e) {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  }

  function UpdateLIstMovis(e) {
    e.preventDefault();

    console.log(data); // هنا تتأكّد اللي الداتا صحيحة

    // هنا تنجّم تبعثها للـ parent أو API
    SetPopUpClose();
  }

  return (
    <div className={PopUpShow ? "PopUp show" : "PopUp hidden"}>
      <span
        onClick={SetPopUpClose}
        style={{ fontSize: "30px", color: "white", cursor: "pointer" }}
      >
        X
      </span>

      <form
        onSubmit={UpdateLIstMovis}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          width: "80%",
          alignItems: "center",
          margin: "100px auto",
        }}
      >
        <input
          style={{ width: "50%", height: "30px", fontSize: "25px" }}
          type="text"
          placeholder="Movie Title"
          name="title"
          value={data.title}
          onChange={handleChange}
        />

        <input
          style={{ width: "50%", height: "30px", fontSize: "25px" }}
          type="text"
          placeholder="Rating"
          name="rating"
          value={data.rating}
          onChange={handleChange}
        />

        <input
          style={{ width: "50%", height: "30px", fontSize: "25px" }}
          type="text"
          placeholder="Description"
          name="description"
          value={data.description}
          onChange={handleChange}
        />

        <input
          style={{ width: "50%", height: "30px", fontSize: "25px" }}
          type="text"
          placeholder="Poster Url"
          name="poster_url"
          value={data.poster_url}
          onChange={handleChange}
        />

        <button
          type="submit"
          style={{
            width: "200px",
            height: "50px",
            borderRadius: "20px",
            fontSize: "25px",
            color: "white",
            backgroundColor: "transparent",
            border: "1px solid white",
            cursor: "pointer",
          }}
        >
          Add Film
        </button>
      </form>
    </div>
  );
}

export default PopUp;
