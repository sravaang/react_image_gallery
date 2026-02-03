import Tag from "./Tag";

function ImageCard({ image }) {
  const { tags } = image;
  const tagsarr = tags.split(",");
  console.log(tags);
  return (
    <div className="max-w-sm rounded overflow-hidden shadow-lg">
      <img
        src={image.previewURL}
        alt="image"
        className="w-full h-auto  object-cover"
      />

      <div className="px-6 py-4">
        <div className="font-bold text-purple-500 text-xl mb-2">
          Photo by {image.user}
        </div>
        <ul>
          <li>
            <strong>views :</strong>
            {image.views}
          </li>
          <li>
            <strong>Downloads :</strong>
            {image.downloads}
          </li>
          <li>
            <strong>likes :</strong>
            {image.likes}
          </li>
        </ul>
      </div>

      <div className="px-6 py-4 ">
        {tagsarr.map((tag) => (
          <Tag tag={tag}></Tag>
        ))}
      </div>
    </div>
  );
}

export default ImageCard;
