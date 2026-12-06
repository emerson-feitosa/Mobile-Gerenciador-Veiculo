import { Router } from "express";
import * as veiculoController from "../controllers/veiculoController";

const router = Router();

router.get("/", veiculoController.listar);
router.get("/:id", veiculoController.buscarPorId);
router.post("/", veiculoController.cadastrar);
router.put("/:id", veiculoController.atualizar);
router.delete("/:id", veiculoController.remover);

export default router;
