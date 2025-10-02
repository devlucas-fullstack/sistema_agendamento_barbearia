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
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  try {
    const name = clientName.value.trim();

    if (!name) {
      alert("Por favor, insira o nome do cliente.");
      return;
    }

    const date = selectDate.value;
    const hours = document.querySelector(".hour-selected");

    const [hour] = hours.innerHTML.split(":");
    const when = dayjs(date).add(hour, "hour");

    const id = String(new Date().getTime());

    await scheduleNew({ id, name, when });
    await scheduleDay();

    clientName.value = "";
  } catch (error) {
    alert("Não foi possível realizar o agendamento.");
    console.log(error);
  }
});

// Evento de carregamento dos agendamentos
window.addEventListener("DOMContentLoaded", () => {
  scheduleDay();
});

async function scheduleDay() {
  // Seleciona a data
  const date = selectDate.value;

  // Busca na API os agendamentos do dia
  const dailySchedules = await scheduleGet({ date });

  // Renderiza os agendamentos
  schudulesShow({ dailySchedules });

  // Renderiza os horários
  hoursLoad({ date, dailySchedules });
}

// Função de carregar os horários
function hoursLoad({ date, dailySchedules }) {
  // Limpa os horários
  ulHours.innerHTML = "";

  // Remove os horários já agendados
  const unavailableHours = dailySchedules.map((schedule) =>
    dayjs(schedule.when).format("HH:mm")
  );

  const opening = openingHour.map((hour) => {
    // Recupera a hora
    const [scheduleHour] = hour.split(":");

    // Adiciona a hora na data selecionada e verifica se já passou
    const isHourPast = dayjs(date).add(scheduleHour, "hour").isAfter(dayjs());

    const available = !unavailableHours.includes(hour) && isHourPast;

    return {
      hour,
      available,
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

// Evento de quando a data é alterada
selectDate.addEventListener("change", (e) => {
  ulHours.innerHTML = "";
  scheduleDay();
});

// Função assíncrona para enviar dados para a API
const url = "http://localhost:3001";

async function scheduleNew({ id, name, when }) {
  try {
    await fetch(`${url}/schedules`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id,
        name,
        when: when.format("YYYY-MM-DD HH:mm:ss"),
      }),
    });

    alert("Agendamento realizado com sucesso!");
  } catch (error) {
    alert("Não foi possível realizar o agendamento.");
    console.log(error);
  }
}

// Função assíncrona para buscar dados da API
async function scheduleGet({ date }) {
  try {
    const response = await fetch(`${url}/schedules`);
    const data = await response.json();
    const dailySchedules = data.filter((schedule) =>
      dayjs(schedule.when).isSame(date, "day")
    );
    return dailySchedules;
  } catch (error) {
    alert("Não foi possível buscar os agendamentos.");
    console.log(error);
  }
}

// Função para exibir os agendamentos
const periodMorning = document.getElementById("period-morning");
const periodAfternoon = document.getElementById("period-afternoon");
const periodNight = document.getElementById("period-night");

function schudulesShow({ dailySchedules }) {
  try {
    // Limpa os períodos
    periodMorning.innerHTML = "";
    periodAfternoon.innerHTML = "";
    periodNight.innerHTML = "";

    dailySchedules.forEach((schedule) => {
      // Criação dos elementos
      const liSchedule = document.createElement("li");
      const strongHour = document.createElement("strong");
      const spanName = document.createElement("span");
      const imgCancel = document.createElement("img");

      // Adiciona os dados nos elementos
      liSchedule.setAttribute("data-id", schedule.id);
      strongHour.textContent = dayjs(schedule.when).format("HH:mm");
      spanName.textContent = schedule.name;
      imgCancel.src = "./src/assets/cancel.svg";
      imgCancel.alt = "Cancelar";
      imgCancel.classList.add("cancel-icon");

      // Adiciona os elementos na li
      liSchedule.append(strongHour, spanName, imgCancel);

      // Adiciona a li no período correto
      const scheduleHour = dayjs(schedule.when).format("HH:mm");

      if (scheduleHour < "13:00") {
        periodMorning.appendChild(liSchedule);
      } else if (scheduleHour >= "13:00" && scheduleHour < "18:00") {
        periodAfternoon.appendChild(liSchedule);
      } else {
        periodNight.appendChild(liSchedule);
      }
    });
  } catch (error) {
    alert("Não foi possível exibir os agendamentos.");
    console.log(error);
  }
}

// Evento de cancelamento de agendamento
const periods = document.querySelectorAll(".period");

periods.forEach((period) => {
  period.addEventListener("click", async (e) => {
    if (e.target.classList.contains("cancel-icon")) {
      const item = e.target.closest("li");
      const { id } = item.dataset;

      if (id) {
        const confirm = window.confirm(
          "Tem certeza que deseja cancelar este agendamento?"
        );
        if (confirm) {
          // Função para remover agendamento
          await scheduleDelete({ id });
          // Recarrega os agendamentos do dia
          scheduleDay();
        }
      }
    }
  });
});

async function scheduleDelete({ id }) {
  try {
    await fetch(`${url}/schedules/${id}`, {
      method: "DELETE",
    });

    alert("Agendamento cancelado com sucesso!");
  } catch (error) {
    alert("Não foi possível cancelar o agendamento.");
    console.log(error);
  }
}
