function calcularPromedio() {
    const nombre = document.getElementById("nombre").value;
    const nota1 = parseFloat(document.getElementById("nota1").value);
    const nota2 = parseFloat(document.getElementById("nota2").value);
    const nota3 = parseFloat(document.getElementById("nota3").value);
    const resultado = document.getElementById("resultado");

    if (isNaN(nota1) || isNaN(nota2) || isNaN(nota3) || nombre === "") {
        resultado.textContent = "Por favor ingresa tu nombre y las tres notas.";
        resultado.style.color = "red";
        return;
    }

    const promedio = (nota1 + nota2 + nota3) / 3;

    if (promedio >= 70) {
        resultado.textContent = `Felicidades ${nombre}, has aprobado! Tu promedio es de ${promedio.toFixed(2)} y es mayor o igual a 70.`;
        resultado.style.color = "green";
    } else {
        resultado.textContent = `Lo sentimos ${nombre}, no pasaste con la nota mínima. Tu promedio es de ${promedio.toFixed(2)} y es menor a 70.`;
        resultado.style.color = "red";
    }
}
