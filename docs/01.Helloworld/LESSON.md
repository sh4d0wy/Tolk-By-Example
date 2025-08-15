# Getting Started with TOLK: Hello World Explained

Think of TOLK as a friendly way to write smart contracts for the TON blockchain - it's like writing a recipe for your computer to follow! Let's break down our Hello World program into simple pieces:

1. **Starting Your Program**
   ```tolk
   tolk 1.0;  // This line tells TON we're using TOLK version 1.0
   ```

2. **Creating Storage (Like a Digital Cabinet)**
    This is the persistent storage of your contract. Initial values of this struct is given at the time of deployment using wrappers
   ```tolk
   struct Storage {
       id: uint32;        // Think of this like a label number
       message: cell;     // This is where we store our "Hello World" text
   }
   ```

3. **Managing Your Storage (Like Opening and Closing a Cabinet)**
   These functions help in reading and writing data to the persistent storage of contract
   ```tolk
   // This function gets your stored data
   fun Storage.load() {
       return Storage.fromCell(contract.getData());
   }
   
   // This function saves your data
   fun Storage.save(self) {
       contract.setData(self.toCell());
   }
   ```

4. **Handling Messages (Like Receiving Mail)**
    This is the main entry point of the contract which listens to any incoming messages in the contract
   ```tolk
   fun onInternalMessage(myBalance: int, msgValue: int, msgFull: cell, msgBody: slice) {
       // This is where you handle incoming messages
   }
   ```

5. **Getting Your Message (Like Reading a Note)**
    Getter functions are used to read data from your contract
   ```tolk
   get fun message(): cell {
       val storage = lazy Storage.load();  // Get what's in storage
       return storage.message;             // Return the message
   }
   ```

💡 **Key Takeaways**
- This is the basic structure of every TOLK contract
- The interaction with the contract is done through wrappers and blueprint sdk
- Strings are handled through cell type in TOLK, [cell](https://docs.ton.org/v3/concepts/dive-into-ton/ton-blockchain/cells-as-data-storage) is the most basic unit of storage in TVMs
- To interact with this contract you need to click <kbd style="background-color: #4CAF50; color: white; padding: 5px 10px; border-radius: 4px;">Deploy</kbd> first and then <kbd style="background-color: #2196F3; color: white; padding: 5px 10px; border-radius: 4px;">Get Message</kbd> button


