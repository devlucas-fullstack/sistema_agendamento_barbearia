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
const selectDate = document.getElementById("date"); // Data
const clientName = document.getElementById("client"); // Nome do cliente
const ulHours = document.getElementById("hours");

// Definindo a data atual
const today = dayjs().format("YYYY-MM-DD");
selectDate.value = today;
selectDate.min = today;

// Evento de submit do formulário
form.addEventListener("submit", (e) => {
  e.preventDefault();
  try {
    const name = clientName.value.trim();

    if (!name) {
      alert("Por favor, insira o nome do cliente.");
      return;
    }

    const date = selectDate.value;
    const hours = document.querySelector(".hour-selected");

    /*if (!hour) {
    alert("Por favor, selecione um horário.");
    return;
  }*/

    const [hour] = hours.innerHTML.split(":");
    const when = dayjs(date).add(hour, "hour");
    console.log(when);

    const id = new Date().getTime();

    console.log({
      id,
      name,
      when,
    });
  } catch (error) {
    alert("Não foi possível realizar o agendamento.");
    console.log(error);
  }
});

// Evento de carregamento dos agendamentos
window.addEventListener("DOMContentLoaded", () => {
  console.log("Carregando os agendamentos...");
  scheduleDay();
});

function scheduleDay() {
  const date = selectDate.value;

  hoursLoad({ date });
}

// Função de carregar os horários
function hoursLoad({ date }) {
  const opening = openingHour.map((hour) => {
    // Recupera a hora
    const [scheduleHour] = hour.split(":");

    // Adiciona a hora na data selecionada e verifica se já passou
    const isHourPast = dayjs(date).add(scheduleHour, "hour").isAfter(dayjs());

    return {
      hour,
      available: isHourPast,
    };
  });

  // Renderiza os horarios
  opening.forEach(({ hour, available }) => {
    // Criação dos horarios
    const liHour = document.createElement("li");
    liHour.classList.add("hour");
    liHour.classList.add(available ? "hour-available" : "hour-unavailable");
    liHour.textContent = hour;

    if (hour === "9:00") {
      hourHeaderAdd("Manhã");
    } else if (hour === "13:00") {
      hourHeaderAdd("Tarde");
    } else if (hour === "18:00") {
      hourHeaderAdd("Noite");
    }

    ulHours.append(liHour);
    hoursClick();
  });
}

// Função de adicionar o cabeçalho do período
function hourHeaderAdd(title) {
  const liPeriod = document.createElement("li");
  liPeriod.classList.add("hour-period");
  liPeriod.textContent = title;
  ulHours.append(liPeriod);
}

// Função de seleção de horário
function hoursClick() {
  const hours = document.querySelectorAll(".hour-available");

  hours.forEach((available) => {
    available.addEventListener("click", (e) => {
      // Remove a classe hour-selected de todos os horários
      hours.forEach((hour) => hour.classList.remove("hour-selected"));

      // Adiciona a classe hour-selected ao horário clicado
      e.currentTarget.classList.add("hour-selected");
    });
  });
}
