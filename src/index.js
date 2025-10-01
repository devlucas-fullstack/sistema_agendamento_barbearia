// CSS
import "./styles/form.css";
import "./styles/schedule.css";
import "./styles/global.css";

// DAYJS
import dayjs from "dayjs";
import "dayjs/locale/pt-br";
dayjs.locale("pt-br");

// Definindo os horarios de atendimento
const openingHour = [
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
  "20:00",
  "21:00",
];

// Seleciona os elementos do DOM
const form = document.querySelector("form");
const date = document.getElementById("date");

// Definindo a data atual
const today = dayjs().format("YYYY-MM-DD");
date.value = today;
date.min = today;

// Evento de submit do formulário
form.addEventListener("submit", (e) => {
  e.preventDefault();
  console.log("Formulário enviado");
});
