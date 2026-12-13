import { Router } from "express";
import authUser from "../middleware/auth.middleware.js";
import { validateCreateEditor } from "../validation/editor.validation.js";
import {createEditorController ,getMyEditorsController ,getEditorController,joinEditorController} from "../controller/editor.controller.js"

const editorRouter=Router();


/**
 * @rotues POST /api/editor/create
 * @description create a new editor 
 */
editorRouter.post("/create",authUser, validateCreateEditor,createEditorController);

/**
 * @route Get/api/editor/owned
 * @description Get all 
 */
editorRouter.get("/owned",authUser, getMyEditorsController);

/**
 * @route GET /api/editor/:id
 * @description Get editor by id
 */
editorRouter.get("/:id",authUser, getEditorController);


/**
 * @route POST /api/join/:token
 * @description Join editor by token
 */
editorRouter.post("/join/:token",authUser, joinEditorController);

export default editorRouter;