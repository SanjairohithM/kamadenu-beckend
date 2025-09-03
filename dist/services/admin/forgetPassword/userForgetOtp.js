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
exports.userForgetOtp = void 0;
const client_1 = require("@prisma/client");
const sendEmail_1 = require("../../sendEmail");
const prisma = new client_1.PrismaClient();
const userForgetOtp = (email, otp) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const userOTP = yield prisma.oTPTable.update({
            where: {
                email: email
            },
            data: {
                OTP: otp,
            }
        });
        const emailTriggerData = {
            email: email,
            otp: otp,
        };
        const emailTrigger = yield (0, sendEmail_1.EmailTrigger)(emailTriggerData);
        return userOTP;
    }
    catch (_a) {
        throw new Error("Internal Server Error");
    }
});
exports.userForgetOtp = userForgetOtp;
//# sourceMappingURL=userForgetOtp.js.map