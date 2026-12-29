const { Schema, model } = require("mongoose");
const { audit } = require("../plugins/audit");

const TemplateSchema = new Schema({
  owner: { type: Schema.Types.ObjectId, ref: "User", index: true },
  name: { type: String, trim: true, required: true },
  meta: { type: Map, of: String },
  archived: { type: Boolean, default: false },
}, { timestamps: true });

TemplateSchema.plugin(audit);
module.exports = model("Template", TemplateSchema);
