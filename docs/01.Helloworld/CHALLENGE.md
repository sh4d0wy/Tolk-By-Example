# Challenge: Fix the ID Getter Function

## Problem Description
The smart contract has an ID property, but the getter function is not working correctly. The contract compilation or execution fails when trying to access the ID.

## Expected Behavior
- The contract should have a id variable in Storage Struct
- A getter function should return the ID value
- Users should be able to read the ID value through the getter

## Current Issues
- The getter function is not accessible
- The contract might have visibility issues
- Possible syntax errors in the getter implementation

## Your Task
1. Identify why the getter function is not working
2. Fix the contract code to properly expose the ID

## Hints
- Verify the getter function syntax
- Make sure the ID variable is properly initialized
- Make sure the ID variable is correctly accessed in the getter 

```tolk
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
get fun id():int{
    val storage = lazy Storage.load();
    return id; //Correct is storage.id
}
```
