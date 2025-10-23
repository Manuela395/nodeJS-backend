import { sequelize } from "../_config/database.js";
import UserModel from "./user.model.js";
import RoleModel from "./role.model.js";
import UserRoleModel from "./userRole.model.js";
import AppointmentModel from "./appointment.model.js";
import ClinicalRegisterModel from "./clinicalRegister.model.js";
import ECGSessionModel from "./ecgSession.model.js";
import ECGReadingModel from "./ecgReading.model.js";
import AlertModel from "./alert.model.js";
import NoteModel from "./note.model.js";
import DeviceModel from "./device.model.js";


export const Role = RoleModel(sequelize);
export const User = UserModel(sequelize);
export const UserRole = UserRoleModel(sequelize);
export const Appointment = AppointmentModel(sequelize);
export const ClinicalRegister = ClinicalRegisterModel(sequelize);
export const ECGSession = ECGSessionModel(sequelize);
export const ECGReading = ECGReadingModel(sequelize);
export const Alert = AlertModel(sequelize);
export const Note = NoteModel(sequelize);
export const Device = DeviceModel(sequelize);


Role.hasMany(User, {
  foreignKey: "role_id",
  onDelete: "RESTRICT",
  onUpdate: "CASCADE",
});
User.belongsTo(Role, {
  foreignKey: "role_id",
});

// 🔹 Relación opcional (many-to-many) para roles secundarios
User.belongsToMany(Role, { through: UserRole, foreignKey: "user_id" });
Role.belongsToMany(User, { through: UserRole, foreignKey: "role_id" });

// 🔹 Users ↔ Appointments (doctor y paciente)
User.hasMany(Appointment, {
  foreignKey: "user_id_doctor",
  as: "doctorAppointments",
  onDelete: "RESTRICT",
});
User.hasMany(Appointment, {
  foreignKey: "user_id_patient",
  as: "patientAppointments",
  onDelete: "RESTRICT",
});
Appointment.belongsTo(User, {
  as: "doctor",
  foreignKey: "user_id_doctor",
});
Appointment.belongsTo(User, {
  as: "patient",
  foreignKey: "user_id_patient",
});

// 🔹 Clinical registers ↔ Appointments
Appointment.hasOne(ClinicalRegister, {
  foreignKey: "appointment_id",
  onDelete: "CASCADE",
});
ClinicalRegister.belongsTo(Appointment, { foreignKey: "appointment_id" });

// 🔹 ECG sessions ↔ Clinical registers
ClinicalRegister.hasMany(ECGSession, {
  foreignKey: "clinical_register_id",
  onDelete: "CASCADE",
});
ECGSession.belongsTo(ClinicalRegister, {
  foreignKey: "clinical_register_id",
});

// 🔹 ECG sessions ↔ Devices
Device.hasMany(ECGSession, {
  foreignKey: "device_id",
  onDelete: "RESTRICT",
});
ECGSession.belongsTo(Device, {
  foreignKey: "device_id",
});

// 🔹 ECG sessions ↔ Appointments
Appointment.hasMany(ECGSession, {
  foreignKey: "appointment_id",
  onDelete: "CASCADE",
});
ECGSession.belongsTo(Appointment, {
  foreignKey: "appointment_id",
});

// 🔹 ECG readings ↔ ECG sessions
ECGSession.hasMany(ECGReading, {
  foreignKey: "ecg_session_id",
  onDelete: "CASCADE",
});
ECGReading.belongsTo(ECGSession, {
  foreignKey: "ecg_session_id",
});

// 🔹 Alerts ↔ ECG readings
ECGReading.hasMany(Alert, {
  foreignKey: "ecg_reading_id",
  onDelete: "CASCADE",
});
Alert.belongsTo(ECGReading, {
  foreignKey: "ecg_reading_id",
});

// 🔹 Notes ↔ Appointments
Appointment.hasMany(Note, {
  foreignKey: "appointment_id",
  onDelete: "CASCADE",
});
Note.belongsTo(Appointment, {
  foreignKey: "appointment_id",
});


export { sequelize };
