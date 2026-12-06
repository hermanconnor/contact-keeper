import {
  model,
  Schema,
  type HydratedDocument,
  type InferSchemaType,
} from 'mongoose';

const contactSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      lowercase: true,
      trim: true,
    },
    phone: {
      type: String,
      trim: true,
    },
    type: {
      type: String,
      enum: ['personal', 'professional'],
      default: 'personal',
    },
    date: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true },
);

contactSchema.index(
  { user: 1, name: 1, _id: 1 },
  { collation: { locale: 'en', strength: 2 } },
);

export type ContactType = InferSchemaType<typeof contactSchema>;
export type ContactDoc = HydratedDocument<ContactType>;

export type PublicContactDto = Pick<
  ContactDoc,
  | '_id'
  | 'name'
  | 'email'
  | 'phone'
  | 'type'
  | 'date'
  | 'createdAt'
  | 'updatedAt'
>;

export const Contact = model<ContactType>('Contact', contactSchema);
