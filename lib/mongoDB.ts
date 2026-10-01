import mongoose from "mongoose";

let isConnected: boolean = false;

export const connectToDB = async (): Promise<void> => {
  // strictQuery -> verifica lo siguiente: 
  // -correcta escritura (errores de tipeo),
  // -consultas con o sin datos,
  // -conexion segura,
  // -integridad en los modelos
  mongoose.set("strictQuery", true);

  if (isConnected) {
    console.log("MongoDB is already connected");
    return;
  }

  try {
    await mongoose.connect(process.env.MONGODB_URL || "", {
      dbName: "DB_User"
    })
    isConnected = true;
    console.log("MongoDB is connected");
  } catch(err) {
    console.log(err);
  }
}