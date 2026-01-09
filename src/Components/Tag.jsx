import { useState } from "react";
import "../App.css";
import axios from "axios";
import { useEffect } from "react";

const API_KEY = import.meta.env.VITE_REACT_APP_GIPHY_API_KEY;
export default function Tag() {
  const [gif, setGif] = useState("");
  const [tag, setTag] = useState("");
  const [loader, setLoader] = useState(true);

  async function fetchData() {
    const url = `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}&tag=${tag}`;
    const { data } = await axios.get(url);
    const imageSource = data.data.images.downsized_large.url;
    setGif(imageSource);
    setLoader(false);
  }

  useEffect(() => {
    fetchData();
  }, []);

  function generateHandler() {
    setLoader(true);
    fetchData();
  }

  return (
    <div className="w-1/2 bg-blue-200 rounded-lg flex mt-6 flex-col items-center">
      <h1 className="text-center text-2xl mt-2 mb-2 bg-blue-500 text-white p-2 w-11/12">
        search a gif
      </h1>
      {loader == true ? (
        <div className="h-100 w-100 flex items-center justify-center">
          <svg viewBox="25 25 50 50">
            <circle r="20" cy="50" cx="50"></circle>
          </svg>
        </div>
      ) : (
        <img className="mb-2 mt-2" src={gif} alt="" width="450" />
      )}
      <input
        className="w-11/12 text-center h-10 bg-white mb-4 mt-4 rounded-lg"
        type="text"
        value={tag}
        onChange={(event) => {
          setTag(event.target.value);
        }}
      />
      <button
        className="mt-2 mb-2 cursor-pointer text-white w-100 bg-green-400 h-10 rounded-sm "
        onClick={generateHandler}
      >
        Search
      </button>
    </div>
  );
}
