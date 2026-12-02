import { useState } from "react";

function Image({ src, alt, mapUrl }) {
  const [isVisible, setIsVisible] = useState(true);
  const [width, setWidth] = useState(640);

  function addImage() {
    setWidth(640);
    setIsVisible(true);
  }

  function resizeImage(change) {
    setWidth((currentWidth) =>
      Math.min(960, Math.max(160, currentWidth + change))
    );
  }

  return (
    <section className="image-section">
      <div className="image-container">
        {isVisible ? (
          <a href={mapUrl} target="_blank" rel="noopener noreferrer">
            <img
              src={src}
              alt={alt}
              style={{ width: `${width}px` }}
              className="main-image"
            />
          </a>
        ) : (
          <p className="image-placeholder">Зображення видалено</p>
        )}
      </div>

      <div className="image-controls">
        <button type="button" onClick={addImage}>
          Додати
        </button>
        <button type="button" onClick={() => resizeImage(50)} disabled={!isVisible}>
          Збільшити
        </button>
        <button type="button" onClick={() => resizeImage(-50)} disabled={!isVisible}>
          Зменшити
        </button>
        <button type="button" onClick={() => setIsVisible(false)} disabled={!isVisible}>
          Видалити
        </button>
      </div>
      <p className="image-credit">
        Фото: Juan Antonio Segal, <a href="https://commons.wikimedia.org/wiki/File:Maidan_Nezalezhnosti_view.jpg" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>, CC BY-SA 4.0.
      </p>
    </section>
  );
}

export default Image;
