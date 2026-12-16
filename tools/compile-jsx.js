// Transpileur JSX -> React.createElement (specialise app Ma Cuisine)
const fs = require("fs");
const src = fs.readFileSync(process.argv[2], "utf8");

function estLettre(c) { return (c >= "a" && c <= "z") || (c >= "A" && c <= "Z") || c === "_" || c === "$"; }
function finChaine(s, i) {
  const q = s[i]; i++;
  while (i < s.length) {
    if (s[i] === "\\") { i += 2; continue; }
    if (s[i] === q) return i + 1;
    i++;
  }
  throw new Error("chaine non fermee");
}
function finTemplate(s, i) {
  i++;
  while (i < s.length) {
    if (s[i] === "\\") { i += 2; continue; }
    if (s[i] === "`") return i + 1;
    if (s[i] === "$" && s[i + 1] === "{") {
      i += 2;
      let prof = 1;
      while (i < s.length && prof > 0) {
        const c = s[i];
        if (c === "'" || c === '"') { i = finChaine(s, i); continue; }
        if (c === "`") { i = finTemplate(s, i); continue; }
        if (c === "<" && estLettre(s[i + 1])) { const r = parseElement(s, i); i = r.fin; continue; }
        if (c === "{") prof++;
        else if (c === "}") prof--;
        i++;
      }
      continue;
    }
    i++;
  }
  throw new Error("template non ferme");
}
function scanAcc(s, i) {
  if (s[i] !== "{") throw new Error("attendu {");
  const debut = i;
  let prof = 0;
  while (i < s.length) {
    const c = s[i];
    if (c === "'" || c === '"') { i = finChaine(s, i); continue; }
    if (c === "`") { i = finTemplate(s, i); continue; }
    if (c === "/" && s[i + 1] === "/") { while (i < s.length && s[i] !== "\n") i++; continue; }
    if (c === "/" && s[i + 1] === "*") { i += 2; while (i < s.length && !(s[i] === "*" && s[i + 1] === "/")) i++; i += 2; continue; }
    if (c === "<" && estLettre(s[i + 1])) { const r = parseElement(s, i); i = r.fin; continue; }
    if (c === "{") prof++;
    else if (c === "}") { prof--; if (prof === 0) return { expr: s.slice(debut + 1, i), fin: i + 1 }; }
    i++;
  }
  throw new Error("accolade non fermee depuis " + debut);
}
function parseElement(s, i) {
  const debut = i;
  if (s[i] !== "<") throw new Error("attendu < a " + i);
  let fragment = false;
  let nom = null;
  if (s[i + 1] === ">") { fragment = true; i += 2; }
  else {
    const m = /^[A-Za-z_$][A-Za-z0-9._$-]*/.exec(s.slice(i + 1));
    if (!m) throw new Error("nom de balise invalide a " + i + " : " + s.slice(i, i + 30));
    nom = m[0];
    i += 1 + nom.length;
  }
  const spreads = [];
  const attrs = [];
  let autoFermant = false;
  if (fragment) { /* pas d'attributs */ }
  else while (true) {
    while (i < s.length && /\s/.test(s[i])) i++;
    const c = s[i];
    if (c === "/" && s[i + 1] === ">") { autoFermant = true; i += 2; break; }
    if (c === ">") { i++; break; }
    if (c === "{") {
      const r = scanAcc(s, i);
      const contenu = r.expr.trim();
      if (!contenu.startsWith("...")) throw new Error("spread attendu a " + i + " : " + contenu.slice(0, 30));
      spreads.push(contenu.slice(3).trim());
      i = r.fin; continue;
    }
    const mn = /^[A-Za-z_$][A-Za-z0-9_$:-]*/.exec(s.slice(i));
    if (!mn) throw new Error("attribut invalide a " + i + " : " + s.slice(i, i + 30));
    const attr = mn[0];
    i += attr.length;
    while (i < s.length && /\s/.test(s[i])) i++;
    if (s[i] === "=") {
      i++;
      while (i < s.length && /\s/.test(s[i])) i++;
      const vc = s[i];
      if (vc === '"' || vc === "'") { const fin = finChaine(s, i); attrs.push([attr, s.slice(i, fin)]); i = fin; continue; }
      if (vc === "{") { const r = scanAcc(s, i); attrs.push([attr, transformerCode(r.expr)]); i = r.fin; continue; }
      if (vc === "`") { const fin = finTemplate(s, i); attrs.push([attr, s.slice(i, fin)]); i = fin; continue; }
      throw new Error("valeur attribut inattendue a " + i);
    } else { attrs.push([attr, "true"]); continue; }
  }
  const tagCode = fragment ? "React.Fragment" : (/^[a-z]/.test(nom) ? JSON.stringify(nom) : nom);
  const propsItems = [];
  spreads.forEach(sp => propsItems.push("..." + sp));
  attrs.forEach(([k, v]) => propsItems.push(JSON.stringify(k) + ": " + v));
  const propsCode = propsItems.length ? "{ " + propsItems.join(", ") + " }" : "null";
  if (autoFermant) return { code: "React.createElement(" + tagCode + ", " + propsCode + ", null)", fin: i };
  const enfants = [];
  let texte = "";
  const pousserTexte = () => {
    if (texte === "") return;
    if (texte.indexOf("\n") >= 0) {
      const t = texte.trim();
      if (t !== "") enfants.push(JSON.stringify(t.replace(/\s+/g, " ")));
    } else enfants.push(JSON.stringify(texte));
    texte = "";
  };
  while (i < s.length) {
    const c = s[i];
    if (c === "<") {
      if (s[i + 1] === "/") {
        const m = /^<\/([A-Za-z0-9._$-]*)\s*>/.exec(s.slice(i));
        if (!m) throw new Error("fermeture invalide a " + i);
        if (!fragment && m[1] !== nom) throw new Error("balise non appairee <" + nom + "> fermee </" + m[1] + "> pres ligne " + (s.slice(0, debut).split("\n").length));
        if (fragment && m[1] !== "") throw new Error("fragment ferme par </" + m[1] + ">");
        pousserTexte();
        i += m[0].length;
        return { code: "React.createElement(" + tagCode + ", " + propsCode + ", " + enfants.join(", ") + ")", fin: i };
      }
      if (s[i + 1] === "!" && s.slice(i, i + 4) === "<!--") { while (i < s.length && s.slice(i, i + 3) !== "-->") i++; i += 3; continue; }
      pousserTexte();
      const r = parseElement(s, i);
      enfants.push(r.code);
      i = r.fin; continue;
    }
    if (c === "{") {
      pousserTexte();
      const r = scanAcc(s, i);
      let expr = r.expr.replace(/\/\*[\s\S]*?\*\//g, " ").replace(/\/\/[^\n]*/g, " ").trim();
      if (expr === "") { i = r.fin; continue; }
      enfants.push(transformerCode(r.expr.trim()));
      i = r.fin; continue;
    }
    texte += c;
    i++;
  }
  throw new Error("element <" + nom + "> jamais ferme pres de " + debut);
}
function transformerCode(code) {
  let out = "";
  let i = 0;
  let dernierSignificatif = "";
  while (i < code.length) {
    const c = code[i];
    if (c === "'" || c === '"') { const f = finChaine(code, i); out += code.slice(i, f); dernierSignificatif = c; i = f; continue; }
    if (c === "`") { const f = finTemplate(code, i); out += code.slice(i, f); dernierSignificatif = "`"; i = f; continue; }
    if (c === "/" && code[i + 1] === "/") { while (i < code.length && code[i] !== "\n") out += code[i++]; continue; }
    if (c === "/" && code[i + 1] === "*") { let f = i + 2; while (f < code.length && !(code[f] === "*" && code[f + 1] === "/")) f++; out += code.slice(i, f + 2); i = f + 2; continue; }
    if (c === "/" && apresOperateur(dernierSignificatif)) {
      let j = i + 1; let classe = false;
      while (j < code.length) {
        const r = code[j];
        if (r === "\\") { j += 2; continue; }
        if (r === "[") classe = true;
        else if (r === "]") classe = false;
        else if (r === "/" && !classe) break;
        else if (r === "\n") throw new Error("regex non fermee a " + i);
        j++;
      }
      j++;
      while (j < code.length && /[gimsuy]/.test(code[j])) j++;
      out += code.slice(i, j); i = j; continue;
    }
    if (c === "<" && (estLettre(code[i + 1]) || code[i + 1] === ">")) {
      const r = parseElement(code, i);
      out += r.code;
      i = r.fin; dernierSignificatif = ")"; continue;
    }
    out += c;
    if (!/\s/.test(c)) dernierSignificatif = c;
    i++;
  }
  return out;
}
function apresOperateur(d) {
  if (d === "") return true;
  return "=([,!&|?:;{}^~<>+-*%".includes(d);
}
const resultat = transformerCode(src);
fs.writeFileSync(process.argv[3], resultat);
console.log("OK transpile, taille " + resultat.length + ", createElement : " + (resultat.split("React.createElement(").length - 1));
