
const reasons = [
  {
    emoji: "😊",
    title: "",
    message:
      "yene ngist mariyamn betam knjiye iko nesh fegegitash liyu new enate ",
  },
  {
    emoji: "💗",
    title: "libishim indemelikish betam konjo new ",
    message:
      "min ayinet yewah ena konjo lib indalesh aklehu enate ",
  },
  {
    emoji: "🌸",
    title: "yene liyu",
    message:
      "betam yeteleyesh nesh enate yene liyu manm lidersibisshim ayichilm ",
  },
  {
    emoji: "✨",
    title: "enate",
    message:
      "minm neger bihon anchi kaleshilign hulum yasidesitegnal",
  },
  {
    emoji: "🥰",
    title: "anchi indakleshilign sasib wiste bedesta yimolal selam yisemagnal",
    message:
      ".",
  },
  {
    emoji: "💌",
    title: "yene nigist",
    message:
      "betam new mafekrish",
  },
];

function ReasonsILoveYou() {
  return (
    <section className="reasons-section">
      <p className="eyebrow"></p>

      <h2>yene enat lemin indemafekrish takiyalesh💕</h2>

      <p className="reasons-intro">
        andande gira yigebagnal min yahil erasu indafekerikush bicha betam yeteleyesh set nesh enate 
      </p>

      <div className="reasons-grid">
        {reasons.map((reason, index) => (
          <article className="reason-card" key={reason.title}>
            <span className="reason-number">
              {String(index + 1).padStart(2, "0")}
            </span>

            <span className="reason-emoji" aria-hidden="true">
              {reason.emoji}
            </span>

            <h3>{reason.title}</h3>

            <p>{reason.message}</p>
          </article>
        ))}
      </div>

      <p className="reasons-ending">
        demo enate anchi hulem kategebe nurilign inji ine akelhu indet destegna indemadergish gena kezi belay afekrishalehu iwedishalehu
      </p>
    </section>
  );
}

export default ReasonsILoveYou;
