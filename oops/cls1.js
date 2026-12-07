class CreatePencil{
    constructor(name, price, color, company){
        this.name = name
        this.price = price
        this.color = color
        this.company = company
    }
    write(text) {
        let h1 = document.createElement("h1")
        h1.textContent = text
        h1.style.color = this.color
        document.body.append(h1)
    }

    erase(){
        document.querySelectorAll("h1").forEach((el) => {
            if (el.style.color === this.color) {
                el.remove()
            }
        })
    }

}

let p1 = new CreatePencil("doms", 10, "red", "doms")
let p2 = new CreatePencil("natraj", 10, "black", "natraj")