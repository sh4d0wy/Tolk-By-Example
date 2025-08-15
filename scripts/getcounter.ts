import { NetworkProvider } from "@ton/blueprint";
import { Address } from "@ton/core";
import { Counter } from "../wrappers/Counter";

export async function run(provider:NetworkProvider,args:[]){
    const ui = provider.ui();
    const address = Address.parse("kQCK5fwWOOWp8e8e3_RqGriG2EUNhOXveQdDE9oF8ux4jhUG");
    
        if (!(await provider.isContractDeployed(address))) {
            ui.write(`Error: Contract at address ${address} is not deployed!`);
            return;
        }
    
        const counter = provider.open(Counter.createFromAddress(address));
    
        const counterBefore = await counter.getCounter();
        ui.write(""+counterBefore);
}