import express from 'express';
import {  createTeamMember, deleteTeamMeamber, getAllTeams, getTeamMeamberById, teamMemberLogin, teamMembersignup, updateTeamMeamber } from '../controller/team.controller.js';
import upload from '../utils/multer.js';


const teamMemberRouter = express.Router();


teamMemberRouter.post("/team-member/create", upload.single("profileimage"),createTeamMember);
teamMemberRouter.get("/team-member/get-all", getAllTeams);
teamMemberRouter.put("/team-member/update/:id", updateTeamMeamber);
teamMemberRouter.delete("/team-member/delete/:id", deleteTeamMeamber);
teamMemberRouter.get("/team-member/get/:id", getTeamMeamberById);
teamMemberRouter.post("/team-member/singup", upload.single("profileimage"),teamMembersignup);
teamMemberRouter.post("/team-member/login", teamMemberLogin); 

export default teamMemberRouter;