
import { useState } from "react";

const photos = [
  {
    src: "/photos/enate-1.jpg",
    caption: "yene enat 💗",
  },
  {
    src: "/photos/enate-2.jpg",
    caption: "yene mist 🌸",
  },
  {
    src: "/photos/enate-3.jpg",
    caption: "yene fikir ❤️",
  },
  {
    src: "/photos/enate-4.jpg",
    caption: "yene alem ❤️",
  },
  {
    src: "/photos/enate-5.jpg",
    caption: "yene ngist❤️",
  },
   {
    src: "/photos/2.jpg",
    caption: "yene ngist❤️",
  },
  {
    src: "/photos/4.jpg",
    caption: "yene ngist❤️",
  },
  {
    src: "/photos/5.jpg",
    caption: "yene ngist❤️",
  },
  {
    src: "/photos/6.jpg",
    caption: "yene ngist❤️",
  },
  {
    src: "/photos/7.jpg",
    caption: "yene ngist❤️",
  },
  {
    src: "/photos/8.jpg",
    caption: "yene ngist❤️",
  },
  {
    src: "/photos/9.jpg",
    caption: "yene ngist❤️",
  },
  {
    src: "/photos/10.jpg",
    caption: "yene ngist❤️",
  },
  {
    src: "/photos/11.jpg",
    caption: "yene ngist❤️",
  },
  
  {
    src: "/photos/12.jpg",
    caption: "yene ngist❤️",
  },

];

function PhotoGallery() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  return (
    <section className="photo-gallery">
      <p className="eyebrow">yene alem</p>

      <h2>anchin sayish anchin sasib hulem desta hulem selam yisemagnal</h2>

      <p className="gallery-description">
        
      </p>

      <div className="photo-grid">
        {photos.map((photo, index) => (
          <button
            className="photo-card"
            key={photo.src}
            type="button"
            onClick={() => setSelectedPhoto(photo)}
            aria-label={`Open photo ${index + 1}`}
          >
            <img
              src={photo.src}
              alt={photo.caption}
              loading="lazy"
            />

            <span>{photo.caption}</span>
          </button>
        ))}
      </div>

      {selectedPhoto && (
        <div
          className="photo-modal"
          onClick={() => setSelectedPhoto(null)}
        >
          <button
            className="close-photo"
            type="button"
            onClick={() => setSelectedPhoto(null)}
            aria-label="Close photo"
          >
            ×
          </button>

          <img
            src={selectedPhoto.src}
            alt={selectedPhoto.caption}
            onClick={(event) => event.stopPropagation()}
          />

          <p>{selectedPhoto.caption}</p>
        </div>
      )}
    </section>
  );
}

export default PhotoGallery;
