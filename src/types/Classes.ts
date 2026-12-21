import { APIActionRowComponent, APISelectMenuOption, APIStringSelectComponent } from "discord.js";

export enum Classes{
    Wiard = "wizard",
    Knight = "knigth",
    Archer = "archer"
}

const wizardOption:APISelectMenuOption = {
            label:"Wizard",
            value:"wizard",
            description:"Wiard Character"
};
const knightOption:APISelectMenuOption = {
    label:"Knight",
    value:"knight",
    description:"Knight Character"
};
const archerOption:APISelectMenuOption = {
    label:"Archer",
    value:"archer",
    description:"Archer Character"
};

const selectMenu:APIStringSelectComponent = {
    type:3,
    custom_id:"character_menu",
    options:[wizardOption,knightOption,archerOption]
}

export const classesMenuAction:APIActionRowComponent<APIStringSelectComponent> = {
    type:1,
    components:[selectMenu]
}