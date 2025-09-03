"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifcationForgetUserOTP = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient;
const verifcationForgetUserOTP = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { email, otp } = req.body;
    const user = parseInt(otp);
    const userOTP = yield prisma.oTPTable.findFirst({
        where: {
            email: email,
            OTP: user
        }
    });
    if (!userOTP) {
        res.status(400).json({
            message: "Invalid OTP or email"
        });
    }
    res.status(200).json({
        message: "OTP verified successfully",
        userOTP
    });
});
exports.verifcationForgetUserOTP = verifcationForgetUserOTP;
//# sourceMappingURL=verifcationForgetUserOTP.controller.js.map