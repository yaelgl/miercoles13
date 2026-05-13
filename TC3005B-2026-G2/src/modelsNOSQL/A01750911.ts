import { getModelForClass, modelOptions, prop } from "@typegoose/typegoose";

@modelOptions({
    schemaOptions: {
        collection: "a01750911",
        timestamps: true
    }
})
export class A01750911 {
    @prop({ required: true, trim: true })
    public nombre!: string;

    @prop({ required: true, trim: true, unique: true })
    public correo!: string;

    @prop({ required: true, trim: true })
    public materia!: string;
}

export const A01750911Model = getModelForClass(A01750911);