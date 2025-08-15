import { Address, beginCell, Cell, Contract, contractAddress, ContractProvider, Sender, SendMode } from '@ton/core';

export type HelloWorldConfig = {};

export function helloWorldConfigToCell(config: HelloWorldConfig): Cell {
    const textCell= beginCell().storeStringTail("Hello World").endCell(); 
    return beginCell().storeUint(1,32).storeRef(textCell).endCell();
}

export class HelloWorld implements Contract {
    constructor(readonly address: Address, readonly init?: { code: Cell; data: Cell }) {}

    static createFromAddress(address: Address) {
        return new HelloWorld(address);
    }

    static createFromConfig(config: HelloWorldConfig, code: Cell, workchain = 0) {
        const data = helloWorldConfigToCell(config);
        const init = { code, data };
        return new HelloWorld(contractAddress(workchain, init), init);
    }

    async sendDeploy(provider: ContractProvider, via: Sender, value: bigint) {
        await provider.internal(via, {
            value,
            sendMode: SendMode.PAY_GAS_SEPARATELY,
            body: beginCell().endCell(),
        });
    }

    async getMessage(provider:ContractProvider,via:Sender,value:bigint){
        const result = await provider.get('message',[]);
        return result.stack.readString();
    }
}
