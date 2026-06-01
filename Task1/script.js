function stiphesabla(ortabal){
    function faizhesabla(){
        if(ortabal>=80){
            return `${ortabal} ortalama ile stipendiya qazanir`
        }
        else{
            return `ortalama asagi(${ortabal}) oldugu ucun stipendiya qazanmir`
        }
    }
    return faizhesabla()
}
let eded=+prompt("Ortalama balinizi daxil edin: ")
alert(stiphesabla(eded))