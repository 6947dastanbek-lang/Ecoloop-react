import React, { useState } from "react";
import Modal from "@mui/material/Modal";
import Fade from "@mui/material/Fade";
import { Button, Stack, TextField } from "@mui/material";
import LoopMark from "../loop";
import LoginIcon from "@mui/icons-material/Login";
import { T } from "../../../lib/types/common";
import { Messages } from "../../../lib/config";
import { LoginInput, MemberInput } from "../../../lib/types/member";
import MemberService from "../../services/MemberService";
import { sweetErrorHandling } from "../../../lib/sweetAlert";
import { useGlobals } from "../../hooks/useGlobals";
import { useT } from "../../hooks/useT";

/** STYLES **/
const modalSx = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  p: 2,
};

interface AuthenticationModalProps {
  signupOpen: boolean;
  loginOpen: boolean;
  handleSignupClose: () => void;
  handleLoginClose: () => void;
}

export default function AuthenticationModal(props: AuthenticationModalProps) {
  const { signupOpen, loginOpen, handleSignupClose, handleLoginClose } = props;
  const [memberNick, setMemberNick] = useState<string>("");
  const [memberPhone, setMemberPhone] = useState<string>("");
  const [memberPassword, setMemberPassword] = useState<string>("");
  const { setAuthMember } = useGlobals();
  const t = useT();

  /** HANDLERS **/
  const handleUsername = (e: T) => {
    setMemberNick(e.target.value);
  };
  const handlePhone = (e: T) => {
    setMemberPhone(e.target.value);
  };
  const handlePassword = (e: T) => {
    setMemberPassword(e.target.value);
  };
  const handlePasswordKeyDown = (e: T) => {
    if (e.key === "Enter" && signupOpen) {
      handleSignupRequest().then();
    } else if (e.key === "Enter" && loginOpen) {
      handleLoginRequest().then();
    }
  };

  const handleSignupRequest = async () => {
    try {
      const isFulfill =
        memberNick !== "" && memberPhone !== "" && memberPassword !== "";
      if (!isFulfill) throw new Error(Messages.error3);

      const signupInput: MemberInput = {
        memberNick: memberNick,
        memberPhone: memberPhone,
        memberPassword: memberPassword,
      };

      const member = new MemberService();
      const result = await member.signup(signupInput);
      // Saving Authenticated user
      setAuthMember(result);
      handleSignupClose();
    } catch (err) {
      console.log(err);
      // ECOLOOP: xato bo'lsa oyna yopilmaydi, foydalanuvchi to'g'rilashi uchun
      sweetErrorHandling(err).then();
    }
  };

  const handleLoginRequest = async () => {
    try {
      const isFulfill = memberNick !== "" && memberPassword !== "";
      if (!isFulfill) throw new Error(Messages.error3);

      const loginInput: LoginInput = {
        memberNick: memberNick,
        memberPassword: memberPassword,
      };

      const member = new MemberService();
      const result = await member.login(loginInput);
      // Saving Authenticated user
      setAuthMember(result);
      handleLoginClose();
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  const authSide = (title: string, text: string) => (
    <div className="auth-side">
      <LoopMark size={200} strokeWidth={10} animated />
      <div>
        <strong>{title}</strong>
        <p>{text}</p>
      </div>
    </div>
  );

  return (
    <div>
      {/* SIGNUP MODAL */}
      <Modal
        aria-labelledby="signup-modal-title"
        sx={modalSx}
        open={signupOpen}
        onClose={handleSignupClose}
        closeAfterTransition
        slotProps={{ backdrop: { timeout: 500 } }}
      >
        <Fade in={signupOpen}>
          <Stack className="auth-paper" direction={"row"}>
            {authSide(
              t("auth.joinTitle"),
              t("auth.joinText"),
            )}
            <Stack className="auth-form">
              <h2 id="signup-modal-title">{t("auth.signupTitle")}</h2>
              <TextField
                label={t("auth.username")}
                variant="outlined"
                onChange={handleUsername}
                onKeyDown={handlePasswordKeyDown}
              />
              <TextField
                label={t("auth.phone")}
                variant="outlined"
                onChange={handlePhone}
                onKeyDown={handlePasswordKeyDown}
              />
              <TextField
                label={t("auth.password")}
                type="password"
                variant="outlined"
                onChange={handlePassword}
                onKeyDown={handlePasswordKeyDown}
              />
              <Button
                variant="contained"
                size="large"
                startIcon={<LoginIcon />}
                onClick={handleSignupRequest}
              >
                {t("auth.signup")}
              </Button>
            </Stack>
          </Stack>
        </Fade>
      </Modal>

      {/* LOGIN MODAL */}
      <Modal
        aria-labelledby="login-modal-title"
        sx={modalSx}
        open={loginOpen}
        onClose={handleLoginClose}
        closeAfterTransition
        slotProps={{ backdrop: { timeout: 500 } }}
      >
        <Fade in={loginOpen}>
          <Stack className="auth-paper" direction={"row"}>
            {authSide(t("auth.welcome"), t("auth.welcomeText"))}
            <Stack className="auth-form">
              <h2 id="login-modal-title">{t("auth.loginTitle")}</h2>
              <TextField
                label={t("auth.username")}
                variant="outlined"
                onChange={handleUsername}
                onKeyDown={handlePasswordKeyDown}
              />
              <TextField
                label={t("auth.password")}
                variant="outlined"
                type="password"
                onChange={handlePassword}
                onKeyDown={handlePasswordKeyDown}
              />
              <Button
                variant="contained"
                size="large"
                startIcon={<LoginIcon />}
                onClick={handleLoginRequest}
              >
                {t("auth.login")}
              </Button>
            </Stack>
          </Stack>
        </Fade>
      </Modal>
    </div>
  );
}
