
let numeroSecreto = 6;
let numeroUsuario = prompt("Me indicas un numero por favor:");

while (numeroUsuario != numeroSecreto) 
{
    console.log(numeroUsuario); 
    /* este codigo realiza la comparacion entre numeros 
    */
    if (numeroSecreto == numeroUsuario){
        alert(`Acertaste el Numero es ${numeroSecreto}`);
    } 
    else {
    
        if (numeroUsuario > numeroSecreto){
            alert('El numero es menor');
        } else {
            alert('El numero es mayor');
        }
        numeroUsuario = prompt("Me indicas un numero por favor:");}
}