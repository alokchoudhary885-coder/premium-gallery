import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const App = () => {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [liked, setLiked] = useState([]);
  const [toast, setToast] = useState("");

  const fetchImages = async () => {
    const res = await axios.get(
      `https://picsum.photos/v2/list?page=${page}&limit=25`
    );
    setData(res.data);
  };

  useEffect(() => {
    fetchImages();
  }, [page]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("liked")) || [];
    setLiked(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("liked", JSON.stringify(liked));
  }, [liked]);

  const toggleLike = (i) => {
    let updated;
    if (liked.includes(i)) {
      updated = liked.filter((x) => x !== i);
      setToast("Removed 💔");
    } else {
      updated = [...liked, i];
      setToast("Added ❤️");
    }
    setLiked(updated);

    setTimeout(() => setToast(""), 2000);
  };

  const filtered = data.filter((img) =>
    img.author.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <h1 className="title">✨ Premium Gallery</h1>

      <input
        className="search"
        placeholder="Search author..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filtered.length === 0 && (
        <p className="no-result">No results found 😢</p>
      )}

      <div className="gallery">
        {filtered.map((img, i) => (
          <div key={i} className="card">
            <img
              src={img.download_url}
              alt=""
              onClick={() => setSelected(i)}
            />

            <div className="overlay">
              <p>{img.author}</p>
            </div>

            <div className="actions">
              <span onClick={() => toggleLike(i)}>
                {liked.includes(i) ? "❤️" : "🤍"}
              </span>

              <a href={img.download_url} target="_blank">
                ⬇
              </a>
            </div>
          </div>
        ))}
      </div>

      <div className="pagination">
        <button onClick={() => page > 1 && setPage(page - 1)}>
          ⬅ Prev
        </button>

        <span>Page {page}</span>

        <button onClick={() => setPage(page + 1)}>
          Next ➡
        </button>
      </div>

      {selected !== null && (
        <div className="modal">
          <button className="close" onClick={() => setSelected(null)}>
            ✖
          </button>

          <img src={filtered[selected].download_url} />

          <div className="modal-info">
            <h3>{filtered[selected].author}</h3>
            <p>ID: {filtered[selected].id}</p>
          </div>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
};

export default App;