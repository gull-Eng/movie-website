const API = "https://api.themoviedb.org/3";
const IMG = "https://image.tmdb.org/t/p/w500";
const box = document.getElementById("details");
const id = new URLSearchParams(window.location.search).get("id");

async function loadDetails() {
  try {
    const url = `${API}/movie/${id}?api_key=${API_KEY}&append_to_response=credits,videos`;
    const res = await fetch(url);
    if (!res.ok) throw new Error();
    const m = await res.json();

    document.title = m.title + " | CineBloom";

    const date = m.release_date
      ? new Date(m.release_date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })
      : "Unknown";
    const rating = m.vote_average ? m.vote_average.toFixed(1) : "NR";
    const genres = m.genres.map(g => `<span class="badge-inline">${g.name}</span>`).join("");
    const cast = m.credits.cast.slice(0, 8).map(c => `<li>${c.name}</li>`).join("") || "<li>Not available</li>";

    // Best video: official Trailer > Trailer > Teaser > any YouTube video
    const yt = m.videos.results.filter(v => v.site === "YouTube");
    const video =
      yt.find(v => v.type === "Trailer" && v.official) ||
      yt.find(v => v.type === "Trailer") ||
      yt.find(v => v.type === "Teaser") ||
      yt[0];

    const trailerUrl = video
      ? "https://www.youtube.com/watch?v=" + video.key
      : "https://www.youtube.com/results?search_query=" + encodeURIComponent(m.title + " official trailer");

    const poster = m.poster_path
      ? `<img src="${IMG + m.poster_path}" alt="${m.title}" />`
      : `<span class="emoji big">🎬</span>`;

    box.innerHTML = `
      <div class="details">
        <div class="details-poster" style="background: linear-gradient(160deg, #ffb6d5, #c9a7ff)">${poster}</div>
        <div class="details-info">
          <h1>${m.title}</h1>
          <p class="meta"><span class="badge-inline"><i class="fa-solid fa-star"></i> ${rating}/10</span>${genres}</p>
          <p><strong>Release Date:</strong> ${date}</p>
          <p><strong>Runtime:</strong> ${m.runtime ? m.runtime + " min" : "N/A"}</p>
          <h3>Description</h3>
          <p>${m.overview || "No description available."}</p>
          <h3>Cast</h3>
          <ul class="cast">${cast}</ul>
          <a class="btn" href="${trailerUrl}" target="_blank" rel="noopener">
            <i class="fa-brands fa-youtube"></i> ${video ? "Watch Trailer" : "Search Trailer on YouTube"}
          </a>
        </div>
      </div>`;
  } catch (e) {
    box.innerHTML = `<p class="no-result" style="display:block">Movie not found 🥺 <a href="index.html">Go back</a></p>`;
  }
}

loadDetails();