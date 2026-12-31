(function () {
  const wrap = (body, box = "0 0 360 200") => `<svg viewBox="${box}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`;
  const balloon = '<img src="/besa/balloon.webp" alt="" draggable="false">';

  const heart = (x, y, scale = 1) => `<path transform="translate(${x} ${y}) scale(${scale})" d="M0 8C-13-6-25 9 0 25 25 9 13-6 0 8Z" fill="#ce7584" stroke="#a85869" stroke-width="1.4"/>`;
  const scenes = {
    fireworks: `<rect width="360" height="200" fill="#343650"/><g fill="#fbe1ad"><circle cx="28" cy="27" r="2"/><circle cx="94" cy="19" r="1.5"/><circle cx="310" cy="29" r="2"/><circle cx="286" cy="99" r="1.5"/></g>
      <g fill="none" stroke-linecap="round">${[0,45,90,135,180,225,270,315].map(a => `<path d="M0 -12Q-3 -26 0 -43" transform="translate(118 74) rotate(${a})" stroke="#f8c38b" stroke-width="2.5"/><path d="M0 -9Q2 -19 0 -30" transform="translate(233 91) rotate(${a + 20})" stroke="#e9a1af" stroke-width="2.5"/>`).join("")}</g>
      <path d="M0 173q45-20 90-7t90 0 90 2 90-6v38H0Z" fill="#262b43"/>`,
    cake: `<ellipse cx="180" cy="169" rx="83" ry="12" fill="#bb8e83" opacity=".25"/><path d="M111 111h138v42q-69 24-138 0Z" fill="#dfa69a" stroke="#a97170" stroke-width="2"/><ellipse cx="180" cy="111" rx="69" ry="17" fill="#fff1d2" stroke="#a97170" stroke-width="2"/><path d="M112 125q12 11 23 2t23 3 22 1 22-1 24-3 23-2" fill="none" stroke="#fff1d2" stroke-width="7"/><path d="M177 107V74h7v33" fill="#c77783" stroke="#a45b67"/><path d="M181 73q-12-10 0-24 13 14 0 24" fill="#f3b35f"/>${heart(91,70,.6)}${heart(263,80,.48)}`,
    lake: `<path d="M0 112 57 48l41 36 51-60 61 74 40-45 62 57 48-40v80H0Z" fill="#9b9fb6"/><path d="m105 77 44-53 38 46-37-19-19 18-11-8Z" fill="#f4e3df"/><path d="M0 116q85-34 180 1t180-9v92H0Z" fill="#82aaa9"/><path d="M0 136q90 15 180-2t180 2M42 157q64 10 119 0m47 12 90-7" fill="none" stroke="#d7e3d8" stroke-width="3"/>${heart(180,82,.65)}`,
    school: `<path d="M64 150 189 132l91 19-128 25Z" fill="#9b7181"/><path d="m73 141 111-22 92 24-124 22Z" fill="#c58780"/><path d="m74 136 108-21 94 22-124 22Z" fill="#f3dfb7"/><path d="M85 122q50-23 95-1 43-22 95-5l-8 22q-48-15-87 5-43-17-89-1Z" fill="#fff1d8" stroke="#a47c70" stroke-width="2"/><path d="M180 122v21M104 126q33-12 63 0m29 0q30-12 61-5" fill="none" stroke="#b89987" stroke-width="2"/>${heart(180,71,.75)}`,
    flower: `<path d="M180 175q-10-47 4-90m-5 57q-38-4-48-26 32-2 48 26m1-18q38-6 43-28-27 2-43 28" fill="#91aa8d" stroke="#698c79" stroke-width="3"/><g fill="#e4a0a5" stroke="#bd7985" stroke-width="1.5"><ellipse cx="184" cy="69" rx="13" ry="28"/><ellipse cx="184" cy="69" rx="13" ry="28" transform="rotate(60 184 69)"/><ellipse cx="184" cy="69" rx="13" ry="28" transform="rotate(120 184 69)"/></g><circle cx="184" cy="69" r="11" fill="#efc177"/>`,
    sunset: `<circle cx="180" cy="99" r="43" fill="#f5c27e"/><path d="M0 113q65-12 122 0t118 0 120 0v87H0Z" fill="#9ba5b6"/><path d="M0 134q54-9 108 0t108 0 144 0M48 154q65-9 130 0t130 0M106 173q65-8 130 0" fill="none" stroke="#e9c3aa" stroke-width="3"/><path d="M142 122h76m-60 9h48m-59 13h68" stroke="#f8d099" stroke-width="3" stroke-linecap="round"/>`,
    hug: `<g transform="translate(146 67) rotate(-17)"><path d="M0 10C-31-22-58 13 0 49 58 13 31-22 0 10Z" fill="#d88c98" stroke="#a65c70" stroke-width="2"/></g><g transform="translate(215 67) rotate(17)"><path d="M0 10C-31-22-58 13 0 49 58 13 31-22 0 10Z" fill="#eab3a4" stroke="#b87578" stroke-width="2"/></g><path d="M99 149q80 26 162 0" fill="none" stroke="#bd8790" stroke-width="2" stroke-dasharray="4 5"/>`,
    route: `<path d="M0 130q70-42 149 0t211-17v87H0Z" fill="#a5b39a"/><path d="M148 200q-35-32 19-53t13-40" fill="none" stroke="#f4d8ac" stroke-width="24"/><path d="M148 200q-35-32 19-53t13-40" fill="none" stroke="#b58a78" stroke-width="2" stroke-dasharray="5 6"/><path d="M69 126V82m-16 16 16-37 16 37Zm217 18V73m-16 17 16-37 16 37Z" fill="#829e89" stroke="#698375" stroke-width="3"/>`,
    travel: `<path d="M0 159h360v41H0Z" fill="#91aaa9"/><g stroke="#966b65" stroke-width="2"><path d="M67 158V91l22-17 22 17v67Z" fill="#d89c87"/><path d="M113 158V79l24-20 24 20v79Z" fill="#e9bb93"/><path d="M165 158V94l21-18 21 18v64Z" fill="#c88780"/><path d="M211 158V76l24-19 24 19v82Z" fill="#dfaa8e"/><path d="M263 158V96l18-15 18 15v62Z" fill="#e9c39d"/></g><g fill="#916f70"><path d="M80 99h7v12h-7zm15 0h7v12h-7zm30-12h8v13h-8zm17 0h8v13h-8zm32 14h8v12h-8zm15 0h8v12h-8zm34-17h8v13h-8zm17 0h8v13h-8zm34 19h8v12h-8z"/></g><path d="M45 174q53 6 105 0m49 10q56 5 113-2" stroke="#d6e0d1" stroke-width="3" fill="none"/>`
  };
  function scene(kind) {
    return wrap(`<defs><linearGradient id="sceneSky" x2="0" y2="1"><stop stop-color="#aebfd8"/><stop offset=".65" stop-color="#f1c7bb"/><stop offset="1" stop-color="#f9debb"/></linearGradient></defs>
      <rect width="360" height="200" fill="url(#sceneSky)"/>
      <g fill="#fff2df" opacity=".65"><path d="M12 48q8-11 20-6 8-15 22-4 13-4 19 10Z"/><path d="M267 38q8-12 20-6 8-13 22-4 13-4 19 10Z"/></g>
      ${scenes[kind] || scenes.flower}`);
  }
  window.BesaJourneyArt = { balloon, scene };
})();
