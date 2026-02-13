
const calc = document.getElementById("");
const result = document.getElementById("result-display");
const history = document.getElementById("history-display");
const toggle = document.getElementById("theme-toggle");

let a = "" , b = "" , op = null ;

const update = () => {
    result.textContent = b || a || "0" ;
    history.textContent = op ? ` ${a} ${op} ` : "";
}

const clear = () => (a = b = op = null , update());
const del = () => (b = b ?.slice(0,-1) || "", update());
const percent = () => (b = (percent(b) / 100).toString(), update());
const invert = () => (b = (-parseFloat(b).toString(), update()));

const calcResult = () => {
    if( !a || !b || !op){return;};

    let x = parseFloat(a), y = parseFloat(b);
    if (op === )
}