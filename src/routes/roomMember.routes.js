import {Router} from 'express'
import {deleteRoomMemberController, listAllMemberOfARoomController, addUserToARoomController, joinRoomController, fetchMyRoomsController, leaveRoomController, rejoinRoomController, fetchPastJoinedRoomController} from "../controllers/roomMember.controller.js"
import { authAccess } from '../middlewares/authAccess.middleware.js'

const router = Router()

router.get("/list/:roomId", authAccess, listAllMemberOfARoomController)
router.post("/add/:roomId/member", authAccess, addUserToARoomController)
router.get("/room", authAccess, fetchMyRoomsController)
router.post("/join/:roomId", authAccess, joinRoomController)

router.delete("/delete/:roomId/member/:userId", authAccess, deleteRoomMemberController)
router.post("/leave/:roomId", authAccess, leaveRoomController)
router.patch("/rejoin/:roomId", authAccess, rejoinRoomController)
router.get("/past/rooms", authAccess, fetchPastJoinedRoomController)


export default router