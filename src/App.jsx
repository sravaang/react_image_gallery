import { useEffect, useState } from "react";
import ImageCard from "./Components/ImageCard";
import ImageSearch from "./Components/ImageSearch";
const key = import.meta.env.VITE_API_KEY;

function App() {
  const [images, setImages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("black");

  useEffect(
    function () {
      fetch(
        `https://pixabay.com/api/?key=${key}&q=${searchTerm}&image_type=photo&pretty=true`,
      )
        .then((res) => res.json())
        .then((data) => {
          setImages(data.hits);
          // console.log(data.hits);
          setIsLoading(false);
        })
        .catch((err) => console.log(err));
    },
    [searchTerm],
  );

  return (
    <div className="container mx-auto ">
      <ImageSearch setSearchTerm={setSearchTerm} />
      {!isLoading && images.length === 0 && <p>No images for the search</p>}
      {isLoading ? (
        <p> isLoading...</p>
      ) : (
        <div className="grid grid-cols-3 gap-4 ">
          {images.map((image) => (
            <ImageCard image={image} key={image.id}></ImageCard>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
