const alisveris=function(mebleg){
    if(mebleg>=100 && mebleg<200){
        return `Siz 100 manatdan cox alisveris etdiyiniz ucun 10% endirim qazandiniz! Yekun mebleg: ${mebleg-mebleg*0.1}`
    }
    else if(mebleg>=200){
        return `Siz 200 manatdan cox alisveris etdiyiniz ucun 20% endirim qazandiniz! Yekun mebleg: ${mebleg-mebleg*0.2}`
    }
    else{
        return `Sizin alisveris mebleginiz 100 manatdan az oldugu ucun endirim tetbiq olunmur`
    }
}
let mebleginiz=+prompt("Alisveris mebleginiz daxil edin: ")
alert(alisveris(mebleginiz))