import db from "../config/db.js";

const createRoom = async (data) => {
  const { room_number, room_type, price_per_month, description } = data;
  const [result] = await db.execute(
    "INSERT INTO rooms (room_number, room_type, price_per_month, description) VALUES (?, ?, ?, ?)",
    [room_number, room_type, price_per_month, description],
  );
  result;
};

const showAllRooms = async () => {
  const [rows] = await db.query(
    "SELECT * FROM rooms ORDER BY room_number DESC",
  );
  return rows;
};

const showRoomById = async (id) => {
  const [rows] = await db.query("SELECT * FROM rooms WHERE id = ?", [id]);
  return rows[0];
};

const showRoomByRoomNumber = async (roomNumber) => {
  const [rows] = await db.query("SELECT * FROM rooms WHERE room_number = ?", [
    roomNumber,
  ]);
  return rows[0];
};

const updateRoomInfo = async (data, id) => {
  const { room_number, room_type, price_per_month, description } = data;
  const [result] = await db.execute(
    "UPDATE rooms SET room_number = ?, room_type = ?, price_per_month = ?, description = ? WHERE id = ?",
    [room_number, room_type, price_per_month, description, id],
  );
  return result;
};

const deleteRoom = async (id) => {
  const [result] = await db.execute("DELETE FROM rooms WHERE id = ?", [id]);
  return result;
};

export default {
  createRoom,
  showAllRooms,
  showRoomById,
  showRoomByRoomNumber,
  updateRoomInfo,
  deleteRoom,
};
