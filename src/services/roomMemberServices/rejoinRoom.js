import { Prisma } from "../../generated/prisma/client.js"
import ApiError from "../../utils/apiError.util.js"

export class RejoinRoom {
    constructor(prisma) {
        this.prisma = prisma
    }

   async execute(roomId, userId) {
    const room = await this.prisma.room.findUnique({ where: { id: roomId } })
    if (!room) throw new ApiError(404, "Invalid Room Id!")

    const membership = await this.prisma.roomMember.findUnique({
        where: { roomId_userId: { roomId, userId } }
    })
    if (!membership) throw new ApiError(404, "You were never a member of this room!")
    if (membership.leftAt === null) throw new ApiError(409, "You are already in this room!")

    return this.prisma.roomMember.update({
        where: { roomId_userId: { roomId, userId } },
        data: { leftAt: null }
    })
}
}