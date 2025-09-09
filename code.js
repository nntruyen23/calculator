var operators = ["+", "-", "/", "*"];
var box = null;
function calculate_percentage() {
var box_his = null;
var total;
var lastClickIsOperation = 0;
}

function clear_entry() {
    button_clear();
}

function button_clear() {
    document.getElementById("box").innerText = 0;
    box = null;
    document.getElementById("last_operation_history").innerText = "";
    box_his = null;
}

function backspace_remove() {
    box = document.getElementById("box");
    let s = box.innerText;
    if ((s.length == 2 && s[0] == "-")) {
        s = "0";
    } else {
        s = s.slice(0, -1);
    }
    if (s.length == 0) s = "0";
    box.innerText = s;
}

function division_one() {
    box = document.getElementById("box");
    let s = "1/" + box.innerText;
    total = calculate(s);
    box.innerText = total;
}

function power_of() {
    box = document.getElementById("box");
    let s = box.innerText + "*" + box.innerText;
    total = calculate(s);
    box.innerText = total;
}

function calculate_percentage() {
    box = document.getElementById("box");
    let s = box.innerText + "/100";
    total = calculate(s);
    box.innerText = total;
}

function square_root() {
    box = document.getElementById("box");
    let x = parseFloat(box.innerText);
    total = Math.sqrt(x);
    box.innerText = total;
}

//format Ex: xf op yf =
function detect_ex(ex) {
    let x, y, p, op;
    let i = 0, negative = "";
    if (ex[0] == "-") {
        negative = "-";
        i = 1;
    }

    for (i; i < ex.length; i++) {
        if (operators.includes(ex[i])) {
            p = i;
            break;
        }
    }
    op = ex[p];
    x = ex.substring(0, p);
    y = ex.substring(p + 1);
    let xf = parseFloat(x);
    let yf = parseFloat(y);
    return {xf, yf, op};
} 

//format Ex: xf op yf =
function calculate(ex) {
    let x, y, o, result = 0;
    let exf = detect_ex(ex);
    x = exf.xf;
    y = exf.yf;
    o = exf.op;

    if (o === "+") {
        result = x + y;
    } else if (o === "-") {
        result = x - y;
    } else if (o === "*") {
        result = x * y;
    } else if (o === "/") {
        result = x / y; 
    }

    return result;
}

function isEx(ex) {
    return (ex[ex.length -1] == "=" && operators.some(char => ex.includes(char)));
}

function button_number(button) {
    box_his = document.getElementById("last_operation_history");
    box = document.getElementById("box");
    equal = document.getElementById("equal_sign").value;
    
    if (button == equal) {
        if (box_his.innerText == "") {
            if (box.innerText != 0) {
                let s = box.innerText + "=";
                box_his.innerText = s;
            }
        } else
        if (!isEx(box_his.innerText) && box_his.innerText[box_his.innerText.length - 1] != "=") {
            let s = box_his.innerText + box.innerText + "=";
            total = calculate(s);
            box_his.innerText = s;
            box.innerText = total;
        } else if (isEx(box_his.innerText) && box_his.innerText[box_his.innerText.length - 1] == "=") {
            let s ="";
            let { xf: x, yf: y, op: o } = detect_ex(box_his.innerText)
            s = box.innerText + o + y + '=';
            total = calculate(s);
            box_his.innerText = s;
            box.innerText = total;
        } else if (box_his.innerText[box_his.innerText.length - 1] == "=") {
            let s = box.innerText + button;
            box_his.innerText = s;
        }
        lastClickIsOperation = 1;
    } else if (operators.includes(button)) {
        if (box_his.innerText != "") {
            if (isEx(box_his.innerText)) {
                let s = box.innerText + button;
                box_his.innerText = s;
            } else if (lastClickIsOperation == 1 && (operators.includes(box_his.innerText[box_his.innerText.length - 1]) || box_his.innerText[box_his.innerText.length - 1] == "=")) {
                let s = box_his.innerText;
                s = s.slice(0, - 1) + button;
                box_his.innerText = s;
            } else if (lastClickIsOperation == 0) {
                if (box_his.innerText[box_his.innerText.length - 1] == "=") {
                    let s = box.innerText + button;
                    box_his.innerText = s;
                } else {
                    let s = box_his.innerText + box.innerText;
                    total = calculate(s);
                    box_his.innerText = total + button;
                    box.innerText = total;
                }
            } 
        } else {
            let s = box.innerText + button;
            box_his.innerText = s;
        }
        lastClickIsOperation = 1;
    } else if (button == ".") {
        let s = box.innerText;
        if (!s.includes(button)) box.innerText = s + button;
        lastClickIsOperation = 0;
    } else {
        if ((box.innerText === "0") || (lastClickIsOperation == 1)) {
            box.innerText = button;
        }
        else {
            box.innerText += button;   
            
        }
        lastClickIsOperation = 0;
    }
}

function plus_minus() {
    box = document.getElementById("box");
    let s = box.innerText;
    if (s[0] == "-") {
        s = s.slice(1);
    } else s = "-" + s;
    box.innerText = s;
}

