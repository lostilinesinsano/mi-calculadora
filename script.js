function calcular() {

    let altura = Number(document.getElementById("altura").value);
    let peso = Number(document.getElementById("peso").value);

    let imagen = document.getElementById("imagenGogeta");
    let resultado = document.getElementById("resultado");

    if (altura <= 0 || peso <= 0 ||
        !Number.isFinite(altura) ||
        !Number.isFinite(peso)) {

        resultado.innerText = "Ingresá datos válidos.";
        return;
    }

    if (peso <= 45) {

        imagen.src = "imagenes/gogeta1.jpg";

     resultado.innerText =
            "Gogeta - Categoría de 0 a 45 kg";

    } else if (peso <= 85) {

        imagen.src = "imagenes/gogeta2.jpg";

        resultado.innerText =
            "Gogeta - Categoría de 46 a 85 kg";

    } else {

        imagen.src = "imagenes/gogeta3.jpg";

        resultado.innerText =
            "Gogeta - Categoría de 86 kg en adelante";
    }
}