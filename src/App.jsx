import MyButton from "./components/Button";
import MainCard from "./components/MainCard";
import "/src/App.css";

function App() {
  return (
    <main>
      <nav className="navBar">
        <img src="#" alt="mediaAppLogo" />
        <ul>
          <li>Home</li>
          <li>Movies</li>
          <li>TV Shows</li>
          <li>My List</li>
        </ul>

        <input
          type="search"
          name="q"
          placeholder="Search movies or shows..."
          aria-label="Search site content"
          required
        />
        <button type="submit">Search</button>
        <i class="fa fa-bookmark-o"></i>
      </nav>
      <h1>MediaApp</h1>
      <MainCard />
      <p>Discover movies you'll want to watch next.</p>
      <MyButton />
    </main>
  );
}

export default App;
