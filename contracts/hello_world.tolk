tolk 1.0;

struct Storage{
    id:uint32;
    message:cell; //Set to "Hello World" using scripts during deployment 
}
fun Storage.load(){
    return Storage.fromCell(contract.getData());
}
fun Storage.save(self){
    contract.setData(self.toCell());
}
fun onInternalMessage(myBalance: int, msgValue: int, msgFull: cell, msgBody: slice) {
}

get fun message():cell{
    val storage = lazy Storage.load();
    return storage.message;
}


