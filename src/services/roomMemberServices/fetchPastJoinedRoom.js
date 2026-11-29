export class FetchPastJoinedRooms {
    constructor(prisma) {
        this.prisma = prisma
    }

    async execute(userId) {
        const rooms = await this.prisma.roomMember.findMany({
            where: {
                userId,
                leftAt: { not: null }
            },
            select: {
                room: true,
                id: true,
                userId: true,
                roomId: true,
                leftAt: true
            }
        })
        return rooms
    }
    
}