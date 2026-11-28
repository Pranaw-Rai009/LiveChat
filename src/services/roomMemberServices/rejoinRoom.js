import { Prisma } from "../../generated/prisma/client.js"
import ApiError from "../../utils/apiError.util.js"

export class RejoinRoom {
    constructor(prisma) {
        this.prisma = prisma
    }

    async execute(roomId, userId) {
        const roomExist = await this.prisma.room.findUnique({
            where: {
                id: roomId
            }
        })
        if(roomExist === null) throw new ApiError(404, "Invalid Room Id!")
        const isPastMember = await this.prisma.roomMember.findUnique({
            where: {
                roomId_userId: { roomId, userId },
                leftAt: {
                    not: null
                }
            }
        })
        if(isPastMember === null) throw new ApiError(404, "You are not the past member!")
        
        let rejoinedMember
        try {
            rejoinedMember = await this.prisma.roomMember.update({
                where: {
                    roomId_userId: {roomId, userId},
                },
                data: {
                    leftAt: null
                }
            })
        } catch(err) {
            if(err instanceof Prisma.PrismaClientKnownRequestError) {
                if(err.code = "P2002") {
                    const targetField = err.meta?.target
                    throw new ApiError(`Unique constranit failed on: ${targetField}`)
                }
            }
            throw err
        }
        return rejoinedMember
    }
}