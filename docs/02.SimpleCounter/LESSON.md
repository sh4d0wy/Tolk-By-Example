# Building a Simple Counter in TOLK

Welcome to our second lesson! Let's build something fun - a counter that lives on the blockchain. Think of it like a digital tally counter that anyone can increment made in TOLK language.

## What Will Our Counter Do?

1. Store a number (our counter value)
2. Let users increase the counter
3. Allow users to reset the counter back to zero
4. Let anyone check the current count

## Understanding the Code

Let's break down our counter contract piece by piece:

### 1. Storage Setup 
```tolk
struct Storage {
    id: uint32       // A unique ID for our counter
    counter: uint32  // Our actual counter value
}
```
Think of this as creating a digital box with two compartments:
- `id`: Like a label on our box (helps identify different counters)
- `counter`: The actual number we're keeping track of

### 2. Storage Management 
```tolk
fun Storage.load() {
    return Storage.fromCell(contract.getData())
}

fun Storage.save(self) {
    contract.setData(self.toCell())
}
```
These are like "open box" and "close box" functions:
- `load()`: Opens our digital box to read what's inside
- `save()`: Closes the box, saving our changes

### 3. Message Types 
```tolk
struct (0x7e8764ef) IncreaseCounter {
    queryId: uint64    // Like a receipt number
    increaseBy: uint32 // How much to add
}

struct (0x3a752f06) ResetCounter {
    queryId: uint64
}
```
These are like different types of buttons people can press:
- `IncreaseCounter`: "Add to the counter" button
- `ResetCounter`: "Reset to zero" button
- The weird numbers (like `0x7e8764ef`) are just unique IDs for each action
- Messages are the events we send from outside of contract along with some data to perform actions in contract

### 4. Handling Messages 
```tolk
fun onInternalMessage(in: InMessage) {
    val msg = lazy AllowedMessage.fromSlice(in.body);

    match (msg) {
        IncreaseCounter => {
            var storage = lazy Storage.load();
            storage.counter += msg.increaseBy;
            storage.save();
        }

        ResetCounter => {
            var storage = lazy Storage.load();
            storage.counter = 0;
            storage.save();
        }
    }
}
```
This is like a switchboard operator that:
1. Receives a message
2. Checks what kind of message it is
3. Does the right action:
   - For `IncreaseCounter`: Adds the specified number
   - For `ResetCounter`: Sets the counter back to 0

### 5. Getter Functions 👀
```tolk
get fun currentCounter(): int {
    val storage = lazy Storage.load();
    return storage.counter;
}

get fun initialId(): int {
    val storage = lazy Storage.load();
    return storage.id;
}
```
These are like windows in our box that let anyone:
- Check the current counter value
- See the counter's ID

## How to Use the Counter 🎮

1. First, deploy the contract using the <kbd style="background-color: #4CAF50; color: white; padding: 5px 10px; border-radius: 4px;">Deploy</kbd> button
2. To increase the counter:
   - Click <kbd style="background-color: #2196F3; color: white; padding: 5px 10px; border-radius: 4px;">Increase Counter</kbd>
   - Enter how much to increase by
3. To reset the counter:
   - Click <kbd style="background-color: #f44336; color: white; padding: 5px 10px; border-radius: 4px;">Reset Counter</kbd>
4. To check the current value:
   - Use the <kbd style="background-color: #9C27B0; color: white; padding: 5px 10px; border-radius: 4px;">Get Counter</kbd> button

Now you have a working counter on the blockchain! Try playing with it - increase the counter, reset it, and watch how it keeps track of everything securely and reliably. 
