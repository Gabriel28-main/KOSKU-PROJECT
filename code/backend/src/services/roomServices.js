import roomModels from "../models/roomModels.js";
import errorThrower from "../utils/errorThrower.js";

//menambahkan kamar baru
const createRoom = async (data) => {
  const { room_number, room_type, price_per_month, description } = data;

  if (!room_number || !room_type || !price_per_month || !description) {
    throw errorThrower(
      "room_number/room_type/price_per_month/description harus di isi",
      400,
    );
  }

  if (price_per_month <= 0) {
    throw errorThrower("Room number harus lebih dari 0");
  }

  const result = await roomModels.createRoom(data);

  return result;
};

//Menampilkan semua data kamar
const showAllRoom = async () => {
  const rooms = await roomModels.showAllRooms();

  if (rooms.length === 0) {
    throw errorThrower("belum ada data kamar", 404);
  }

  return rooms;
};

const showRoomById = async (id) => {
  const room = await roomModels.showRoomById(id);

  if (!room) {
    throw errorThrower(`tidak dapat menemukan kamar dengan id ${id}`, 404);
  }

  return room;
};

const showRoomByRoomNumber = async (roomNumber) => {
  const room = await roomModels.showRoomByRoomNumber(roomNumber);

  if (!room) {
    throw errorThrower(`tidak dapat menemukan kamar dengan id ${id}`, 404);
  }

  return room;
};

const updateRoom = async (data, id) => {
  const { room_number, room_type, price_per_month, description } = data;

  if (!room_number || !room_type || !price_per_month || !description || !id) {
    throw errorThrower(
      "room_number/room_type/price_per_month/description/id harus di isi",
      400,
    );
  }

  if (price_per_month <= 0) {
    throw errorThrower("Room number harus lebih dari 0");
  }

  const result = await roomModels.updateRoomInfo(data, id);

  if (result.affectedRows === 0) {
    throw errorThrower(`tidak dapat menemukan kamar dengan id ${id}`, 404);
  }

  return result;
};

const deleteRoom = async (id) => {
  const result = await roomModels.deleteRoom(id);

  if (result.affectedRows === 0) {
    throw errorThrower(`tidak dapat menemukan kamar dengan id ${id}`, 404);
  }

  return result;
};

export default {
  createRoom,
  deleteRoom,
  updateRoom,
  showAllRoom,
  showRoomById,
  showRoomByRoomNumber,
};
