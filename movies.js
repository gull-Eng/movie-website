const movies = [
  { id: 1, title: "Inception", year: 2010, date: "2010-07-16", rating: 8.8, genre: "Sci-Fi", emoji: "🌀", colors: ["#ff9ac8", "#8e6bff"],
    short: "A thief who steals secrets from dreams gets one last impossible job.",
    full: "Dom Cobb is a skilled thief who steals ideas by entering people's dreams. He is offered a chance to clear his name if he can plant an idea in someone's mind instead of stealing one, a task that pushes him and his team through layers of dreams within dreams.",
    cast: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Elliot Page", "Tom Hardy"] },

  { id: 2, title: "The Dark Knight", year: 2008, date: "2008-07-18", rating: 9.0, genre: "Action", emoji: "🦇", colors: ["#ff7eb3", "#6a4c93"],
    short: "Batman faces the chaotic Joker in a fight for Gotham's soul.",
    full: "Batman, Lieutenant Gordon and District Attorney Harvey Dent try to dismantle organized crime in Gotham, until a mysterious criminal known as the Joker plunges the city into chaos and tests every hero's limits.",
    cast: ["Christian Bale", "Heath Ledger", "Aaron Eckhart", "Michael Caine"] },

  { id: 3, title: "Interstellar", year: 2014, date: "2014-11-07", rating: 8.7, genre: "Sci-Fi", emoji: "🪐", colors: ["#c9a7ff", "#ff8fb8"],
    short: "Explorers travel through a wormhole to save humanity.",
    full: "As Earth becomes unable to support life, a former pilot joins a team of astronauts who travel through a wormhole in search of a new home for humanity, while his family waits for him back on Earth.",
    cast: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain", "Michael Caine"] },

  { id: 4, title: "The Notebook", year: 2004, date: "2004-06-25", rating: 7.8, genre: "Romance", emoji: "💌", colors: ["#ffb6d5", "#ff6fae"],
    short: "A timeless love story across decades.",
    full: "A poor young man and a wealthy young woman fall in love one summer, but are separated by class and circumstance. Years later, their story is told by an elderly man to a woman in a nursing home.",
    cast: ["Ryan Gosling", "Rachel McAdams", "James Garner", "Gena Rowlands"] },

  { id: 5, title: "Get Out", year: 2017, date: "2017-02-24", rating: 7.7, genre: "Horror", emoji: "👁️", colors: ["#b08cff", "#4a2040"],
    short: "A weekend visit becomes a chilling nightmare.",
    full: "Chris, a young photographer, visits his girlfriend's family estate for the first time. What begins as a polite weekend slowly turns into a disturbing discovery about the family's secrets.",
    cast: ["Daniel Kaluuya", "Allison Williams", "Catherine Keener", "Bradley Whitford"] },

  { id: 6, title: "Superbad", year: 2007, date: "2007-08-17", rating: 7.6, genre: "Comedy", emoji: "🎉", colors: ["#ffd1e8", "#ff8fb8"],
    short: "Two best friends chase one wild night before graduation.",
    full: "Two high school friends about to part ways for college try to score alcohol for a party, hoping to impress their crushes. Their plan goes hilariously off track throughout one unforgettable night.",
    cast: ["Jonah Hill", "Michael Cera", "Christopher Mintz-Plasse", "Emma Stone"] },

  { id: 7, title: "The Shawshank Redemption", year: 1994, date: "1994-09-23", rating: 9.3, genre: "Drama", emoji: "🕊️", colors: ["#e0c3fc", "#8ec5fc"],
    short: "Hope and friendship inside prison walls.",
    full: "Andy Dufresne, a banker sentenced to life in prison, forms a deep friendship with fellow inmate Red. Over the years, he finds small ways to keep hope alive in a place designed to take it away.",
    cast: ["Tim Robbins", "Morgan Freeman", "Bob Gunton", "William Sadler"] },

  { id: 8, title: "Mad Max: Fury Road", year: 2015, date: "2015-05-15", rating: 8.1, genre: "Action", emoji: "🔥", colors: ["#ff9a9e", "#fad0c4"],
    short: "A high-speed desert chase for freedom.",
    full: "In a desert wasteland, Furiosa rebels against a tyrant and escapes with his prized wives. Max, a drifter, is pulled into the chase across the wasteland in a nonstop fight for survival.",
    cast: ["Tom Hardy", "Charlize Theron", "Nicholas Hoult", "Hugh Keays-Byrne"] },

  { id: 9, title: "A Quiet Place", year: 2018, date: "2018-04-06", rating: 7.5, genre: "Horror", emoji: "🤫", colors: ["#a18cd1", "#fbc2eb"],
    short: "Make a sound and you are hunted.",
    full: "A family lives in near silence to hide from creatures that hunt by sound. Every step matters as they try to survive and protect each other in a world where noise means danger.",
    cast: ["Emily Blunt", "John Krasinski", "Millicent Simmonds", "Noah Jupe"] },

  { id: 10, title: "La La Land", year: 2016, date: "2016-12-09", rating: 8.0, genre: "Romance", emoji: "🎹", colors: ["#fbc2eb", "#a6c1ee"],
    short: "Dreamers fall in love in Los Angeles.",
    full: "A jazz pianist and an aspiring actress meet in Los Angeles and fall in love while chasing their dreams. Their relationship is tested as success pulls them in different directions.",
    cast: ["Ryan Gosling", "Emma Stone", "John Legend", "Rosemarie DeWitt"] },

  { id: 11, title: "The Grand Budapest Hotel", year: 2014, date: "2014-03-28", rating: 8.1, genre: "Comedy", emoji: "🏨", colors: ["#ffc3e1", "#ff8fb8"],
    short: "A quirky concierge and his loyal lobby boy.",
    full: "The adventures of Gustave H, a legendary concierge at a famous European hotel, and Zero Moustafa, the lobby boy who becomes his trusted friend, involving a stolen painting and a family fortune.",
    cast: ["Ralph Fiennes", "Tony Revolori", "Saoirse Ronan", "Adrien Brody"] },

  { id: 12, title: "Dune", year: 2021, date: "2021-10-22", rating: 8.0, genre: "Sci-Fi", emoji: "🏜️", colors: ["#ffd6a5", "#ff9ac8"],
    short: "A young heir on a dangerous desert planet.",
    full: "Paul Atreides, a gifted young man, travels with his family to the desert planet Arrakis, the only source of a priceless resource. Betrayal forces him to embrace a destiny far bigger than he imagined.",
    cast: ["Timothée Chalamet", "Zendaya", "Rebecca Ferguson", "Oscar Isaac"] }
];

// Builds a YouTube search link for the trailer
function trailerLink(title) {
  return "https://www.youtube.com/results?search_query=" + encodeURIComponent(title + " official trailer");
}