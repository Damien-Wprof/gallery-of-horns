
const HornedBeast = ({ title, image_url, description }) => {
  return (
    <div>
      <h2>{title}</h2>

      <img
        src={image_url}
        alt={title}
        title={title}
      />

      <p>{description}</p>
    </div>
  );
};

export default HornedBeast;