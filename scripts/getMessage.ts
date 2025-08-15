import { compile, NetworkProvider } from "@ton/blueprint";
import { HelloWorld } from "../wrappers/HelloWorld";
import { toNano } from "@ton/core";

export async function run(provider:NetworkProvider,args:[]){
    const ui = provider.ui();
    ui.write("Greeting message from contract");
    const contract = provider.open(HelloWorld.createFromConfig({},await compile('HelloWorld')));
    const msg = await contract.getMessage(provider.sender(),toNano("0.01"));
    ui.write(msg);
}