import { v4 as uuidv4 } from "uuid"
import { Medico } from "../../domain/Medico.js";
import { MedicosRepository } from "../../repository/medicosRepository/MedicosRepository.js";

export class MedicoService {
    constructor(medicosRepository = new MedicosRepository) {
        this.medicosRepository = medicosRepository;
    }

    create(medicoReq) {
        //TODO validaciones
        const medico = new Medico(
            uuidv4(),
            medicoReq.usuario,
            medicoReq.matricula,
            medicoReq.nombre
        )

        this.medicosRepository.create(medico)
    }

    findAll() {
        return this.medicosRepository.findAll();
    }

    agregarDisponibilidad(medicoId, body) {
        this.medicosRepository.agregarDisponibilidad(medicoId, body.disponibilidad)
    }
}