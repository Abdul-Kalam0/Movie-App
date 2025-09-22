import MovieByTitle from "../components/MovieByTitle";
import Movies from "../components/Movies";
import AddMovieForm from "../components/AddMovieForm";

function App() {
  return (
    <>
      <AddMovieForm />
      <Movies />
      <MovieByTitle title={"Akira"} />
    </>
  );
}

export default App;
