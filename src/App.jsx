
import { useState } from "react";
import "./App.css";
import PasswordScreen from "./components/PasswordScreen";
import PhotoGallery from "./components/PhotoGallery";
import LoveLetter from "./components/LoveLetter";
import MusicPlayer from "./components/MusicPlayer";
import FloatingHearts from "./components/FloatingHearts";
import BirthdayCountdown from "./components/BirthdayCountdown";
import BirthdaySurprise from "./components/BirthdaySurprise";
import SpecialPhoto from "./components/SpecialPhoto";
import ReasonsILoveYou from "./components/ReasonsILoveYou";
function App() {
  const [isUnlocked, setIsUnlocked] = useState(false);

  if (!isUnlocked) {
    return (
      <PasswordScreen
        onUnlock={() => setIsUnlocked(true)}
      />
    );
  }

  return (
    <main className="birthday-page">
      <FloatingHearts />
      <div className="floating-heart heart-one">♥</div>
      <div className="floating-heart heart-two">♥</div>
      <div className="floating-heart heart-three">♥</div>

      <section className="welcome-card">
        <p className="eyebrow">yihe sitota le anchi new ke widu fikiregnash</p>

        <div className="main-heart" aria-hidden="true">
          ♥
        </div>

        <p className="small-message"></p>

        <h1>Enate</h1>

        <div className="heart-divider" aria-hidden="true">
          ♡ ♥ ♡
        </div>

        <h2>inkuan teweledishilign yene alem</h2>

        <p className="birthday-message">
          anchi malet yenen hiwot destegna indihon yetleye liyu alem yeseteshign set nesh zare ye acnhi ken new yenen nigist yagegnehubet ken
         
        </p>

        <p className="birthday-date">tikimit 3 2019</p>

        <p className="coming-soon">
         enate yihe bergit yansibishal ima betam new mafekrish iyandandu negr lanchi new 
        </p>
      </section>
      <SpecialPhoto />
      <ReasonsILoveYou />
      
 <PhotoGallery />
 <LoveLetter />
 <MusicPlayer />

      <footer>yene alem hulem nurilign afekrishalehu</footer>
    </main>
  );
}

export default App;
