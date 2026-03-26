import {getKeys} from "./code.js";

let user = new Object({
    name: "Artem",
    geo: {
        country: "Russia",
        city: "Tomsk",
        ip: "127.0.0.1",
    },
    family: {
        closet: {
            shirt: {
                color: "red",
                size: "XS",
                print: true,
            },
        },
        pets:{
            name: "Bolik",
            age: 6,
            breed: "Bulldog",
        },
    },
});

console.log(getKeys(user));

/*
name, geo.country, geo.city, geo.ip, family.closet.shirt.color,
family.closet.shirt.size, family.closet.shirt.print, family.pets.name, family.pets.age, family.pats.breed.
 */