
import { useState } from "react";

function SpecialPhoto() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section className="special-photo-section">
      <p className="eyebrow">yene tewedaj yene filikilik betam liyu nesh yene liyu set </p>

      <h2>💗</h2>

      <div className="special-photo-frame">
        {!imageFailed ? (
          <img
            src="/photos/1.jpg"
            alt="A special photo of Enate"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="special-photo-placeholder">
            <span>💗</span>
            <p>Add Enate's photo as enate-1.jpg in public/photos</p>
          </div>
        )}
      </div>

      <p className="special-photo-caption">
        yene ngist hulem indisikilign new mifeligew 
      </p>

      <p className="special-photo-footer"> 💌
      </p>
    </section>
  );
}

export default SpecialPhoto;
