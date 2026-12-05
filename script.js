const API = "https://api.themoviedb.org/3";
const IMG = "https://image.tmdb.org/t/p/w500";
const GENRES = { Action: 28, Comedy: 35, Horror: 27, "Sci-Fi": 878, Drama: 18, Romance: 10749 };

const grid = document.getElementById("movieGrid");
const trendingRow = document.getElementById("trendingRow");
const searchInput = document.getElementById("searchInput");
const noResult = document.getElementById("noResult");
const loadMoreBtn = document.getElementById("loadMore");
const genreButtons = document.querySelectorAll(".genre");

let currentGenre = "All";
let page = 1;
let totalPages = 1;

// Helper: call TMDB
async function api(path, params = {}) {
  const url = new URL(API + path);
  url.searchParams.set("api_key", API_KEY);
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
  const res = await fetch(url);
  if (!res.ok) throw new Error("API error " + res.status);
  return res.json();
}

function cardHTML(m) {
  const year = m.release_date ? m.release_date.slice(0, 4) : "N/A";
  const rating = m.vote_average ? m.vote_average.toFixed(1) : "NR";
  const desc = m.overview || "No description available.";
  const poster = m.poster_path
    ? `<img src="${IMG + m.poster_path}" alt="${m.title}" loading="lazy" />`
    : `<span class="emoji">🎬</span><span class="poster-title">${m.title}</span>`;
  return `
    <a class="movie-card" href="movie.html?id=${m.id}">
      <div class="poster" style="background: linear-gradient(160deg, #ffb6d5, #c9a7ff)">
        ${poster}
        <span class="badge"><i class="fa-solid fa-star"></i> ${rating}</span>
      </div>
      <div class="card-body">
        <h3>${m.title}</h3>
        <p class="meta">${year}</p>
        <p class="desc">${desc}</p>
      </div>
    </a>`;
}

// Trending movies this week (live)
async function loadTrending() {
  try {
    const data = await api("/trending/movie/week");
    trendingRow.innerHTML = data.results.slice(0, 12).map(cardHTML).join("");
  } catch (e) {
    trendingRow.innerHTML = `<p class="no-result" style="display:block">Could not load movies. Check your API key and internet.</p>`;
  }
}

// Main grid: search, genre, or popular
async function loadMovies(reset = true) {
  if (reset) { page = 1; grid.innerHTML = ""; }
  const text = searchInput.value.trim();

  try {
    let data;
    if (text) {
      data = await api("/search/movie", { query: text, page });
    } else if (currentGenre !== "All") {
      data = await api("/discover/movie", { with_genres: GENRES[currentGenre], sort_by: "popularity.desc", page });
    } else {
      data = await api("/movie/popular", { page });
    }

    totalPages = data.total_pages;
    grid.insertAdjacentHTML("beforeend", data.results.map(cardHTML).join(""));
    noResult.style.display = grid.children.length ? "none" : "block";
    loadMoreBtn.style.display = page < totalPages ? "block" : "none";
  } catch (e) {
    noResult.textContent = "Something went wrong 🥺 Check your API key and internet.";
    noResult.style.display = "block";
  }
}

// Search (waits until you stop typing)
let timer;
searchInput.addEventListener("input", () => {
  clearTimeout(timer);
  timer = setTimeout(() => {
    loadMovies(true);
    document.getElementById("genres").scrollIntoView({ behavior: "smooth" });
  }, 500);
});

// Genre buttons
genreButtons.forEach(btn =>
  btn.addEventListener("click", () => {
    genreButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentGenre = btn.dataset.genre;
    searchInput.value = "";
    loadMovies(true);
  })
);

// Load more
loadMoreBtn.addEventListener("click", () => { page++; loadMovies(false); });

// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));

loadTrending();
loadMovies(true);