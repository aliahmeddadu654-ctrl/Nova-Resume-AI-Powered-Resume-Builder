import React, { useState } from "react";
import Aurora from "../templates/Aurora";
import Nebula from "../templates/Nebula";
import Orion from "../templates/Orion";
import Pulsar from "../templates/Pulsar";
import Quasar from "../templates/Quasar";
import Zenith from "../templates/Zenith";
import Eclipse from "../templates/Eclipse";
import Comet from "../templates/Comet";
import Vega from "../templates/Vega";
import Lyra from "../templates/Lyra";

const ALL = { Aurora, Nebula, Orion, Pulsar, Quasar, Zenith, Eclipse, Comet, Vega, Lyra };

export default function Preview({ resume }) {
  const [name, setName] = useState("Aurora");
  const Template = ALL[name];
  return (
    <aside className="preview">
      <select value={name} onChange={(e) => setName(e.target.value)}>
        {Object.keys(ALL).map((k) => <option key={k}>{k}</option>)}
      </select>
      <Template resume={resume} />
    </aside>
  );
}
