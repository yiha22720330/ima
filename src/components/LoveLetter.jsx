
import { useState } from "react";

function LoveLetter() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="love-letter-section">
      <p className="eyebrow">enate yihe lanchi new </p>

      <h2>enate  💗</h2>

      <p className="letter-intro">
        buttonun techagniw ke fikiregnash yetetsfaelish melikit new
      </p>

      <button
        className="letter-button"
        type="button"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? "Close My Letter 💌" : "Open Your Letter 💌"}
      </button>

      {isOpen && (
        <article className="love-letter">
          <p>enate ❤️</p>

          <p>
            inkuan teweledishilign yenen enat, zare lene liyu ken new be hiwote wistim betam bota misetewe ken new yenen agar yene fikir yagegnehubet ken new.
          </p>

          <p>
            ye anchi fegegita yenen ken yaberalliyu tirugumim yiseteewal
            enate mimetaw amet mimeatw zemenish hulu ye sak yedesta zemen indihoniluish imegnilishalehu demo enate ine hulem ategebish negn
          </p>

          <p>
            minm neger baderg yene lanchi yalegnin fikir ligelits alichiklm kalat yatirugnal yene nigist bicha lene betam liyu bota alesh betam afekrishalehu
          </p>

          <p>
           yene alem yene liyu yene set yen bicha yene ngist betam kelibe afekrishalehu demo hulem destegna indtihognilign minm aregalehu betam new mafekrish enate    </p>

          <p></p>

          <p className="letter-signature">
            ye anchiw fikiregna💕
          </p>
        </article>
      )}
    </section>
  );
}

export default LoveLetter;
