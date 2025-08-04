import { ModeloDesempleados, ModeloEmpleados } from "../models/empleados.models.js";

ModeloEmpleados.create({
    name:"giovanni ",
    edad:23,
    sueldo:24000
},
{
    name:"jose",
    edad:24,
    sueldo:20000
})
ModeloDesempleados.create({
    name:"pollito",
    edad:18,
    suelo:100000
})

export const test =()=>{
    console.log("Funcion para llamr al controlador desde app.js")
}