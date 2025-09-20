import { validarPassword } from "./validadorPassword";

const password = process.argv[2] || "";
const resultado = validarPassword(password);
console.log(`Password: "${password}" -> ${resultado}`);
