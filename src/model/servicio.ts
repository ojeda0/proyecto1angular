export class Servicio {

    constructor(
        private _id: number, 
        private _titulo: string, 
        private _descripcion: string
    ){}

    get id(): number { return this._id; }
    set id(id: number) { this._id = id; }

    get titulo(): string { return this._titulo }
    set titulo(titulo: string) { this._titulo = titulo; }

    get descripcion(): string { return this._descripcion }
    set descripcion(descripcion: string) { this._descripcion = descripcion; }
    
}
