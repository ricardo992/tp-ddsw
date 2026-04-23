export class MedicosRepository {
    medicos;

    constructor() {
        this.medicos = []
    }

    findAll() {
        return this.medicos;
    }

    create(medico) {
        this.medicos.push(medico)
    }

    eliminarMedico(medicoId) {
        this.medicos = this.medicos.filter(m => m.id !== medicoId)
    }

    modificarMedico(medicoId, medicoModificado) {
        const index = this.medicos.findIndex(m => m.id === medicoId)
        if (index !== -1) {
            this.medicos[index] = medicoModificado
        }
    }

    obtenerMedicoPorId(medicoId) {
        return this.medicos.find(m => m.id === medicoId)
    }

    agregarDisponibilidad(medicoId, disponibilidad) {
        const medico = this.obtenerMedicoPorId(medicoId)
        if (medico) {
            medico.agregarDisponibilidad(disponibilidad)
        }
    }

    eliminarDisponibilidad(medicoId, disponibilidad) {
        const medico = this.obtenerMedicoPorId(medicoId)
        if (medico) {
            medico.eliminarDisponibilidad(disponibilidad)
        }
    }
}