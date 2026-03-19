import { model, models, Schema, type InferSchemaType } from "mongoose";

const snippetSchema = new Schema(
  {
    language: {
      type: String,
      required: true,
      trim: true
    },
    code: {
      type: String,
      required: true
    },
    output: {
      type: String,
      required: true
    },
    status: {
      type: String,
      enum: ["success", "error"],
      required: true
    }
  },
  {
    timestamps: true
  }
);

export type SnippetDocument = InferSchemaType<typeof snippetSchema> & {
  _id: string;
};

export const Snippet = models.Snippet || model("Snippet", snippetSchema);
