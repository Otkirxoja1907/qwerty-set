const btns = document.getElementsByClassName("button_img")

for (let i = 0; i < btns.length; i++) {
    btns[i].addEventListener("click" , () => {
        const ordeernum = +prompt("nechta zakas qlasan");
        const overalsum = ordeernum * 45000;
        const conf = confirm(`${ordeernum} ta set ${overalsum} so'm boladi`);
        if (conf) {
            alert("Zakaz Qabul Qlindi ✔");
        } else{
            alert("Zakaz Bekor Qilindi ❌");
        }
    })
}