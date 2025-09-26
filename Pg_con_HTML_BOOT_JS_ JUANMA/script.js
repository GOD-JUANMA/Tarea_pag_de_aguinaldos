const nombre = document.getElementById("nombre")
const sueldo = document.getElementById("sueldo")
const meses = document.getElementById("meses")
const resultado = document.getElementById("resultado")
const boton = document.getElementById("calcular")

boton.addEventListener("click", () => {
  let n = nombre.value
  let s = Number(sueldo.value)
  let m = Number(meses.value)

  if (n == "" || sueldo.value == "" || meses.value == "") {
    resultado.style.display = "block"
    resultado.classList.replace("alert-info", "alert-danger")
    resultado.innerHTML = "Llena todos los campos."
    return
  }

  let anios = Math.floor(m / 12)
  let sobrantes = m % 12

  let extraanios = anios * 2000
  if (extraanios > 10000) {
    extraanios = 10000
  }

  let extrameses = sobrantes * 100
  let aguinaldo = extraanios + extrameses
  let total = s + aguinaldo

  resultado.style.display = "block"
  resultado.classList.replace("alert-danger", "alert-info")
  resultado.innerHTML = 
    "Empleado: " + n + "<br>" +
    "Aguinaldo: $" + aguinaldo + "<br>" +
    "Total a pagar: $" + total
})
