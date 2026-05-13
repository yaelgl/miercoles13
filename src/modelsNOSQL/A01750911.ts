import { getModelForClass, modelOptions, prop } from "@typegoose/typegoose";

@modelOptions({
    schemaOptions: {
        collection: "cursos",
        timestamps: true
    }
})
export class A01750911 {
    @prop({ required: true, trim: true })
    public titulo!: string;

    @prop({ required: true, trim: true })
    public instructor!: string;

    @prop({ required: true, trim: true })
    public nivel_dificultad!: string;
}

export const A01750911Model = getModelForClass(A01750911);