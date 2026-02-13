import dayjs from "dayjs"
import { scheduleNew } from "../../services/schedule-new.js"
import { schedulesDay } from "../schedules/load.js"

const form = document.querySelector("form")
const clientName = document.getElementById("client")
const selectDate = document.getElementById("date")

const inputToday = dayjs(new Date()).format("YYYY-MM-DD")

//Carrega a data atual
selectDate.value = inputToday

//Definir a data mínima de agendamento (data atual)
selectDate.min = inputToday

form.onsubmit = async (event) => {
    event.preventDefault()

    try {
        const name = clientName.value.trim()

        if(!name){
            return alert("Informe o nome do cliente.")
        }

        const hourSelected = document. querySelector(".hour-selected")

        if(!hourSelected){
            return alert("Informe o horario do agendamento.")
        }

        const [hour] = hourSelected.innerText.split(":")

        const when = dayjs(selectDate.value).add(hour, "hour")

        const id = new Date().getTime().toString()

        await scheduleNew ({
            id, 
            name, 
            when,
        })

        await schedulesDay()

        clientName.value = ""
    } catch (error) {
        alert("Não foi possivel reaizar o agendamento.")
        console.log(error)
    }
}