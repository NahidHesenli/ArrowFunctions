const vergi=(maas)=>{
    return maas-maas*0.13
}
let ilkmaas=+prompt("Maasinizi daxil edin: ")
alert(`13 faizlik vergiden sonra sizin maasiniz ${vergi(ilkmaas)}`)