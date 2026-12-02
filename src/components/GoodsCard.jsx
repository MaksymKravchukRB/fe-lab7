function GoodsCard({ image, name, price }) {
  return (
    <article className="goods-card">
      <img src={image} alt={name} loading="lazy" />
      <h3>{name}</h3>
      <p>Ціна: {price}</p>
    </article>
  );
}

export default GoodsCard;
