import { Request, Response } from "express";
import AbstractController from "./AbstractController";
import { A01750911Model } from "../modelsNOSQL/A01750911";

export default class A01750911Controller extends AbstractController {
    private static _instance: A01750911Controller;

    public static get instance(): A01750911Controller {
        return this._instance || (this._instance = new this("A01750911"));
    }

    protected initRoutes(): void {
        this.router.get("/listar", this.getListar.bind(this));
        this.router.post("/crear", this.postCrear.bind(this));
    }

    private async getListar(req: Request, res: Response): Promise<void> {
        try {
            const registros = await A01750911Model.find().sort({ createdAt: -1 });
            res.status(200).json(registros);
        } catch (err) {
            console.log(err);
            res.status(500).json(err);
        }
    }

    private async postCrear(req: Request, res: Response): Promise<void> {
        try {
            await A01750911Model.create(req.body);
            res.status(200).json({ message: "Registro creado correctamente" });
        } catch (err) {
            console.log(err);
            res.status(500).json(err);
        }
    }
}