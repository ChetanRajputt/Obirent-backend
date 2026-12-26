import { model, Schema, type HydratedDocument, Types } from "mongoose";

export interface AuthSessionRecord {
  userId: Types.ObjectId;
  tokenHash: string;
  expiresAt: Date;
}

export type AuthSessionDocument = HydratedDocument<AuthSessionRecord>;

const authSessionSchema = new Schema<AuthSessionRecord>({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  tokenHash: { type: String, required: true, unique: true },
  expiresAt: { type: Date, required: true },
});

authSessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const AuthSessionModel = model<AuthSessionRecord>("AuthSession", authSessionSchema);
