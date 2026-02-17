import mongoose from "mongoose";

const noteSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    note: { type: String, required: true },
    hashtags: { type: String },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

const noteModel = mongoose.model("Note", noteSchema);

export default noteModel;








// import mongoose from "mongoose";

// const noteSchema = new mongoose.Schema(
//   {
//     title: {
//       type: String,
//     },
//     note: {
//       type: String,
//     },
//     hashtags: {
//       type: String,
//     },
//     createdBy: {
//       type: String,
//     },
//   },
//   { timestamps: true }
// );


// const noteModel = mongoose.model("note", noteSchema);

// export default noteModel;
