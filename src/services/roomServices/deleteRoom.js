import { Prisma } from "../../generated/prisma/client.js";
import ApiError from "../../utils/apiError.util.js";
import { RoomExist } from "./roomExist.js";
import { RoomMembership } from "../accessServices/roomMembership.js";

export class DeleteRoom {
    constructor(prisma) {
        this.prisma = prisma
        this.roomExist = new RoomExist(prisma)
        this.roomMembership = new RoomMembership(prisma)
    }

    async execute(roomId, userId) {

        const roomCheck = await this.roomExist.execute(roomId)
        if (roomCheck === null) throw new ApiError(404, "Room with this ID doesn't exist!")

        const hasMembership = await this.roomMembership.execute(userId, roomId)
        if (hasMembership === null) throw new ApiError(401, "You have no room Memberhsip!")
        if (hasMembership.role !== "ADMIN") throw new ApiError(409, "You are not room admin!, can't proceede.")

        const othersCount = await this.prisma.roomMember.count({
            where: {
                roomId,
                userId: {
                    not: userId
                }
            }
        })

        if (othersCount !== 0) throw new ApiError(412, "Other members exist, can't delete!")

        await this.prisma.$transaction(async (tx) => {
            await tx.message.deleteMany({
                where: {
                    roomMember: {
                        room: {
                            id: roomId
                        }
                    }
                }
            })
            await tx.roomMember.delete({
                where: {
                    roomId_userId: { roomId_userId }
                }
            })
            await tx.room.delete({
                where: {
                    id: roomId
                }
            })
        })
        return true
    }
}